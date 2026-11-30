import { describe, expect, it } from 'vitest';
import type { Service, View } from '../src/lib/model';
import { defaults } from '../src/lib/params';
import { aegAndenPequeno, frameSchema as smallFrame } from '../src/lib/replicas/aeg-anden-pequeno/def';
import { HEIGHT as SMALL_HEIGHT, MODULE, WIDTH as SMALL_WIDTH } from '../src/lib/replicas/aeg-anden-pequeno/geometry';
import { fits, present as presentSmall, PRODUCT_CHARS } from '../src/lib/replicas/aeg-anden-pequeno/presenter';
import { renderToString as renderSmall, written as writtenSmall, RUNS as SMALL_RUNS } from '../src/lib/replicas/aeg-anden-pequeno/render';
import { aegVestibulo, frameSchema as boardFrame, fromFlat, toFlat, type BoardOptions } from '../src/lib/replicas/aeg-vestibulo/def';
import { GROUPS, MODULES, ROWS } from '../src/lib/replicas/aeg-vestibulo/geometry';
import { present as presentBoard } from '../src/lib/replicas/aeg-vestibulo/presenter';
import { LEGEND_OUTLINES } from '../src/lib/replicas/aeg-vestibulo/legends-data';
import { renderToString as renderBoard, written as writtenBoard } from '../src/lib/replicas/aeg-vestibulo/render';
import { getReplica } from '../src/lib/replicas/registry';

const NOW = Date.UTC(1999, 4, 18, 8, 30, 0);
const view = (services: Service[], notices: View['notices'] = []): View => ({
  now: NOW, timeZone: 'Europe/Madrid', services, total: services.length, notices, placement: { platforms: ['2'], cycle: true },
});
const train = (extra: Partial<Service> = {}): Service => ({
  id: 't',
  number: '28',
  product: { name: 'Regional', shortName: 'REGIONAL' },
  destination: { name: 'Badajoz' },
  callsAfter: [{ place: { name: 'Puertollano', names: ['PLLANO'] } }],
  here: { activity: 'calls', departure: { scheduled: NOW + 10 * 60000 }, platform: { name: '2', confirmed: true } },
  ...extra,
});

const text = (placed: { char: string; module: number }[], module: number): string =>
  placed
    .filter((p) => p.module === module)
    .map((p) => p.char)
    .join('');

describe('the small platform display', () => {
  it('has one module on top and three rows of two, each writing 24 columns', () => {
    expect(SMALL_RUNS.map((run) => run.count)).toEqual([1, 2, 2, 2]);
    expect(MODULE.columns).toBe(24);
    expect(SMALL_WIDTH / SMALL_HEIGHT).toBeGreaterThan(1);
    expect(SMALL_WIDTH / SMALL_HEIGHT).toBeLessThan(1.3);
  });

  it('writes what was photographed at Ciudad Real as it was written there', () => {
    const rows = writtenSmall(defaults(smallFrame) as never);
    expect(text(rows[0]!, 0)).toBe('10:40');
    expect([text(rows[1]!, 0), text(rows[1]!, 1)]).toEqual(['REGION', 'A']);
    expect([text(rows[2]!, 0), text(rows[2]!, 1)]).toEqual(['BADAJ', 'OZ']);
    expect([text(rows[3]!, 0), text(rows[3]!, 1)]).toEqual(['PLLANO', '-BADAJ']);
  });

  it('announces the next train: time, kind, destination and route', () => {
    const frame = presentSmall(view([train()]));
    expect(frame.time).toBe('10:40');
    expect(frame.product).toBe('REGIONAL'.slice(0, PRODUCT_CHARS));
    expect(frame.destination).toBe('BADAJOZ');
    // Longer than a row, it is cut where it runs out, as photographed.
    expect(frame.route).toBe('PLLANO-BADAJOZ');
    expect(fits(frame.route)).toBe(false);
    expect(presentSmall(view([])).time).toBe('');
  });

  it('is a standalone SVG, registered under an id that never changes', () => {
    const svg = renderSmall(defaults(smallFrame) as never);
    expect(svg).toContain(`viewBox="0 0 ${SMALL_WIDTH} ${SMALL_HEIGHT}"`);
    expect(svg).toContain('<title>10:40 · REGIONA · BADAJOZ · PLLANO-BADAJOZ</title>');
    expect(getReplica('aeg-anden-pequeno')).toBe(aegAndenPequeno);
    expect(aegAndenPequeno.reads).toEqual(['services']);
  });
});

describe('the concourse board', () => {
  const departures = { mode: 'departures' } as BoardOptions;

  it('has five rows of eleven modules in five columns', () => {
    expect(ROWS).toBe(5);
    expect(MODULES).toBe(11);
    expect(GROUPS).toEqual({ train: 2, place: 3, time: 1, platform: 1, remarks: 4 });
  });

  it('writes the board of Atocha as it was written there', () => {
    const rows = writtenBoard(fromFlat(defaults(boardFrame)));
    const [train, place] = rows[0]!;
    expect(text(train!, 0)).toBe('IC80');
    expect([0, 1, 2].map((m) => text(place!, m))).toEqual(['Albac', 't-Val', 'encia']);
    expect([0, 1, 2].map((m) => text(rows[1]![1]!, m))).toEqual(['Córdo', 'ba-Se', 'villa']);
    expect([0, 1].map((m) => text(rows[3]![1]!, m))).toEqual(['Cuenc', 'a']);
    // The message runs over the whole bottom row, from module to module.
    expect([0, 1].map((m) => text(rows[4]![0]!, m))).toEqual(['DATO', 'SRE']);
    // At Atocha: «FERE | NTES | A S». The four letters widened to the module's last
    // column leave the N no blank column on this side of the join, so it starts the next.
    expect([0, 1, 2].map((m) => text(rows[4]![1]!, m))).toEqual(['FERE', 'NTES', 'AS']);
  });

  it('round-trips a frame through its flat form', () => {
    const frame = fromFlat(defaults(boardFrame));
    expect(fromFlat(toFlat(frame))).toEqual(frame);
  });

  it('lists the trains, and gives the bottom row to a notice', () => {
    const frame = presentBoard(view([train(), train({ id: 'u', status: 'cancelled' })]), departures);
    expect(frame.rows[0]).toEqual({ train: 'REGIONAL28', place: 'Badajoz', time: '10:40', platform: '2', remarks: '' });
    expect(frame.rows[1]!.remarks).toBe('Suprimido');
    expect(frame.message).toBe('');
    const noticed = presentBoard(view(Array.from({ length: 6 }, (_, i) => train({ id: `t${i}` })), [{ text: 'OBRAS EN LA VIA' }]), departures);
    expect(noticed.message).toBe('OBRAS EN LA VIA');
    expect(noticed.rows[ROWS - 1]!.train).toBe('');
  });

  it('prints its legends by mode, and is registered under an id that never changes', () => {
    const frame = fromFlat(defaults(boardFrame));
    // In Univers, drawn from its outlines: no legend falls back to a font of the viewer's.
    const out = renderBoard(frame, departures);
    const back = renderBoard(frame, { mode: 'arrivals' } as BoardOptions);
    expect(out).toContain(LEGEND_OUTLINES['bold:Salidas']!.d);
    expect(back).toContain(LEGEND_OUTLINES['bold:Procedencia']!.d);
    expect(out).not.toContain('<text');
    expect(back).not.toContain('<text');
    expect(getReplica('aeg-vestibulo')).toBe(aegVestibulo);
    expect(aegVestibulo.selection({ mode: 'arrivals' }).events).toBe('arrivals');
  });
});
