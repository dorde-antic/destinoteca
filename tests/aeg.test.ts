import { describe, expect, it } from 'vitest';
import { AEG_RECONSTRUCTED, AEG_SEEN, aegLcd5, aegLcd5Small, aegLcd7, aegLcd7Tall, aegRows, layoutModules, moduleInk, moduleWidth, type Placed } from '../src/lib/hardware';
import type { Service, View } from '../src/lib/model';
import { defaults } from '../src/lib/params';
import { aegAndenAve, optionsSchema, type AegOptions } from '../src/lib/replicas/aeg-anden-ave/def';
import {
  BEZEL, BOARD_WIDTH, CLOCK_HEIGHT, CLOCK_WIDTH, GAP, GLASS_HEIGHT, GLASS_WIDTH, HEIGHT, MODULE_WIDTH, SHORT, TALL, U, WIDTH,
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
  it('writes the short modules five segments tall and the tall ones seven', () => {
    for (const char of ['A', 'Z', '0', '9', ':', '-']) {
      expect(aegRows(char, 5)).toHaveLength(5);
      expect(aegRows(char, 7)).toHaveLength(7);
    }
    expect(aegRows('a', 5)).toBeUndefined();
    expect(aegRows('a', 7)).toHaveLength(7);
    // The E has three rows of dots, one segment each, at the top, middle and bottom.
    expect(aegRows('E', 5)).toEqual(['###', '#..', '###', '#..', '###']);
  });

  it('draws most characters three columns wide, with a wider form for the controller to fill a module', () => {
    expect(aegLcd5.glyph('B')).toHaveLength(3);
    expect(aegLcd5.wide('B')).toHaveLength(4);
    expect(aegLcd5.glyph('A')).toHaveLength(4);
    expect(aegLcd5.wide('A')).toBeUndefined();
    expect(aegLcd5.glyph('I')).toHaveLength(1);
    expect(aegLcd7.glyph('l')).toHaveLength(2);
  });

  it('keeps what can be made out apart from what was drawn to match', () => {
    expect(AEG_SEEN.filter((char) => (AEG_RECONSTRUCTED as readonly string[]).includes(char))).toEqual([]);
    expect(AEG_SEEN).toContain('B');
    expect(AEG_RECONSTRUCTED).toContain('W');
  });

  it('writes the short modules in capitals, and the tall ones as they are given, with their accents', () => {
    expect(aegLcd5.fold('Córdoba')).toBe('CORDOBA');
    expect(aegLcd7.fold('Córdoba-Málaga')).toBe('Córdoba-Málaga');
    expect(aegLcd7.fold('ÁVILA')).toBe('AVILA');
    expect(aegLcd5.fold('AVE€')).toBe('AVE ');
  });
});

describe('text over the modules', () => {
  it('breaks a word too long for a module and fills that module with wider forms, from the left', () => {
    // As photographed at Ciudad Real, in the small display.
    expect(modules(layoutModules('REGIONA', aegLcd5Small, 24, 2), 2)).toEqual(['R+E+G+ION', 'A']);
    expect(modules(layoutModules('BADAJOZ', aegLcd5Small, 24, 2), 2)).toEqual(['B+AD+AJ+', 'OZ']);
    expect(modules(layoutModules('PLLANO-BADAJOZ', aegLcd5Small, 24, 2), 2)).toEqual(['PLLANO', '-BADAJ']);
    // And at Atocha, on the top row of the platform display.
    expect(modules(layoutModules('DESTINO SEVILLA SJ', aegLcd7Tall, 24, 4), 4)).toEqual(['D+E+S+TIN', 'O+S+EVI', 'LLASJ', '']);
  });

  it('fills a broken module to its last column', () => {
    for (const p of [layoutModules('BADAJOZ', aegLcd5Small, 24, 2)]) {
      const first = p.filter((q) => q.module === 0);
      const last = first[first.length - 1]!;
      expect(last.at + (last.wide ? aegLcd5Small.wide(last.char)! : aegLcd5Small.glyph(last.char)!).length).toBe(24);
    }
  });

  it('fills a module letter by letter, breaking a word wherever the module ends', () => {
    // La Cartuja: «VIAJE | INAGUR | AL AV | E», although «AVE» would fit whole in the last module.
    // (Whether the L there is widened is too small to make out in the photograph.)
    expect(modules(layoutModules('VIAJE INAGURAL AVE', aegLcd7Tall, 24, 4), 4)).toEqual(['VIAJE', 'IN+AG+UR', 'AL+AV', 'E']);
  });

  it('never draws a character across two modules, nor past the last one', () => {
    for (const p of layoutModules('Sevilla-Santa Justa por Ciudad Real y Puertollano', aegLcd7, 24, 3)) {
      expect(p.module).toBeLessThan(3);
      expect(p.at + (p.wide ? aegLcd7.wide(p.char)! : aegLcd7.glyph(p.char)!).length).toBeLessThanOrEqual(24);
    }
  });

  it('drops a blank left at the head of a module', () => {
    const placed = layoutModules('CORDOBA AAAAAAA', aegLcd5, 34, 2);
    expect(placed.filter((p) => p.module === 1)[0]!.at).toBe(0);
  });

  it('draws each run of lit segments in a column as one bar', () => {
    const band = { x: 0, y: 0, width: moduleWidth(SHORT), height: 5 * U };
    // The I is one bar; the E a bar and two columns of three dots.
    expect(moduleInk(layoutModules('I', aegLcd5, 34, 1), aegLcd5, SHORT, band).match(/M/g)).toHaveLength(1);
    expect(moduleInk(layoutModules('E', aegLcd5, 34, 1), aegLcd5, SHORT, band).match(/M/g)).toHaveLength(1 + 6);
  });
});

describe('the platform display', () => {
  it('has short and tall modules of one width, the tall ones writing fewer, larger columns', () => {
    expect(moduleWidth(TALL)).toBeCloseTo(moduleWidth(SHORT));
    expect(moduleWidth(SHORT)).toBeCloseTo(MODULE_WIDTH);
    expect(TALL.columns).toBe(25);
    expect(SHORT.columns).toBe(35);
    expect(TALL.lead).toBe(1);
    expect(TALL.colPitch / SHORT.colPitch).toBeCloseTo(1.4);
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
    expect(modules(middle!, 5)).toEqual(['AVE', 'CORDOBA', '', '', '']);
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
    expect(fitsFrom(frame.calls, aegLcd5, 1)).toBe(true);
  });

  it('starts a second field at a module the first leaves free', () => {
    expect(after('AVE', aegLcd5, 1)).toBe(1);
    expect(after('TALGO 200 Y MAS', aegLcd5, 1)).toBe(2);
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
