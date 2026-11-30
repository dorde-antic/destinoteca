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
 * - Read against the capitals (the camera looking up shortens the heights
 *   by about a twenty-fifth), a row takes 10.6 column pitches from one join
 *   to the next, and the band sits high in it: about 2.1 pitches of glass
 *   above the capitals and 3.2 below, in all three rows of two.
 * - The sheet runs 0.4 pitch past the modules at each side; at the top the
 *   first module almost touches its line (about half a pitch), at the
 *   bottom 2 pitches of it show. From the middle of the opening's dark line
 *   to the sheet's line, 6.96 C above and 4.6 C below, which the camera
 *   looking up makes uneven: the sheet is taken as centred, at their mean.
 *   The opening is 72.5 C wide: 2.9 times as wide as a module.
 * - The frame, from its edge to the middle of the dark line, 4.95 C at the
 *   sides and at the top (5.4 at the bottom); its outer corners fit a
 *   radius of 1.15 times that. The dark line is about 1 C wide, about as
 *   many column pitches as on the long display. AEG's mark ends 3.3 C short
 *   of the opening's right edge.
 * - The modules sit in a light sheet with a thin dark line round it, in the
 *   middle of a much larger glass; around that, the blue frame, as wide on
 *   every side, with AEG's mark at the bottom right. The whole is a little
 *   wider than it is tall.
 *
 * No unit has been measured: there are no sizes here, only proportions.
 */

/** The column pitch, in the drawing's units. */
export const C = 3;

/** 24 columns in the width 25 C, capitals 5.2 columns tall, in a module 10.4 C tall with the band 1.9 C below its top, less what `TRIM` gives the strip between rows. */
const PITCH = (25 * C) / 24;
const CAP = 5.23 * PITCH;

/**
 * Where two modules meet, side by side or one above the other, the sheet
 * shows between them about a column pitch wide (0.9 of one, between the
 * two modules of a row in the photograph). Between two rows that strip is
 * taken from the glass outside the bands (`TRIM` from each side), so that
 * the bands stay where they were measured; side by side it is a hairline
 * cut from the two glasses, narrower than the glass outside their last
 * columns, and the sheet they stand apart by.
 */
export const JOIN = 1.05 * C;
export const ROW_GAP = JOIN;
export const SEAM = 0.1 * C;
export const SPREAD = JOIN - SEAM;
/** Half of what the strip between two rows grew by, from the 0.6 C drawn before. */
const TRIM = (JOIN - 0.6 * C) / 2;

export const MODULE: ModuleSpec = { columns: 24, colPitch: PITCH, capHeight: CAP, segment: 0.87, marginTop: 1.9 * C - TRIM, marginBottom: 10.4 * C - CAP - 1.9 * C - TRIM };
export const MODULE_WIDTH = MODULE.columns * MODULE.colPitch;
export const MODULE_HEIGHT = MODULE.marginTop + MODULE.capHeight + MODULE.marginBottom;

/** The sheet past the modules, inside its line. */
export const SHEET_PAD = { x: 0.4 * C, top: 0.6 * C + TRIM, bottom: 2 * C + TRIM };

export const SHEET_WIDTH = 2 * MODULE_WIDTH + SPREAD + 2 * SHEET_PAD.x;
export const SHEET_HEIGHT = 4 * MODULE_HEIGHT + 3 * ROW_GAP + SHEET_PAD.top + SHEET_PAD.bottom;

/** The glass around the sheet. */
export const GLASS_WIDTH = 72.5 * C;
export const GLASS_HEIGHT = 58 * C;

export const BEZEL = 5 * C;
export const RADIUS = 5.75 * C;
export const INNER_RADIUS = 3.5 * C;
export const OPENING_LINE = 1 * C;

export const WIDTH = GLASS_WIDTH + 2 * BEZEL;
export const HEIGHT = GLASS_HEIGHT + 2 * BEZEL;

export const GLASS_AT = { x: BEZEL, y: BEZEL };
export const SHEET_AT = { x: GLASS_AT.x + (GLASS_WIDTH - SHEET_WIDTH) / 2, y: GLASS_AT.y + (GLASS_HEIGHT - SHEET_HEIGHT) / 2 };

/** The top-left corner of each row's first module: the top one centred. */
export const ROWS = [0, 1, 2, 3].map((i) => ({
  x: SHEET_AT.x + SHEET_PAD.x + (i === 0 ? (MODULE_WIDTH + SPREAD) / 2 : 0),
  y: SHEET_AT.y + SHEET_PAD.top + i * (MODULE_HEIGHT + ROW_GAP),
  count: i === 0 ? 1 : 2,
}));

/** AEG's mark on the frame, at the bottom right. */
export const MARK_HEIGHT = 1.3 * C;
export const MARK_RIGHT = GLASS_AT.x + GLASS_WIDTH - 3.3 * C;
