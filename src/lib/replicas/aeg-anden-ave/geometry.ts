import type { ModuleSpec } from '../../hardware';

/*
 * One unit. Everything is measured in U, a fifth of the height of a capital
 * in the two lower rows, scaled so that the drawing keeps the size it has
 * always had (and with it the frame and the clock, drawn in those units).
 *
 * The glass holds three rows of five modules, all as wide as one another.
 * Measured in the pictures (stills of the films of the Fundación de los
 * Ferrocarriles Españoles and RTVE, where the edges of the modules are
 * sharp):
 *
 * - The modules of the two rows below have 33 columns and write capitals
 *   4.7 columns tall; the ones of the top row 24 columns, 1.375 times as far
 *   apart (1.375 and 1.372 in two stills), with capitals 5.2 of their
 *   columns tall. A module is a whole number of columns wide, its last
 *   column one pitch from the next module's first; the strip between two
 *   modules is no wider than the one between two columns.
 * - In the frontal photograph of La Cartuja the glass is 42.6 U tall for its
 *   177 U across; from its top edge to the top row's band, 7.9 U; between
 *   that band and the next, 5.5; between the two short ones, 5; and from the
 *   last band to the bottom edge, 7.1. The glass runs a little past the
 *   modules at each side.
 * - The columns are a little narrower than their pitch: the gap between two
 *   is about a tenth of it, as the close shot of «AVE» and «LANZ» in a film
 *   of the Fundación de los Ferrocarriles Españoles shows, and as the
 *   drawing of the utility model DE 85 17 845 U1 has it.
 *
 * No unit has been measured: there are no sizes here, only proportions.
 */

/** A fifth of a capital of the lower rows, in the drawing's units. */
export const U = 1.875;

export const MODULES = 5;
const SEGMENT = 0.87;
/** Every module is as wide as 35 U. */
const WIDE = 35 * U;

/** The two rows below: 33 columns, capitals 4.7 columns tall. */
export const SHORT: ModuleSpec = { columns: 33, colPitch: WIDE / 33, capHeight: 5 * U, segment: SEGMENT, marginTop: 2.25 * U, marginBottom: 2.25 * U };
const tallCap = 5.21 * (WIDE / 24);
const tallSpare = (tallCap - 7 * U) / 2;
/** The top row: 24 columns, capitals 5.2 columns tall. */
export const TALL: ModuleSpec = {
  columns: 24,
  colPitch: WIDE / 24,
  capHeight: tallCap,
  segment: SEGMENT,
  marginTop: 2.25 * U - tallSpare,
  marginBottom: 2.75 * U - tallSpare,
};

/** The strip of sheet between two rows of modules, and the hairline between two modules of a row. */
export const ROW_GAP = 0.5 * U;
export const SEAM = 0.3 * U;

/** The glass past the modules: at each side, above and below. */
export const PAD_X = 1.5 * U;
export const PAD_TOP = 5.65 * U;
export const PAD_BOTTOM = 4.85 * U;

export const MODULE_WIDTH = SHORT.columns * SHORT.colPitch;
const tallHeight = TALL.marginTop + TALL.capHeight + TALL.marginBottom;
const shortHeight = SHORT.marginTop + SHORT.capHeight + SHORT.marginBottom;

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
