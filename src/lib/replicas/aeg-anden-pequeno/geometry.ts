import type { ModuleSpec } from '../../hardware';

/*
 * One unit, in C, a twenty-fifth of the width of one of its modules,
 * scaled for drawing.
 *
 * Measured in the stills of RTVE's «Viajeros al tren» (1999) at Ciudad
 * Real, stacked frame on frame, the camera looking up at the unit:
 *
 * - Four rows of modules: one alone on top, centred, and three rows of two.
 * - Every module has 24 columns, which keep one pitch across the meeting of
 *   two modules (24.0 and 24.1 pitches between two joints), and «BADAJ» or
 *   «REGION» fill them to the last: as wide as a tall module of the
 *   platform display, written the same way.
 * - The capitals are 5.2 column pitches tall, with the E's arms and the A's
 *   crossbar at the heights of every other module.
 * - The modules sit in a light sheet with a thin dark line round it, in the
 *   middle of a much larger glass; around that, the blue frame, as wide on
 *   every side, with AEG's mark at the bottom right. The whole is a little
 *   wider than it is tall.
 *
 * No unit has been measured: there are no sizes here, only proportions.
 */

/** The column pitch, in the drawing's units. */
export const C = 3;

/** 24 columns in the width 25 C, capitals 5.2 columns tall, in a module as tall as 10.4 C. */
const PITCH = (25 * C) / 24;
const CAP = 5.23 * PITCH;
export const MODULE: ModuleSpec = { columns: 24, colPitch: PITCH, capHeight: CAP, segment: 0.87, marginTop: (10.4 * C - CAP) / 2, marginBottom: (10.4 * C - CAP) / 2 };
export const MODULE_WIDTH = MODULE.columns * MODULE.colPitch;
export const MODULE_HEIGHT = MODULE.marginTop + MODULE.capHeight + MODULE.marginBottom;

/** The strip of sheet between two rows, and the hairline between two modules. */
export const ROW_GAP = 0.6 * C;
export const SEAM = 0.3 * C;
/** The sheet past the modules, inside its line. */
export const SHEET_PAD = { x: 0.2 * C, y: 1.6 * C };

export const SHEET_WIDTH = 2 * MODULE_WIDTH + 2 * SHEET_PAD.x;
export const SHEET_HEIGHT = 4 * MODULE_HEIGHT + 3 * ROW_GAP + 2 * SHEET_PAD.y;

/** The glass around the sheet. */
export const GLASS_WIDTH = 70.5 * C;
export const GLASS_HEIGHT = 59.8 * C;

export const BEZEL = 5.5 * C;
export const RADIUS = 6 * C;
export const INNER_RADIUS = 3.5 * C;
export const OPENING_LINE = 0.5 * C;

export const WIDTH = GLASS_WIDTH + 2 * BEZEL;
export const HEIGHT = GLASS_HEIGHT + 2 * BEZEL;

export const GLASS_AT = { x: BEZEL, y: BEZEL };
export const SHEET_AT = { x: GLASS_AT.x + (GLASS_WIDTH - SHEET_WIDTH) / 2, y: GLASS_AT.y + (GLASS_HEIGHT - SHEET_HEIGHT) / 2 };

/** The top-left corner of each row's first module: the top one centred. */
export const ROWS = [0, 1, 2, 3].map((i) => ({
  x: SHEET_AT.x + SHEET_PAD.x + (i === 0 ? MODULE_WIDTH / 2 : 0),
  y: SHEET_AT.y + SHEET_PAD.y + i * (MODULE_HEIGHT + ROW_GAP),
  count: i === 0 ? 1 : 2,
}));

/** AEG's mark on the frame, at the bottom right. */
export const MARK_HEIGHT = 1.3 * C;
export const MARK_RIGHT = WIDTH - 5.4 * C;
