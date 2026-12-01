import { geascript38, type Door, type Palette } from '../talgo-puerta/draw';

/**
 * The door display of the Talgo 350 coaches (Renfe's series 102 and 112),
 * measured on two photographs taken straight on at the opening of the line
 * to Granada, in units of the pitch of the cells of a line.
 *
 * Two lines of fourteen characters, the second under the printed
 * «DESTINO:», and the coach number in three larger characters at the top
 * right, after the printed «N° COCHE:». Lines and number are Geascript 38;
 * a character's glass stands about 1.6 times as tall as it is wide in both
 * photographs, against the 1.7 of AEG's drawing, and is drawn so.
 *
 * Photographs of 2012 and later show small marks printed at the top left
 * of the glass, different from one to another and too small to read; they
 * are not drawn.
 */

const FACE = geascript38(0.95);

export const CELLS = 14;

export const DOOR: Door = {
  width: 16.5,
  height: 8.85,
  radius: 1.9,
  rim: 0.18,
  bevel: 0.12,
  lines: [
    { x: 1.28, y: 3.68 },
    { x: 1.28, y: 6.18 },
  ],
  cells: CELLS,
  cellWidth: 0.9,
  face: FACE,
  coach: { x: 10.3, y: 0.95, pitch: 1.35, width: 1.13, face: FACE },
  legends: [
    { text: 'N° COCHE:', x: 3.72, baseline: 2.25, cap: 0.66, width: 4.7, weight: 400 },
    { text: 'DESTINO:', x: 1.28, baseline: 6.06, cap: 0.33, width: 1.97, weight: 400 },
  ],
};

/**
 * The colours of the photographs: yellowish green on green in 2010 and
 * 2012, white on blue at the opening of the line to Granada, and amber on a
 * dark glass in a later one, which gives Atocha the name of Almudena
 * Grandes.
 */
export const PALETTES = {
  azul: { glass: '#1e252b', unlit: '#343a7c', unlitLine: '#313775', lit: '#ebe7e3', litLine: '#a7a4b4', legend: '#c6cacf' },
  verde: { glass: '#162019', unlit: '#2b7744', unlitLine: '#287040', lit: '#dcee55', litLine: '#a7b842', legend: '#bac4be' },
  ambar: { glass: '#1c1a1c', unlit: '#493f37', unlitLine: '#453b34', lit: '#f2a530', litLine: '#bd7e24', legend: '#b9b9bd' },
} satisfies Record<string, Palette>;

export type Colour = keyof typeof PALETTES;
export const COLOURS = Object.keys(PALETTES) as Colour[];
