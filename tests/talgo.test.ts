import { describe, expect, it } from 'vitest';
import type { Service, View } from '../src/lib/model';
import { decode, defaults } from '../src/lib/params';
import { geascript } from '../src/lib/hardware';
import { BROCHURE, cellsOf, glyph, SEEN } from '../src/lib/replicas/talgo-puerta/font';
import { digit, RECONSTRUCTED, segments, SEEN as SEEN_DIGITS } from '../src/lib/replicas/talgo-puerta/digits';
import { coachDigits, crystal } from '../src/lib/replicas/talgo-puerta/draw';
import { talgo350Puerta, type Talgo350Options } from '../src/lib/replicas/talgo-350-puerta/def';
import { DOOR as DOOR_350 } from '../src/lib/replicas/talgo-350-puerta/layout';
import { present as present350 } from '../src/lib/replicas/talgo-350-puerta/presenter';
import { renderToString as render350 } from '../src/lib/replicas/talgo-350-puerta/index';
import { talgoViiPuerta, type TalgoViiOptions } from '../src/lib/replicas/talgo-vii-puerta/def';
import { DOOR as DOOR_VII } from '../src/lib/replicas/talgo-vii-puerta/layout';
import { present as presentVii } from '../src/lib/replicas/talgo-vii-puerta/presenter';
import { renderToString as renderVii } from '../src/lib/replicas/talgo-vii-puerta/index';
import { getReplica } from '../src/lib/replicas/registry';

const NOW = Date.UTC(2026, 10, 16, 13, 0, 0);
const options350 = defaults(talgo350Puerta.options) as Talgo350Options;
const optionsVii = defaults(talgoViiPuerta.options) as TalgoViiOptions;
const view = (services: Service[]): View => ({ now: NOW, timeZone: 'Europe/Madrid', services, total: services.length, notices: [], placement: { platforms: [], cycle: true } });

const alvia: Service = {
  id: 'a',
  number: '4071',
  destination: { name: 'Gijón Sanz Crespo', names: ['GIJON'] },
  here: { departure: { scheduled: NOW + 10 * 60000 }, platform: { name: '3', confirmed: true } },
};

describe('the characters of the doors', () => {
  it('are Geascript 38, with the plain «I» and the signs the photographs show', () => {
    const g38 = geascript.geascript38;
    expect(glyph('A')).toEqual(g38.glyph('A'));
    expect(glyph('I')).not.toEqual(g38.glyph('I'));
    for (const char of [':', '-', '.', '/']) {
      expect(g38.glyph(char)).toBeUndefined();
      expect(glyph(char)?.some(Boolean)).toBe(true);
    }
    expect(BROCHURE).not.toContain('A');
    expect(BROCHURE).toContain('K');
    expect(SEEN).not.toContain('K');
  });

  it('write capitals without accents, cut to the line and padded with blanks', () => {
    expect(cellsOf('Málaga', 8).join('')).toBe('MALAGA  ');
    expect(cellsOf('A CORUÑA', 6).join('')).toBe('A CORU');
    expect(cellsOf('madrid-atocha', 14)).toHaveLength(14);
  });

  it('draw the coach number in three digits', () => {
    expect(coachDigits(3)).toBe('003');
    expect(coachDigits('12')).toBe('012');
    expect(coachDigits(1234)).toBe('234');
  });

  it('give the Talgo VII its tall digits, the reconstructed ones apart', () => {
    expect(segments).toHaveLength(70);
    expect(RECONSTRUCTED).toEqual(['1', '2', '3', '4', '7']);
    expect([...SEEN_DIGITS, ...RECONSTRUCTED]).toHaveLength(10);
    // A «0» is a ring: its middle column is off from the second row to the sixth, and an «8» is crossed in the fourth.
    const zero = digit('0');
    const eight = digit('8');
    expect(zero.filter(Boolean).length).toBeLessThan(eight.filter(Boolean).length);
    expect(digit('x').some(Boolean)).toBe(false);
  });
});

describe('Talgo 350 door display', () => {
  it('is registered, reads trains and starts white on blue with the wordmark', () => {
    expect(getReplica('talgo-350-puerta')).toBe(talgo350Puerta);
    expect(talgo350Puerta.reads).toEqual(['services']);
    expect(options350).toMatchObject({ colour: 'azul', coach: 3, first: 'departure', mark: 'renfe' });
  });

  it('fits two lines of fourteen and the coach number inside its glass', () => {
    expect(DOOR_350.lines).toHaveLength(2);
    expect(DOOR_350.lines[0]!.x + DOOR_350.cells - 1 + DOOR_350.cellWidth).toBeLessThan(DOOR_350.width - DOOR_350.rim);
    expect(DOOR_350.coach.x + 2 * DOOR_350.coach.pitch + DOOR_350.coach.width).toBeLessThan(DOOR_350.width);
  });

  it('shows the departure or the train number, and the destination', () => {
    expect(present350(view([alvia]), options350)).toEqual({ first: 'SALIDA: 14:10', second: 'GIJON' });
    expect(present350(view([alvia]), { ...options350, first: 'train' }).first).toBe('TREN: 4071');
    expect(present350(view([]), options350)).toEqual({ first: '', second: '' });
  });

  it('draws every option, the marks only where asked', () => {
    const frame = { first: 'SALIDA: 11:05', second: 'VALENCIA' };
    const svg = render350(frame, options350);
    expect(svg).toContain('N° COCHE:');
    expect(svg).toContain('Coche 003 · SALIDA: 11:05 · VALENCIA');
    for (const colour of ['azul', 'verde', 'ambar'] as const) expect(render350(frame, { ...options350, colour })).toContain('<path');
    expect(render350(frame, { ...options350, mark: 'ninguna' }).length).toBeLessThan(svg.length);
    expect(render350(frame, { ...options350, mark: 'galleta' })).not.toEqual(svg);
  });
});

describe('Talgo VII door display', () => {
  it('is registered and starts yellow on brown, where old links to the red of a photograph also land', () => {
    expect(getReplica('talgo-vii-puerta')).toBe(talgoViiPuerta);
    expect(optionsVii).toMatchObject({ colour: 'amarillo', coach: 6 });
    expect(decode(talgoViiPuerta.options, new URLSearchParams('color=rojo')).colour).toBe('amarillo');
    expect(decode(talgoViiPuerta.options, new URLSearchParams('color=gris')).colour).toBe('gris');
  });

  it('has four lines of fourteen, inside its glass', () => {
    expect(DOOR_VII.lines).toHaveLength(4);
    expect(DOOR_VII.lines[0]!.x + DOOR_VII.cells - 1 + DOOR_VII.cellWidth).toBeLessThan(DOOR_VII.width - DOOR_VII.rim);
  });

  it('shows the departure and the destination as the report of the Alvia does', () => {
    expect(presentVii(view([alvia]))).toEqual({ line1: 'SALIDA: 14:10', line2: 'DESTINO:', line3: 'GIJON', line4: '' });
  });

  it('lights more segments for more text', () => {
    const lit = (lines: string[]) => crystal(DOOR_VII, { coach: '000', lines }).on.length;
    expect(lit(['RENFE', '', '', ''])).toBeGreaterThan(lit(['', '', '', '']));
    expect(renderVii({ line1: 'RENFE', line2: 'SERIE 130', line3: 'TALGO', line4: '21:45' }, { ...optionsVii, colour: 'gris' })).toContain('HORA DE SALIDA');
  });
});
