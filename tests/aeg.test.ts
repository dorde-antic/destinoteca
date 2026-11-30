import { describe, expect, it } from 'vitest';
import { AEG_PATENT, AEG_RECONSTRUCTED, AEG_SEEN, AEG_SEEN_WIDE, aegColumns, aegLcd, aegLcdCaps, de8517845, layoutModules, moduleInk, moduleWidth, type Placed } from '../src/lib/hardware';
import type { Service, View } from '../src/lib/model';
import { defaults } from '../src/lib/params';
import { aegAndenAve, optionsSchema, type AegOptions } from '../src/lib/replicas/aeg-anden-ave/def';
import {
  BEZEL, BOARD_WIDTH, CLOCK_HEIGHT, CLOCK_WIDTH, GAP, GLASS_HEIGHT, GLASS_WIDTH, HEIGHT, MODULE_WIDTH, SHORT, TALL, WIDTH,
} from '../src/lib/replicas/aeg-anden-ave/geometry';
import { after, blank, callNames, fitsFrom, present } from '../src/lib/replicas/aeg-anden-ave/presenter';
import { describe as describeFrame, renderToString, written } from '../src/lib/replicas/aeg-anden-ave/render';
import { handAngles } from '../src/lib/replicas/aeg-anden-ave/clock';
import { getReplica } from '../src/lib/replicas/registry';

const NOW = Date.UTC(2026, 10, 16, 9, 0, 0);
const options = defaults(optionsSchema) as AegOptions;
const view = (services: Service[]): View => ({
  now: NOW, timeZone: 'Europe/Madrid', services, total: services.length, notices: [], placement: { platforms: ['3'], cycle: true },
});
const train = (extra: Partial<Service> = {}): Service => ({
  id: 't',
  product: { name: 'AVE', shortName: 'AVE' },
  destination: { name: 'Sevilla-Santa Justa', names: ['Sevilla SJ', 'Sevilla'] },
  callsAfter: [{ place: { name: 'Córdoba Central', names: ['Córdoba'] } }],
  here: { activity: 'calls', departure: { scheduled: NOW + 7 * 60000 }, platform: { name: '3', confirmed: true } },
  ...extra,
});

/** What each module writes, «+» marking a character in its wider form. */
const modules = (placed: Placed[], count: number): string[] =>
  Array.from({ length: count }, (_, m) =>
    placed
      .filter((p) => p.module === m)
      .map((p) => p.char + (p.wide ? '+' : ''))
      .join(''),
  );

describe('the AEG faces', () => {
  it('writes every column in the 22 segments of DE 85 17 845 U1', () => {
    for (const char of ['A', 'Z', '0', '9', ':', '-', 'a', 'ó']) {
      for (const column of aegColumns(char)!) expect(de8517845.readColumn(column)).toHaveLength(22);
    }
    // The E: a stem, arms in bands a, d and g, and the middle arm cut short at its foot.
    expect(aegColumns('E')).toEqual([
      '### ### ### ### ## ### ### ..',
      '### ... ... ### .. ... ### ..',
      '### ... ... ##. .. ... ### ..',
    ]);
    // The A's crossbar is band e, in its two middle columns.
    expect(aegColumns('A')!.map((column) => column.split(' ')[4])).toEqual(['##', '##', '##', '##']);
  });

  it('draws most characters three columns wide, with a wider form for the controller to fill a module', () => {
    expect(aegLcdCaps.glyph('B')).toHaveLength(3);
    expect(aegLcdCaps.wide('B')).toHaveLength(4);
    expect(aegLcdCaps.glyph('A')).toHaveLength(4);
    expect(aegLcdCaps.wide('A')).toBeUndefined();
    expect(aegLcdCaps.glyph('I')).toHaveLength(1);
    expect(aegLcd.glyph('l')).toHaveLength(2);
    expect(aegLcdCaps.glyph('a')).toBeUndefined();
  });

  it('keeps what can be made out apart from what was drawn to match', () => {
    const grounded = new Set<string>([...AEG_SEEN, ...AEG_PATENT]);
    const made = new Set<string>(AEG_RECONSTRUCTED);
    expect([...made].filter((char) => grounded.has(char))).toEqual([]);
    // Every glyph of the face is accounted for, one way or the other.
    const all = [...'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyzáéíóúüñ0123456789:.,-/()+\''];
    for (const char of all) if (aegColumns(char)) expect(grounded.has(char) || made.has(char), char).toBe(true);
    for (const char of [...grounded, ...made]) if (char !== ' ') expect(aegColumns(char), char).toBeDefined();
    // A wide form seen in a photograph belongs to a face that has one.
    for (const char of AEG_SEEN_WIDE) expect(aegColumns(char, true), char).toBeDefined();
    expect(AEG_PATENT).toContain('y');
  });

  it('writes the short modules in capitals, and the tall ones as they are given, with their accents', () => {
    expect(aegLcdCaps.fold('Córdoba')).toBe('CORDOBA');
    expect(aegLcd.fold('Córdoba-Málaga')).toBe('Córdoba-Málaga');
    expect(aegLcd.fold('ÁVILA')).toBe('AVILA');
    expect(aegLcdCaps.fold('AVE€')).toBe('AVE ');
    expect(aegLcdCaps.fold('ESPAÑA')).toBe('ESPANA');
  });
});

describe('text over the modules', () => {
  it('breaks a word too long for a module and fills that module with wider forms, from the left', () => {
    // As photographed at Ciudad Real, in the small display.
    expect(modules(layoutModules('REGIONA', aegLcdCaps, 24, 2), 2)).toEqual(['R+E+G+ION', 'A']);
    expect(modules(layoutModules('BADAJOZ', aegLcdCaps, 24, 2), 2)).toEqual(['B+AD+AJ+', 'OZ']);
    expect(modules(layoutModules('PLLANO-BADAJOZ', aegLcdCaps, 24, 2), 2)).toEqual(['PLLANO', '-BADAJ']);
    // And «DESTIN | O MAL | AGA» on the top row of the platform display.
    expect(modules(layoutModules('DESTINO', aegLcd, 24, 2), 2)).toEqual(['D+E+S+TIN', 'O']);
  });

  it('sets T and A with no blank column between them, so that «TALGO 200» fills one module', () => {
    const placed = layoutModules('TALGO 200', aegLcdCaps, 33, 2);
    expect(modules(placed, 2)).toEqual(['TALGO200', '']);
    const [t, a, l] = placed;
    expect(a!.at).toBe(t!.at + aegLcdCaps.glyph('T')!.length);
    expect(l!.at).toBe(a!.at + aegLcdCaps.glyph('A')!.length + 1);
    const last = placed[placed.length - 1]!;
    expect(last.at + aegLcdCaps.glyph('0')!.length).toBe(33);
    expect(layoutModules('AT', aegLcdCaps, 33, 1)[1]!.at).toBe(4);
    // The modules that write lower case keep them apart: «DATOS» on the Atocha board.
    expect(layoutModules('AT', aegLcd, 19, 1)[1]!.at).toBe(5);
  });

  it('fills a broken module to its last column', () => {
    for (const p of [layoutModules('BADAJOZ', aegLcdCaps, 24, 2)]) {
      const first = p.filter((q) => q.module === 0);
      const last = first[first.length - 1]!;
      expect(last.at + (last.wide ? aegLcdCaps.wide(last.char)! : aegLcdCaps.glyph(last.char)!).length).toBe(24);
    }
  });

  it('never draws a character across two modules, nor past the last one', () => {
    for (const p of layoutModules('Sevilla-Santa Justa por Ciudad Real y Puertollano', aegLcd, 24, 3)) {
      expect(p.module).toBeLessThan(3);
      expect(p.at + (p.wide ? aegLcd.wide(p.char)! : aegLcd.glyph(p.char)!).length).toBeLessThanOrEqual(24);
    }
  });

  it('drops a blank left at the head of a module', () => {
    const placed = layoutModules('CORDOBA AAAAAAA', aegLcdCaps, 33, 2);
    expect(placed.filter((p) => p.module === 1)[0]!.at).toBe(0);
  });

  it('draws every lit segment of a column', () => {
    const band = { x: 0, y: 0, width: moduleWidth(SHORT), height: SHORT.capHeight };
    // The I is a whole stem, bands a to g: 20 segments.
    expect(moduleInk(layoutModules('I', aegLcdCaps, 33, 1), aegLcdCaps, SHORT, band).match(/M/g)).toHaveLength(20);
    // The E: the stem, three segments for each of the top arm and the foot twice, and the middle arm (3 + 2).
    expect(moduleInk(layoutModules('E', aegLcdCaps, 33, 1), aegLcdCaps, SHORT, band).match(/M/g)).toHaveLength(20 + 3 * 4 + 3 + 2);
  });
});

describe('the platform display', () => {
  it('has short and tall modules of one width, the tall ones writing fewer, larger columns', () => {
    expect(moduleWidth(TALL)).toBeCloseTo(moduleWidth(SHORT));
    expect(moduleWidth(SHORT)).toBeCloseTo(MODULE_WIDTH);
    expect(TALL.columns).toBe(24);
    expect(SHORT.columns).toBe(33);
    expect(TALL.colPitch / SHORT.colPitch).toBeCloseTo(1.375);
    expect(SHORT.capHeight / SHORT.colPitch).toBeCloseTo(4.71, 1);
  });

  it('keeps the glass about 4.2 times as wide as it is tall, with the same frame on all four sides', () => {
    expect(GLASS_WIDTH / GLASS_HEIGHT).toBeGreaterThan(4.0);
    expect(GLASS_WIDTH / GLASS_HEIGHT).toBeLessThan(4.4);
    expect(BOARD_WIDTH - GLASS_WIDTH).toBe(2 * BEZEL);
    expect(HEIGHT - GLASS_HEIGHT).toBe(2 * BEZEL);
  });

  it('puts the time in the first module and the destination from the second', () => {
    const frame = { time: '11:00', text: 'DESTINO SEVILLA SJ', product: 'AVE', calls: 'CORDOBA', extra: '', clock: '10:58' };
    const [top, middle] = written(frame);
    expect(modules(top!, 5)).toEqual(['11:00', 'D+E+S+TIN', 'O+S+EVI', 'LLASJ', '']);
    expect(modules(middle!, 5)).toEqual(['AVE', '', 'CORDOBA', '', '']);
  });

  it('writes the Talgo 200 of Atocha as it was written there', () => {
    const frame = { time: '13:00', text: 'DESTINO Cordoba-Malaga', product: 'TALGO 200', calls: 'VIA AVE', extra: '', clock: '' };
    const [, middle] = written(frame);
    expect(modules(middle!, 5)).toEqual(['TALGO200', '', 'VIAAVE', '', '']);
  });

  it('is a standalone SVG of the unit, with what it shows in its title', () => {
    const frame = { time: '11:00', text: 'DESTINO SEVILLA SJ', product: 'AVE', calls: 'CORDOBA', extra: '', clock: '10:58' };
    const svg = renderToString(frame, options);
    expect(svg.startsWith('<?xml')).toBe(true);
    expect(svg).toContain(`viewBox="0 0 ${WIDTH} ${HEIGHT}"`);
    expect(svg).toContain('<title>11:00 · DESTINO SEVILLA SJ · AVE · CORDOBA</title>');
    expect(describeFrame({ ...frame, text: '', calls: '' })).toBe('11:00 · AVE');
    expect(svg).not.toContain('Gradient');
    expect(written({ time: '', text: '', product: '', calls: '', extra: '', clock: '' }).flat()).toHaveLength(0);
  });

  it('is registered under an id that never changes', () => {
    expect(getReplica('aeg-anden-ave')).toBe(aegAndenAve);
    expect(aegAndenAve.viewBox).toEqual({ width: WIDTH, height: HEIGHT });
  });
});

describe('what the platform display shows of a train', () => {
  it('announces the time, the destination, the kind of train and where it calls', () => {
    const frame = present(view([train()]));
    expect(frame.time).toBe('10:07');
    expect(frame.text.startsWith('DESTINO ')).toBe(true);
    expect(frame.product).toBe('AVE');
    expect(frame.calls).toBe('CORDOBA');
    expect(frame.extra).toBe('');
  });

  it('drops the calls that do not fit, from the end', () => {
    const many = train({
      callsAfter: ['Ciudad Real', 'Puertollano', 'Córdoba Central', 'Puente Genil', 'Antequera-Santa Ana', 'Bobadilla', 'Málaga María Zambrano'].map((name) => ({ place: { name } })),
    });
    const frame = present(view([many]));
    expect(frame.calls.startsWith('CIUDAD REAL')).toBe(true);
    expect(fitsFrom(frame.calls, aegLcdCaps, 1)).toBe(true);
  });

  it('starts a second field at a module the first leaves free', () => {
    expect(after('AVE', aegLcdCaps, 1)).toBe(1);
    expect(after('TALGO 200 Y MAS', aegLcdCaps, 1)).toBe(2);
  });

  it('says nothing with no train, and nothing of the calls of one that does not stop', () => {
    expect(present(view([]))).toEqual(blank(view([])));
    expect(callNames(train())).toEqual(['CORDOBA']);
    expect(present(view([train({ here: { activity: 'passes' } })])).calls).toBe('');
  });
});

describe('the clock beside it', () => {
  it('reads station time and points its hands at it', () => {
    expect(present(view([train()])).clock).toBe('10:00');
    expect(handAngles('03:00')).toEqual({ hour: 90, minute: 0 });
    expect(handAngles('')).toBeUndefined();
  });

  it('hangs in a box of its own, a little wider than it is tall', () => {
    expect(CLOCK_WIDTH / CLOCK_HEIGHT).toBeGreaterThan(1);
    expect(CLOCK_WIDTH / CLOCK_HEIGHT).toBeLessThan(1.3);
    expect(WIDTH).toBe(BOARD_WIDTH + GAP + CLOCK_WIDTH);
  });
});
