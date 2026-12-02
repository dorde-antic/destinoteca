import { HEIGHT, digit, segments } from '../talgo-puerta/digits';
import { geascript38, type Door, type Face, type Palette } from '../talgo-puerta/draw';

/**
 * The door display of the Talgo VII coaches (Renfe's series 130 and 730,
 * and the Trenhotel), measured on photographs of 2007 and 2015 in units of
 * the pitch of the cells of a line. One of the photographs of 2007 is
 * stretched upwards by an eighth, as a picture of three by two turned into
 * one of four by three would be: its heights are taken back by as much,
 * which makes the frame twice as wide as it is tall, as in the others.
 * Its width and the round of its corners are those of a still of Castilla
 * y León Televisión taken straight on, where the frame reaches about a
 * pitch beyond the last cell.
 *
 * Four lines of fourteen characters in Geascript 38, as tall as AEG drew
 * it, under the printed «Nº DE TREN» and «HORA DE SALIDA»; and at the left,
 * under «COCHE», the coach number in three tall digits of a glass of its
 * own (see digits.ts). The cells stand further apart than on the Talgo 350.
 */

const DIGITS: Face = { segments, squeeze: 1, height: HEIGHT, glyph: digit };

export const CELLS = 14;

export const DOOR: Door = {
  width: 21,
  height: 10.35,
  radius: 2.6,
  rim: 0.22,
  bevel: 0.27,
  lines: [1.67, 3.65, 5.62, 7.6].map((y) => ({ x: 6.25, y })),
  cells: CELLS,
  cellWidth: 0.75,
  face: geascript38(),
  coach: { x: 1.22, y: 4.13, pitch: 1.76, width: 0.98, face: DIGITS },
  legends: [
    { text: 'COCHE', x: 1.18, baseline: 3.95, cap: 0.43, width: 2.1, weight: 700 },
    { text: 'Nº DE TREN', x: 6.25, baseline: 1.5, cap: 0.42, width: 3.35, weight: 700 },
    { text: 'HORA DE SALIDA', x: 13.05, baseline: 1.5, cap: 0.42, width: 5.35, weight: 700 },
  ],
};

/**
 * The colours of the photographs: yellow on brown cells (2015, and a
 * photograph of 2009), and orange on grey ones in daylight (2007, and a
 * television report). The red of a photograph taken at night in 2007 is the
 * photograph's own, not the display's: its characters are yellow.
 *
 * There was once a «rojo» here; old links that ask for it get the default.
 */
export const PALETTES = {
  amarillo: { glass: '#151413', unlit: '#4b3324', unlitLine: '#463022', lit: '#d8d54d', litLine: '#adaa3b', legend: '#9c9c9c' },
  gris: { glass: '#3a393a', unlit: '#626366', unlitLine: '#5c5d60', lit: '#b2633f', litLine: '#934f33', legend: '#d0d0d0' },
} satisfies Record<string, Palette>;

export type Colour = keyof typeof PALETTES;
export const COLOURS = Object.keys(PALETTES) as Colour[];
