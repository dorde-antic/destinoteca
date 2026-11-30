import type { ModuleSpec } from '../../hardware';

/*
 * One unit. Everything is measured in U, a fifth of the height of a capital
 * in the two lower rows, scaled so that the drawing keeps the size it has
 * always had.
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
 *   column one pitch from the next module's first.
 * - The rows, measured from one join to the next in the frontal photograph
 *   of La Cartuja and in the close shot of the film of the Fundación (where
 *   the camera looks up, the heights are read against the capitals): a
 *   lower row takes 10.2 and 10.25 U; the top row 1.45 and 1.51 times as
 *   much, about 15 U. The band of a lower row sits high in its module:
 *   about 2 U of glass above it and 3 U below, in both pictures; the top
 *   row's, in the middle, 3.5 U above and 3.9 below.
 * - In La Cartuja, from the dark line round the opening to the modules,
 *   5.4 U above and 5.6 below (5.1 and 5.0 in the close shot), and the
 *   glass runs past the modules at each side: 3.5 U at the right end, which
 *   the camera faces, 6.5 at the left, where the frame's inner side shows
 *   (2.1 U at the left in the close shot, taken from that side, where the
 *   frame hides some): 3.5 U is kept. The opening, from the middle of its
 *   dark line, is about 4.0 times as wide as it is tall.
 * - The columns are a little narrower than their pitch: the gap between two
 *   is about a tenth of it, as the close shot of «AVE» and «LANZ» in a film
 *   of the Fundación de los Ferrocarriles Españoles shows, and as the
 *   drawing of the utility model DE 85 17 845 U1 has it. The light line
 *   where two modules of a row meet is at the limit of what the photographs
 *   resolve (no more than half a column pitch in the print of the Talgo
 *   200 at Atocha). It is drawn about a column pitch wide, as the
 *   photograph of the smaller unit at Ciudad Real shows its own (0.9 of a
 *   column pitch), and as wide as the strip between two rows.
 *
 * No unit has been measured: there are no sizes here, only proportions.
 */

/** A fifth of a capital of the lower rows, in the drawing's units. */
export const U = 1.875;

export const MODULES = 5;
/** The module the second field of the middle row starts at, at the earliest: «VIA AVE» at Atocha. */
export const CALLS_FROM = 2;
const SEGMENT = 0.87;
/** Every module is as wide as 35 U. */
const WIDE = 35 * U;

/**
 * Where two modules meet, side by side or one above the other, the sheet
 * shows between them as wide as a column pitch of the lower rows. Above and
 * below, that strip is taken from the glass outside the bands
 * (`TRIM` from each side), so that the bands stay where they were
 * measured. Side by side it is a hairline cut from the two glasses,
 * narrower than the glass outside their last columns, and the sheet they
 * stand apart by.
 */
export const JOIN = 1.05 * U;
export const ROW_GAP = JOIN;
export const SEAM = 0.1 * U;
export const SPREAD = JOIN - SEAM;
/** The strip as drawn before, between two rows (0.5 U), and half what it grew by. */
const TRIM = (JOIN - 0.5 * U) / 2;

/** The two rows below: 33 columns, capitals 4.7 columns tall, the band high in the module. */
export const SHORT: ModuleSpec = { columns: 33, colPitch: WIDE / 33, capHeight: 5 * U, segment: SEGMENT, marginTop: 1.75 * U - TRIM, marginBottom: 2.75 * U - TRIM };
/** The top row: 24 columns, capitals 5.2 columns tall, the band in the middle of a taller module. */
export const TALL: ModuleSpec = {
  columns: 24,
  colPitch: WIDE / 24,
  capHeight: 5.21 * (WIDE / 24),
  segment: SEGMENT,
  marginTop: 3.5 * U - TRIM,
  marginBottom: 3.65 * U - TRIM,
};


/** The glass past the modules: at each side, above and below. */
export const PAD_X = 3.5 * U;
export const PAD_TOP = 5.25 * U + TRIM;
export const PAD_BOTTOM = 5.25 * U + TRIM;

export const MODULE_WIDTH = SHORT.columns * SHORT.colPitch;
const tallHeight = TALL.marginTop + TALL.capHeight + TALL.marginBottom;
const shortHeight = SHORT.marginTop + SHORT.capHeight + SHORT.marginBottom;

/** The top of each row of modules, from the glass's top edge. */
export const ROW_TOPS = [PAD_TOP, PAD_TOP + tallHeight + ROW_GAP, PAD_TOP + tallHeight + shortHeight + 2 * ROW_GAP] as const;

export const GLASS_WIDTH = MODULES * MODULE_WIDTH + (MODULES - 1) * SPREAD + 2 * PAD_X;
export const GLASS_HEIGHT = ROW_TOPS[2] + shortHeight + PAD_BOTTOM;

/**
 * The frame around the glass, the same on all four sides: in La Cartuja,
 * from its edge to the middle of the dark line, 0.137 of the opening's
 * height (15 to 16.5 of 115 pixels); in the slide of the Fundación at
 * Atocha, the blue alone 0.10 to 0.13 of it.
 */
export const BEZEL = 11.5;
/**
 * The frame's rounded corners, and the opening's. Fitted to the corners in
 * La Cartuja: the outer radius is 1.35 times the frame's width, and the
 * opening's, at the middle of its dark line, 0.8 times it — rounder than
 * concentric corners would be, as the close shot of the Fundación shows
 * too.
 */
export const RADIUS = 15.5;
export const INNER_RADIUS = 9.3;
/** The dark line around the opening, where the frame meets the glass: 0.035 of the opening's height. */
export const OPENING_LINE = 3;

/** The display's own box. */
export const BOARD_WIDTH = GLASS_WIDTH + 2 * BEZEL;
export const HEIGHT = GLASS_HEIGHT + 2 * BEZEL;

/*
 * The clock hangs in a box of its own, bolted to the display's: as tall as
 * it, a little wider than it is tall, with the same frame and the same
 * margin, its own box touching the display's. Measured in the photograph of
 * La Cartuja, from the outer edges of the frames: the display 494 pixels
 * wide and 146.5 tall, the clock 164 wide and 144 to 146.5 tall (1.07 in
 * the slide of the Fundación, taken more from the side).
 */
export const CLOCK_HEIGHT = HEIGHT;
export const CLOCK_WIDTH = Math.round(HEIGHT * 1.12 * 10) / 10;
/** The two boxes touch: their frames are bolted side by side. */
export const GAP = 0;

export const WIDTH = BOARD_WIDTH + GAP + CLOCK_WIDTH;

/** The glass's top-left corner, inside the frame. */
export const GLASS_AT = { x: BEZEL, y: BEZEL };

/**
 * The maker's mark on the frame, under the glass: in La Cartuja it ends 0.13
 * of the opening's height short of the opening's right edge, and is about
 * 0.04 of it tall.
 */
export const MARK_HEIGHT = 3.6;
export const MARK_RIGHT = BEZEL + GLASS_WIDTH - 11;
