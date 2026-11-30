import type { ModuleSpec } from '../../hardware';

/*
 * One board, in C, a twentieth of the width of one of its modules, scaled
 * for drawing.
 *
 * Measured in the stills of RTVE's «Viajeros al tren» (1999), above all a
 * close shot of a departures board at Madrid-Puerta de Atocha, stacked
 * frame on frame; the boards of Ciudad Real and Sevilla-Santa Justa in the
 * same programme are laid out alike:
 *
 * - A printed white face: the title and its English on top, the column
 *   headings with their English under them, and five rows of liquid-crystal
 *   modules.
 * - Each row is eleven modules in five groups: the train in two, the
 *   destination (or origin) in three, the time in one, the platform in one
 *   and the remarks in four. The groups stand a little apart; the modules of
 *   a group meet at a hairline.
 * - A module has 19 columns (19.4 pitches between two joints, with the
 *   joint's own strip), and «Albac», «Córdo» and «Cuenc» fill them
 *   exactly. Its characters, with lower case, are about 5.4 column pitches
 *   tall, close to the tall modules of AEG's platform display.
 * - The module's band is as tall as the characters; the glass above and
 *   below it is 1.8 C, and 2.3 C of the face shows between two rows.
 *
 * No unit has been measured: there are no sizes here, only proportions.
 */

export const C = 2;

/** 19 columns in the width 20 C, capitals 5.4 columns tall, in a module as tall as 8.6 C. */
const PITCH = (20 * C) / 19;
const CAP = 5.4 * PITCH;
export const MODULE: ModuleSpec = { columns: 19, colPitch: PITCH, capHeight: CAP, segment: 0.87, marginTop: (8.6 * C - CAP) / 2, marginBottom: (8.6 * C - CAP) / 2 };
export const MODULE_WIDTH = MODULE.columns * MODULE.colPitch;
export const MODULE_HEIGHT = MODULE.marginTop + MODULE.capHeight + MODULE.marginBottom;

/** The columns of a row, left to right, in modules. */
export const GROUPS = { train: 2, place: 3, time: 1, platform: 1, remarks: 4 } as const;
export type Column = keyof typeof GROUPS;
export const COLUMNS = Object.keys(GROUPS) as Column[];
export const MODULES = Object.values(GROUPS).reduce((a, b) => a + b, 0);
export const ROWS = 5;

/** Between two groups, and the hairline between two modules of a group. */
export const GROUP_GAP = 1.1 * C;
export const SEAM = 0.25 * C;
export const ROW_GAP = 2.3 * C;

/** The face past the modules at the sides and at the bottom, and the printed header above them. */
export const MARGIN = 2.8 * C;
export const BOTTOM = 2.2 * C;
export const HEADER = 24.2 * C;

/** The left edge of each group. */
export const GROUP_X: Record<Column, number> = (() => {
  const out = {} as Record<Column, number>;
  let x = MARGIN;
  for (const column of COLUMNS) {
    out[column] = x;
    x += GROUPS[column] * MODULE_WIDTH + GROUP_GAP;
  }
  return out;
})();

export const WIDTH = MARGIN * 2 + MODULES * MODULE_WIDTH + (COLUMNS.length - 1) * GROUP_GAP;
export const rowTop = (row: number): number => HEADER + row * (MODULE_HEIGHT + ROW_GAP);
export const HEIGHT = rowTop(ROWS - 1) + MODULE_HEIGHT + BOTTOM;

/** The printed header: baselines and sizes, in C, read in the close shot of Atocha. */
export const TITLE = { baseline: 10.6 * C, cap: 6.7 * C, x: 3.9 * C };
export const TITLE_EN = { cap: 3.0 * C, x: 53 * C };
export const HEADING = { baseline: 18.9 * C, cap: 3.9 * C };
export const HEADING_EN = { baseline: 23 * C, cap: 1.7 * C };
