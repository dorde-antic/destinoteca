import { describe, expect, it } from 'vitest';
import type { Service, View } from '../src/lib/model';
import { defaults, type ParamSchema } from '../src/lib/params';
import { readConfig, replicaSize, writeConfig } from '../src/lib/player/config';
import { fromFlat, solariCercanias, solariLargo, toFlat } from '../src/lib/replicas/solari-renfe/def';
import { layout } from '../src/lib/replicas/solari-renfe/geometry';
import { ADIF_PILLS, PILL_SIZE } from '../src/lib/replicas/solari-renfe/adif-pills';
import { designOf, identitiesOf, identityKey, PLATE, plateFor, PRODUCTS, productOf, RECONSTRUCTED, SEEN, type Identity } from '../src/lib/replicas/solari-renfe/logos';
import { cardFor, DEFAULT_PRESET, drumOf, flapKey, offered, parseFlap, plateOf, PRESETS, textOf } from '../src/lib/replicas/solari-renfe/drum';
import { present } from '../src/lib/replicas/solari-renfe/presenter';
import { renderToString as render } from '../src/lib/replicas/solari-renfe/render';
import { styleOf, wordLines } from '../src/lib/replicas/solari-renfe/words';

const renderToString = (...args: Parameters<typeof render> extends [...infer A, unknown] ? A : never) => render(...args, ADIF_PILLS);

const NOW = Date.UTC(2026, 10, 16, 13, 0, 0);
const view = (services: Service[]): View => ({ now: NOW, timeZone: 'Europe/Madrid', services, total: services.length, notices: [], placement: { platforms: [], cycle: true } });

describe('Solari split-flap boards', () => {
  it('lay out the columns of each variant', () => {
    expect(layout('largo', 8).fields.map((field) => field.legend)).toEqual(['tren', 'destino', 'por', 'salida', 'vía', '']);
    expect(layout('cercanias', 9).fields.map((field) => field.legend)).toEqual(['tren', 'procedencia', 'llegada', 'destino', 'salida', 'vía', '']);
    // One board of eight rows: boards hung together are installations.
    expect(solariLargo.options.fields.some((field) => ['rows', 'across', 'down'].includes(field.key))).toBe(false);
    expect(solariLargo.selection({}).window.size).toBe(8);
    expect(solariCercanias.selection({}).window.size).toBe(8);
  });

  it('draw only the dark panel: the frame and title belong to the installation', () => {
    const frame = fromFlat('largo', defaults(solariLargo.frame as ParamSchema));
    const svg = renderToString('largo', frame, { drum: 'rotulado', flaps: [], fallback: 'rotulada', animate: true, speed: 14 });
    expect(svg).not.toContain('solari&amp;c. udine');
    expect(svg).not.toContain('>SALIDAS LARGO RECORRIDO<');
    expect(solariLargo.options.fields.some((field) => field.key === 'surround')).toBe(false);
  });

  it('write the train, the place in twelve flaps cut at a whole word, the time as 14.05 and the platform', () => {
    const train: Service = {
      id: 't',
      product: { name: 'Talgo', shortName: 'TALGO' },
      destination: { name: 'Zaragoza Delicias' },
      via: [{ name: 'Guadalajara' }],
      here: { departure: { scheduled: NOW + 5 * 60000 }, platform: { name: '7', confirmed: true } },
    };
    const row = present('largo', view([train])).rows[0];
    expect(row).toEqual({ t: 'TALGO', d: 'ZARAGOZA', p: 'GUADALAJARA', h: '14.05', v: '7', l: '' });
  });

  it('leave origin and arrival empty for a train that starts here, destination and departure for one that ends here', () => {
    const starts: Service = { id: 'a', destination: { name: 'Atocha' }, here: { activity: 'origin', departure: { scheduled: NOW } } };
    const ends: Service = { id: 'b', origin: { name: 'Cercedilla' }, here: { activity: 'terminus', arrival: { scheduled: NOW } } };
    const [first, second] = present('cercanias', view([starts, ends])).rows;
    expect(first).toMatchObject({ o: '', a: '', d: 'ATOCHA', s: '14.00' });
    expect(second).toMatchObject({ o: 'CERCEDILLA', a: '14.00', d: '', s: '' });
  });

  it('show the dot of a time only with one, and the lamps asked for', () => {
    const frame = fromFlat('largo', defaults(solariLargo.frame as ParamSchema));
    const svg = renderToString('largo', frame, { drum: 'rotulado', flaps: [], fallback: 'rotulada', animate: true, speed: 14 });
    // The dot is printed on the hour flap, so only flaps showing an hour have one.
    expect(svg.match(/r="0.6" fill="#f1eee2"/g)).toHaveLength(6);
    expect(svg.match(/fill="#ff5b38"/g)).toHaveLength(1);
  });

  it('blink the lamps in turn for a train at the platform or about to leave', () => {
    const at = (minutes: number, extra: Partial<Service> = {}): Service => ({ id: 'x', destination: { name: 'Atocha' }, here: { departure: { scheduled: NOW + minutes * 60000 } }, ...extra });
    const lamps = (service: Service) => present('largo', view([service])).rows[0]!.l;
    expect(lamps(at(30))).toBe('');
    expect(lamps(at(2))).toBe('*');
    expect(lamps(at(30, { presence: 'at-stop' }))).toBe('*');
    expect(lamps(at(30, { boarding: 'final-call' }))).toBe('*');

    const frame = { rows: [{ h: '14.05', l: '*' }] };
    const options = { drum: 'rotulado', flaps: [], fallback: 'rotulada', animate: true, speed: 14 };
    // Drawn without a clock, one of the two is lit; a steady count still lights that many.
    expect(renderToString('largo', frame, options).match(/fill="#ff5b38"/g)).toHaveLength(1);
    expect(renderToString('largo', { rows: [{ l: '2' }] }, options).match(/fill="#ff5b38"/g)).toHaveLength(2);
  });

  it('carry a hand-typed board in the URL', () => {
    // Links from when boards could be stacked still open, on one board.
    const config = readConfig(solariCercanias, new URLSearchParams('t1=TRANVIA&o1=AVILA&a1=15.52&ancho=2&alto=2'));
    expect(config.frame).toMatchObject({ t1: 'TRANVIA', o1: 'AVILA', a1: '15.52' });
    expect(config.options).not.toHaveProperty('across');
    expect(replicaSize(solariCercanias, config.options)).toEqual(replicaSize(solariCercanias, {}));
    expect(readConfig(solariCercanias, writeConfig(solariCercanias, config))).toEqual(config);
    const frame = fromFlat('cercanias', config.frame);
    expect(fromFlat('cercanias', toFlat(frame))).toEqual(frame);
  });
});

describe('where Cercanías trains come from', () => {
  it('comes with the simulated trains, with their arrival', async () => {
    const { buildDemoBoard, networkOf } = await import('../src/lib/sources/demo/index');
    const services = buildDemoBoard(networkOf('commuter'), 4, NOW);
    const through = services.filter((service) => service.here?.activity === 'calls');
    expect(through.length).toBeGreaterThan(0);
    for (const service of through) {
      expect(service.origin?.name).toBeTruthy();
      expect(service.here?.arrival?.scheduled).toBeLessThan(service.here!.departure!.scheduled!);
    }
    const rows = present('cercanias', view(through)).rows;
    expect(rows[0]!.o).not.toBe('');
    expect(rows[0]!.a).toMatch(/^\d\d\.\d\d$/);
  });

  it('can be typed by hand, with the arrival time', async () => {
    const { buildSnapshot } = await import('../src/lib/sources/manual');
    const snapshot = buildSnapshot({ services: [{ dest: 'Atocha', origin: 'Ávila', arr: '15:52', time: '15:53' }] }, NOW, NOW, true);
    const rows = present('cercanias', view(snapshot.services)).rows;
    expect(rows[0]).toMatchObject({ o: 'AVILA', a: '15.52', d: 'ATOCHA', s: '15.53' });
  });

  it("is the first stop of a live train's list, unless the train starts here", async () => {
    const { firstStop } = await import('../src/lib/sources/mitren/map');
    const data = { stops: [{ station_id: '10000', name: 'Atocha Cercanías' }, { station_id: '17000', name: 'Chamartín' }] };
    expect(firstStop(data, '17000', '10')?.name).toBe('Atocha Cercanías');
    expect(firstStop(data, '10000', '10')).toBeUndefined();
    expect(solariCercanias.needs.calls).toBe(true);
  });
});

describe('Solari train words', () => {
  const width = layout('largo', 8).fields[0]!.width;

  it('sets the photographed words as seen, anything else on one line', () => {
    expect(['TALGO', 'ELECTROTREN', 'RAPIDO', 'RAP. ARAGON'].map(styleOf)).toEqual(['tall', 'tall', 'tall', 'tall']);
    expect(styleOf('INTERURBANO')).toBe('wide');
    expect(styleOf('TALGO PENDULAR')).toBe('left');
    expect(styleOf('TALGO EXTREMADURA')).toBe('block');
    expect(styleOf('TREN HOTEL')).toBe('wide');
    expect(wordLines('TREN HOTEL', width)).toHaveLength(1);
  });

  it('fills the flap top to bottom with a tall word', () => {
    const [line] = wordLines('TALGO', width);
    expect(line!.size).toBe(12);
    expect(line!.width).toBeLessThanOrEqual(width);
  });

  it('clamps other text to the tighter of the flap height and width', () => {
    const [short] = wordLines('TER', width);
    const [long] = wordLines('INTERURBANO', width);
    expect(short!.size).toBe(12);
    expect(long!.size).toBeLessThan(12);
    expect(long!.width).toBeCloseTo(width - 1.2, 5);
  });

  it('stands every word against the left, in the train and "por" columns', () => {
    expect(wordLines('TALGO', width).map((l) => [l.anchor, l.x])).toEqual([['start', 0.6]]);
    expect(wordLines('AVILA', layout('largo', 8).fields[2]!.width).map((l) => [l.anchor, l.x])).toEqual([['start', 0.6]]);
  });

  it('puts two-line words against the left, TALGO centred over EXTREMADURA', () => {
    const pendular = wordLines('TALGO PENDULAR', width);
    expect(pendular.map((l) => [l.text, l.anchor, l.x])).toEqual([['TALGO', 'start', 0.6], ['PENDULAR', 'start', 0.6]]);
    const [talgo, extremadura] = wordLines('TALGO EXTREMADURA', width);
    expect(talgo!.anchor).toBe('middle');
    expect(talgo!.x).toBeCloseTo(0.6 + extremadura!.width / 2, 5);
    expect(extremadura!.x).toBe(talgo!.x);
    expect(talgo!.baseline).toBeLessThan(5);
    expect(extremadura!.baseline).toBeLessThanOrEqual(10);
  });
});

describe('Solari printed plates', () => {
  const frame = (train: string) => fromFlat('largo', { ...defaults(solariLargo.frame as ParamSchema), t1: train, t2: '', t3: '', t4: '', t5: '', t6: '', t7: '', t8: '' });
  // No drum of plates is offered, so the cards a plate test needs go on by hand.
  const PLATES_2007 = ['TRD@grandes-lineas', 'REGIONAL EXPRES@grandes-lineas', 'ALTARIA@renfe-2005', 'TALGO@renfe-2005', 'INTERCITY@renfe-2005'];
  const options = { drum: DEFAULT_PRESET, flaps: PLATES_2007, fallback: 'rotulada' as const, animate: false, speed: 14 };
  const draw = (train: string, over: Record<string, unknown> = {}) => renderToString('largo', frame(train), { ...options, ...over });

  it('is offered on the board the photographs show plates on, and starts lettered', () => {
    expect(solariLargo.options.fields.find((entry) => entry.key === 'drum')).toMatchObject({ type: 'select', urlKey: 'tambor', default: DEFAULT_PRESET });
    expect(solariLargo.options.fields.find((entry) => entry.key === 'flaps')).toMatchObject({ type: 'json', urlKey: 'paletas', editor: 'drum' });
    expect(DEFAULT_PRESET).toBe('rotulado');
    // The Cercanías board is photographed with lettered flaps only.
    expect(solariCercanias.options.fields.some((entry) => entry.key === 'drum')).toBe(false);
  });

  it('prints the plate of a product on a pale flap, and letters the word without it', () => {
    expect(draw('TALGO', { flaps: [] })).toContain('>TALGO<');
    const printed = draw('TALGO', { flaps: [flapKey({ text: 'TALGO', identity: 'renfe-2005' })] });
    expect(printed).not.toContain('>TALGO<');
    expect(printed).toContain('>Talgo<');
    expect(printed).toContain(PLATE.slice(1));
  });

  it('letters anything the drum has no card for', () => {
    expect(draw('RAP. ARAGON')).toContain('>RAP. ARAGON<');
    // The drum of 2007 carries no card for a train of long after it.
    expect(draw('AVLO')).toContain('>AVLO<');
    expect(plateOf(cardFor(drumOf('largo', options), 'RAP. ARAGON'))).toBeUndefined();
  });

  it('reads the short forms a board writes, and the names a product was renamed to', () => {
    const drum = drumOf('largo', options);
    expect(cardFor(drum, 'INTCITY')).toBe(cardFor(drum, 'INTERCITY'));
    // A drum built by hand reaches each card by every name its product answers to.
    const own = [
      flapKey({ text: 'CERCANIAS', identity: 'renfe-2005' }),
      flapKey({ text: 'MEDIA DISTANCIA', identity: 'renfe-2005' }),
      flapKey({ text: 'EUROMED', identity: 'renfe-2005' }),
    ];
    const built = drumOf('largo', { ...options, flaps: own });
    expect(cardFor(built, 'CERC')).toBe(own[0]);
    expect(cardFor(built, 'MD')).toBe(own[1]);
    // ADIF's own boards print Euromed as «AVE Eur»; the card is the one it carried as renfe Euromed.
    expect(cardFor(built, 'AVE EUR')).toBe(own[2]);
  });

  it('gives Regional its own R, and leaves Regional Exprés on the Grandes Líneas strokes', () => {
    // The 1995 photograph shows the R; the 2007 one shows Regional Exprés still on the strokes.
    const regional = draw('REGIONAL', { flaps: [flapKey({ text: 'REGIONAL', identity: 'regionales' })] });
    expect(regional).toContain('#ff6720');
    expect(regional).not.toContain('#0033a0');
    const expres = draw('REGIONAL EXPRES', { flaps: [flapKey({ text: 'REGIONAL EXPRES', identity: 'grandes-lineas' })] });
    expect(expres).toContain('#0033a0');
    expect(expres).not.toContain('#ff6720');
  });

  it('keeps a product that was reprinted in both of its identities', () => {
    expect(identitiesOf('REGIONAL')).toEqual(['regionales', 'renfe-2005', 'rodalies-2010-adif', 'renfe-2026']);
    expect(plateFor('REGIONAL', 'regionales')).not.toBe(plateFor('REGIONAL', 'renfe-2005'));
    expect(plateFor('TRD', 'renfe-2005')).toBeUndefined();
  });

  it('prints the identity of 2026 from Renfe\'s artwork where it has it, and from ADIF\'s pills where it does not', () => {
    const one = (text: string, identity: Identity) => draw(text, { flaps: [flapKey({ text, identity })] });
    // Vector: Renfe's own files, in their own inks.
    expect(one('INTERCITY', 'renfe-2026')).toContain('#5b064b');
    expect(one('AVANT', 'renfe-2026')).toContain('#001f4c');
    expect(one('AVE', 'renfe-2026')).toContain('#001f4c');
    expect(one('AVLO', 'renfe-2026')).toContain('#5fcbc6');
    for (const text of ['INTERCITY', 'AVANT', 'REGIONAL', 'AVE', 'AVLO', 'RENFE']) expect(one(text, 'renfe-2026')).not.toContain('<image');
    // The wordmark of 2026 is its own drawing, not the one of 2005 in another purple.
    expect(one('RENFE', 'renfe-2026')).not.toContain('#870464');
    expect(one('RENFE', 'renfe-2005')).toContain('#870464');
    // info.adif.es serves the rest only as PNG: printed as they come, filling the card.
    for (const [text, name] of [['CERCANIAS', 'CERCAN'], ['EUROMED', 'EUROMED'], ['TURISTICO', 'TURISRF']] as const) {
      const svg = one(text, 'renfe-2026-adif');
      expect(svg).toContain(`href="${ADIF_PILLS[name]}"`);
      expect(svg).toContain('preserveAspectRatio="xMidYMid slice"');
    }
    // Each wordmark keeps its card, oldest first.
    expect(identitiesOf('AVE')).toEqual(['renfe-1992', 'renfe-2022', 'renfe-2026']);
    expect(identitiesOf('AVLO')).toEqual(['renfe-2021', 'renfe-2026']);
    expect(identitiesOf('IRYO')).toEqual(['iryo-2021', 'iryo-2021-adif']);
    expect(identitiesOf('CERCANIAS')).toEqual(['renfe-2005', 'renfe-2026-adif', 'renfe-2026-simbolos-adif']);
    expect(draw('TREN DE LOS 80', { flaps: [flapKey({ text: 'TREN DE LOS 80', identity: 'aafm' })] })).toContain(PLATE.slice(1));
  });

  it('names every card after its design, the same way', () => {
    for (const product of PRODUCTS) {
      for (const identity of identitiesOf(product)) {
        const design = designOf(product, identity)!;
        expect(identity).toBe(identityKey(design));
        expect(identity).toMatch(/^[a-z]+(-[a-z]+)?(-\d{4})?(-[a-z]+)?(-adif)?$/);
      }
    }
  });

  it('still reads the names cards had in older URLs as the same cards', () => {
    expect(parseFlap('TALGO@renfe')).toEqual({ text: 'TALGO', identity: 'renfe-2005' });
    expect(parseFlap('AVANT@neorenfe')).toEqual({ text: 'AVANT', identity: 'renfe-2026' });
    // Cercanías of 2026 is printed only from ADIF's pills.
    expect(parseFlap('CERCANIAS@neorenfe')).toEqual({ text: 'CERCANIAS', identity: 'renfe-2026-adif' });
    expect(parseFlap('AVLO@renfe')).toEqual({ text: 'AVLO', identity: 'renfe-2021' });
    expect(parseFlap('IRYO@operador')).toEqual({ text: 'IRYO', identity: 'iryo-2021' });
    expect(parseFlap('OUIGO@operador')).toEqual({ text: 'OUIGO', identity: 'ouigo' });
    expect(plateOf('TALGO@renfe')).toBe(plateFor('TALGO', 'renfe-2005'));
  });

  it('has a picture for every pill it prints, all of one size', () => {
    for (const product of PRODUCTS) {
      for (const identity of identitiesOf(product)) {
        const nodes = plateFor(product, identity)!(0, 0, 38.2, ADIF_PILLS);
        expect(nodes.length).toBeGreaterThan(0);
        for (const node of nodes.filter((n) => n.tag === 'image')) expect(String(node.attrs.href)).toMatch(/^data:image\/png;base64,/);
      }
    }
    expect(PILL_SIZE).toEqual({ width: 265, height: 80 });
  });

  it('reaches the pills by the names ADIF\'s boards and products go by', () => {
    expect(productOf('AVANTEXP')).toBe('AVANT EXP');
    expect(productOf('REG.EXP')).toBe('REGIONAL EXPRES');
    expect(productOf('Mitjana Distància')).toBe('MEDIA DISTANCIA');
    expect(productOf('INOUI')).toBe('TGV INOUI');
    expect(productOf('TURIST')).toBe('TURISTICO');
    expect(productOf('Tren-tram')).toBe('TRAMBAHIA');
  });

  it('keeps what a photograph of this board shows apart from what was drawn to match', () => {
    expect(SEEN.every((key) => identitiesOf(key).length > 0)).toBe(true);
    expect(RECONSTRUCTED).not.toContain('TALGO');
    expect(RECONSTRUCTED).toContain('AVE');
  });
});

describe('Solari drums', () => {
  const options = (over: Record<string, unknown> = {}) => ({ drum: DEFAULT_PRESET, flaps: [], fallback: 'rotulada', animate: false, speed: 14, ...over });

  it('starts every drum on a blank card', () => {
    for (const preset of PRESETS) expect(drumOf('largo', options({ drum: preset.id }))[0]).toBe('');
  });

  it('carries only the cards it was built with, so it cannot turn onto a later train', () => {
    const built = ['TRD@grandes-lineas', 'TALGO@renfe-2005'];
    const drum = drumOf('largo', options({ flaps: built }));
    expect(drum.slice(1)).toEqual(built);
    // Avlo did not run until long after this board was photographed.
    expect(drum.some((card) => textOf(card) === 'AVLO')).toBe(false);
    expect(drum).toContain(flapKey({ text: 'TRD', identity: 'grandes-lineas' }));
  });

  it('letters a train the drum has no card for rather than inventing one', () => {
    const drum = drumOf('largo', options({ flaps: ['TALGO@renfe'] }));
    expect(cardFor(drum, 'AVLO')).toBe('AVLO');
    expect(plateOf(cardFor(drum, 'AVLO'))).toBeUndefined();
  });

  it('turns the lettered words of the seventies by default', () => {
    const drum = drumOf('largo', options());
    expect(drum).toContain('TALGO PENDULAR');
    expect(drum.every((card) => plateOf(card) === undefined)).toBe(true);
  });

  it('takes a drum built by hand over the preset', () => {
    const own = [flapKey({ text: 'AVE', identity: 'renfe-2022' })];
    expect(drumOf('largo', options({ drum: '2007', flaps: own })).slice(1)).toEqual(own);
  });

  it('leaves a drum built by hand alone whatever a URL names', () => {
    const built = ['AVE@renfe-1992'];
    expect(drumOf('largo', options({ drum: '2007', flaps: built })).slice(1)).toEqual(built);
    expect(drumOf('largo', options({ logos: true, flaps: built })).slice(1)).toEqual(built);
  });

  it('offers no drum to load, and turns the lettered one until a drum is built', () => {
    // The drums of plates were withdrawn for claiming more than is known; the
    // list is curated by hand, and the form's load buttons follow it.
    expect(PRESETS).toEqual([]);
    const lettered = drumOf('largo', options());
    expect(lettered).toContain('TALGO PENDULAR');
    // A URL naming a drum no longer offered falls back to that one.
    expect(drumOf('largo', options({ drum: '2007' }))).toEqual(lettered);
    expect(drumOf('largo', options({ drum: '2026' }))).toEqual(lettered);
  });

  it('keeps each AVE wordmark on a card of its own, oldest first', () => {
    const all = offered('largo');
    expect(all).toContain(flapKey({ text: 'AVE', identity: 'renfe-1992' }));
    expect(all).toContain(flapKey({ text: 'AVE', identity: 'renfe-2022' }));
    expect(all.indexOf(flapKey({ text: 'AVE', identity: 'renfe-1992' }))).toBeLessThan(all.indexOf(flapKey({ text: 'AVE', identity: 'renfe-2022' })));
  });

  it('reads a card whose identity it does not print as the product\'s newest, and letters what it cannot place', () => {
    expect(parseFlap('TRD@grandes-lineas')).toEqual({ text: 'TRD', identity: 'grandes-lineas' });
    // An identity this board never printed for that product, or one an older URL names by a word since changed.
    expect(parseFlap('TRD@renfe')).toEqual({ text: 'TRD', identity: 'grandes-lineas' });
    expect(parseFlap('AVE@propia')).toEqual({ text: 'AVE', identity: 'renfe-2026' });
    // Nothing to place it against: the card is lettered, so the URL still says something.
    expect(parseFlap('NADA@renfe')).toEqual({ text: 'NADA@renfe', identity: 'rotulado' });
  });

  it('leaves a train the drum cannot announce blank when it is asked to', () => {
    const drum = drumOf('largo', options({ flaps: ['TALGO@renfe-2005'] }));
    expect(cardFor(drum, 'AVLO', 'rotulada')).toBe('AVLO');
    expect(cardFor(drum, 'AVLO', 'blanco')).toBe('');
    expect(plateOf(cardFor(drum, 'AVLO', 'blanco'))).toBeUndefined();
    // What the drum does carry is unaffected either way.
    expect(cardFor(drum, 'TALGO', 'blanco')).toBe(flapKey({ text: 'TALGO', identity: 'renfe-2005' }));
  });

  it('offers every card that can be added by hand, each identity of each product', () => {
    const all = offered('largo');
    expect(all).toContain(flapKey({ text: 'REGIONAL', identity: 'regionales' }));
    expect(all).toContain(flapKey({ text: 'REGIONAL', identity: 'renfe-2005' }));
    expect(all).toContain('TALGO PENDULAR');
    expect(new Set(all).size).toBe(all.length);
    // Every product with a plate is offered.
    for (const product of PRODUCTS) for (const identity of identitiesOf(product)) expect(all).toContain(flapKey({ text: product, identity }));
  });
});

describe("ADIF's pills", () => {
  it('travel only with the code that draws a board, not with the form that lists the cards', async () => {
    const { readFileSync } = await import('node:fs');
    const imports = (file: string) => /from '\.\/adif-pills'|'\.\.\/replicas\/solari-renfe\/adif-pills'/.test(readFileSync(file, 'utf8'));
    expect(imports('src/lib/replicas/solari-renfe/index.ts')).toBe(true);
    for (const file of ['logos.ts', 'drum.ts', 'render.ts']) expect(imports(`src/lib/replicas/solari-renfe/${file}`)).toBe(false);
    // The form fetches them when a card on its list needs them.
    expect(readFileSync('src/lib/ui/drum-editor.ts', 'utf8')).toContain("import('../replicas/solari-renfe/adif-pills')");
  });
});
