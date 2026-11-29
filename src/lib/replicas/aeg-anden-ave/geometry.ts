import type { ModuleSpec } from '../../hardware';

/*
 * One unit. Everything is measured in U, the column pitch of a short module,
 * scaled so that the drawing keeps the size it has always had (and with it
 * the frame and the clock, drawn in those units).
 *
 * The glass holds three rows of five modules. Counted in the pictures:
 *
 * - The short modules of the two rows below have 35 columns, and write
 *   capitals five segments tall in the 34 after the first, which the
 *   controller always leaves blank (see lcd-panel.ts); the columns one U apart and the segments as tall as
 *   that: «CORDOBA» in ordinary letters (28 columns) takes 82 % of one in the
 *   photograph of Atocha with two AVE, and «PROCEDE» in wide ones fills one
 *   in the film of the Fundación de los Ferrocarriles Españoles.
 * - The tall modules of the top row are as wide as the short ones but have
 *   25 columns (24 written), 1.4 U apart (1.38 measured against the short ones in the
 *   film), seven segments tall; so their band is 7 U to the short ones' 5
 *   (26 and 18 pixels in the photograph of Atocha).
 * - The columns of two modules keep one pitch across the joint: so a module
 *   is 35 U wide, short or tall.
 * - In the frontal photograph of La Cartuja the glass is 42.6 U tall for its
 *   177 U across; from its top edge to the top row's band, 7.9 U; between
 *   that band and the next, 5.5; between the two short ones, 5; and from the
 *   last band to the bottom edge, 7.1. The glass runs a little past the
 *   modules at each side.
 * - The segments are a little narrower than the column pitch: the gap
 *   between two columns is about a tenth of it, as the close shot of «AVE»
 *   and «LANZ…» in a film of the Fundación de los Ferrocarriles Españoles
 *   shows.
 *
 * No unit has been measured: there are no sizes here, only proportions.
 */

/** The column pitch of a short module, in the drawing's units. */
export const U = 1.875;

export const MODULES = 5;
const SEGMENT = 0.87;

/** The top row: 25 columns seven segments tall. */
export const TALL: ModuleSpec = { columns: 25, lead: 1, rows: 7, colPitch: 1.4 * U, rowPitch: U, segment: SEGMENT, marginTop: 2.25 * U, marginBottom: 2.75 * U };
/** The two rows below: 35 columns five segments tall. */
export const SHORT: ModuleSpec = { columns: 35, lead: 1, rows: 5, colPitch: U, rowPitch: U, segment: SEGMENT, marginTop: 2.25 * U, marginBottom: 2.25 * U };

/** The strip of sheet between two rows of modules, and the hairline between two modules of a row. */
export const ROW_GAP = 0.5 * U;
export const SEAM = 0.3 * U;

/** The glass past the modules: at each side, above and below. */
export const PAD_X = 1.5 * U;
export const PAD_TOP = 5.65 * U;
export const PAD_BOTTOM = 4.85 * U;

export const MODULE_WIDTH = SHORT.columns * SHORT.colPitch;
const tallHeight = TALL.marginTop + TALL.rows * TALL.rowPitch + TALL.marginBottom;
const shortHeight = SHORT.marginTop + SHORT.rows * SHORT.rowPitch + SHORT.marginBottom;

/** The top of each row of modules, from the glass's top edge. */
export const ROW_TOPS = [PAD_TOP, PAD_TOP + tallHeight + ROW_GAP, PAD_TOP + tallHeight + shortHeight + 2 * ROW_GAP] as const;

export const GLASS_WIDTH = MODULES * MODULE_WIDTH + 2 * PAD_X;
export const GLASS_HEIGHT = ROW_TOPS[2] + shortHeight + PAD_BOTTOM;

/** The frame around the glass, the same on all four sides. */
export const BEZEL = 9;
/**
 * The frame's rounded corners, and the opening's, concentric with them: the
 * frame is then of one width all the way round, corners included. The
 * radius is kept well above the frame's width, so that the opening turns
 * roundly too; with an opening almost square against a round outer corner,
 * the frame reads as if it narrowed there, which the photographs do not
 * show.
 */
export const RADIUS = 13;
export const INNER_RADIUS = RADIUS - BEZEL;
/** The dark line around the opening, where the frame meets the glass. */
export const OPENING_LINE = 3;

/** The display's own box. */
export const BOARD_WIDTH = GLASS_WIDTH + 2 * BEZEL;
export const HEIGHT = GLASS_HEIGHT + 2 * BEZEL;

/*
 * The clock hangs in a box of its own, bolted to the display's: as tall as
 * it, a little wider than it is tall, with the same frame and the same
 * margin, its own box touching the display's. Measured in the photograph of
 * La Cartuja, where the two are 486 and 160 wide and both 136 tall.
 */
export const CLOCK_HEIGHT = HEIGHT;
export const CLOCK_WIDTH = Math.round(HEIGHT * 1.18 * 10) / 10;
/** The two boxes touch: their frames are bolted side by side. */
export const GAP = 0;

export const WIDTH = BOARD_WIDTH + GAP + CLOCK_WIDTH;

/** The glass's top-left corner, inside the frame. */
export const GLASS_AT = { x: BEZEL, y: BEZEL };

/** The maker's mark on the frame, under the glass and ending just before the corner turns. */
export const MARK_HEIGHT = 3.6;
export const MARK_RIGHT = BOARD_WIDTH - RADIUS - 2;
