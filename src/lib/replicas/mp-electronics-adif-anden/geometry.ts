import { MP_ADVANCE } from '../../hardware';
import { PANEL_ROWS } from '../mp-electronics-adif/geometry';

/**
 * Where everything goes on a platform display, in units of the distance
 * between two LEDs, as on the boards. Measured on photographs of the three
 * models (Alcázar de San Juan and others), set square.
 *
 * - `plain`: the stripe, the platform legend and number, then the rows.
 *   Measured on its own on the photograph of Madrid Chamartín's platform 10,
 *   taken almost head-on and set square, with the LED pitch read off the
 *   panels' own dots.
 * - `clock`: the same, with a round clock at the far end; drawn in the same
 *   way, with its own width and clock.
 * - `vertical`: the clock and the number side by side above the rows, the
 *   stripe down the whole side.
 */
export type Kind = 'plain' | 'clock' | 'vertical';

export { PANEL_ROWS };
/** LEDs between the time panel and the train panel: photographs show about a character's width. */
export const TIME_TRAIN_GAP = 10;
const MARGIN = 4;
const STRIPE = 9;

/** The rows: time and train side by side, then the destination and the running line as wide as both. */
export const TIME_COLS = 5 * MP_ADVANCE;
export const TRAIN_COLS = 13 * MP_ADVANCE;
export const ROWS_WIDTH = TIME_COLS + TIME_TRAIN_GAP + TRAIN_COLS;

export interface Box {
  x: number;
  y: number;
  width: number;
  height: number;
}

/** Offsets inside the block of rows: the legends' baselines and the panels' first rows of LEDs. */
export interface RowTops {
  legend1: number;
  time: number;
  legend2: number;
  destination: number;
  line: number;
}

/** Sizes of the printed column legends: the Spanish word, the English one and the space before and after the bar between them. */
export interface LegendStyle {
  strong: number;
  en: number;
  gap: { before: number; after: number };
  spacing: number;
  /** Where the English words were measured, the width each is drawn to. */
  enWidths?: { time: number; train: number; place: number };
  /**
   * Where the bar was measured: its font size, the stroke that thickens it,
   * in a font with known metrics, and how far it is raised off the baseline.
   */
  bar?: { size: number; stroke: number; rise: number };
}

/**
 * The platform legend set flush left in a column of its own, the number
 * under it, as on the plain board: "Vía", the regional word where there is
 * one, then "PLATFORM" in narrow capitals.
 */
export interface PlatformColumn {
  size: number;
  regionalY: number;
  enSize: number;
  /** The English word is narrower than any font at hand: it is drawn to the photographed width. */
  enWidth: number;
  /** Baseline of "PLATFORM" below "Vía", and below the regional word when there is one. */
  enDrop: number;
}

/** The housing's border around the face, as wide on all four sides; the face ends at a dark groove. */
export interface Frame {
  width: number;
}

export interface Layout {
  width: number;
  height: number;
  /** The housing's border, where it has been measured; the others are drawn as one box. */
  frame?: Frame;
  stripe: Box;
  /** Left edge and top of the block of rows. */
  rows: { x: number; y: number };
  rowTops: RowTops;
  legend: LegendStyle;
  /** Where the platform legend and the number go. */
  platform: { x: number; legendY: number; numberY: number; size: number; anchor: 'start' | 'middle'; stacked: boolean; column?: PlatformColumn; numberStretch?: number };
  clock?: { cx: number; cy: number; diameter: number };
  /** Right end of "MP ELECTRONICS", its baseline and its cap height. */
  logo: { right: number; baseline: number; cap: number };
}

/** Offsets inside the block of rows. */
export const ROW_TOPS: RowTops = { legend1: 6.5, time: 9, legend2: 27.5, destination: 30, line: 44 };
const ROWS_HEIGHT = ROW_TOPS.line + PANEL_ROWS;
const LEGEND: LegendStyle = { strong: 4.6, en: 2.9, gap: { before: 1, after: 1 }, spacing: 0.15 };

/**
 * The plain board as photographed at Madrid Chamartín (platform 10), from
 * the housing's top-left corner. The destination row stands well below the
 * time and train, the legends are about half as tall as a panel, and the
 * stripe is about a character and a half wide. The English words and the
 * number are in narrower letters than any font at hand: the words are drawn
 * to their photographed widths, the number narrowed to match. The bar
 * between them stops short of the panel below, as on the board. Round the
 * face runs the housing's border, about five LEDs wide on all four sides,
 * set off by a dark groove; the logo is on the face, above it.
 */
const PLAIN = {
  height: 87.5,
  frame: { width: 5.3 },
  // The stripe runs down the whole face, as far from the groove at the bottom as at the top.
  stripe: { x: 6.7, y: 6.6, width: 13.1, height: 87.5 - 2 * 6.6 },
  legendX: 24.5,
  rowsY: 10.8,
  rowTops: { legend1: 5.8, time: 9, legend2: 33.8, destination: 37, line: 52.7 },
  // The bar is about a whole LED wide and runs from the capitals' top to a little below the baseline.
  legend: { strong: 7.4, en: 4.6, gap: { before: 3.5, after: 2.4 }, spacing: 0, enWidths: { time: 12, train: 12.2, place: 24.7 }, bar: { size: 6.5, stroke: 0.4, rise: 0.55 } },
  via: { y: 24.1, regionalDrop: 6.6, enDrop: 5.2, enWidth: 15.3 },
  number: { y: 72.2, size: 28.5, width: 23.1, stretch: 0.8 },
  logo: { right: 100.8, baseline: 80.5, cap: 2.7 },
} as const;

/**
 * What sets one board of the family apart from the other: its width, where
 * the rows start and, on the one with a clock, the clock's diameter (its
 * outer ring) and centre, all from the left-handed board's left edge.
 */
interface Board {
  width: number;
  rowsX: number;
  clock?: { cx: number; diameter: number };
}

/** The board without a clock, as photographed at Madrid Chamartín (platform 10). */
const PLAIN_BOARD: Board = { width: 232.6, rowsX: 61.9 };

/**
 * The board with a clock, as photographed at Barcelona Sants (platform 3),
 * set square, with the LED pitch read off the panels: it is drawn like the
 * plain board, and only its width, where its rows start and its clock are
 * measured on it. The clock's ring is about 62 LEDs across, its centre
 * halfway down and some 36 LEDs past the end of the rows.
 */
const CLOCK_BOARD: Board = { width: 299.4, rowsX: 68.6, clock: { cx: 259, diameter: 62.4 } };

function board(spec: Board, side: 'left' | 'right'): Layout {
  const { width } = spec;
  const { height } = PLAIN;
  // Left-handed (as photographed): stripe, platform, rows, clock; right-handed is the mirror image,
  // with the legend and the number still set flush left.
  const flip = (x: number, w: number) => (side === 'left' ? x : width - x - w);
  const rowsX = flip(spec.rowsX, ROWS_WIDTH);
  const columnWidth = PLAIN.number.width;
  return {
    width,
    height,
    frame: PLAIN.frame,
    stripe: { ...PLAIN.stripe, x: flip(PLAIN.stripe.x, PLAIN.stripe.width) },
    rows: { x: rowsX, y: PLAIN.rowsY },
    rowTops: PLAIN.rowTops,
    legend: PLAIN.legend,
    platform: {
      x: flip(PLAIN.legendX, columnWidth),
      legendY: PLAIN.via.y,
      numberY: PLAIN.number.y,
      size: PLAIN.number.size,
      anchor: 'start',
      stacked: true,
      column: { size: PLAIN.legend.strong, regionalY: PLAIN.via.y + PLAIN.via.regionalDrop, enSize: PLAIN.legend.en, enWidth: PLAIN.via.enWidth, enDrop: PLAIN.via.enDrop },
      numberStretch: PLAIN.number.stretch,
    },
    clock: spec.clock && { cx: flip(spec.clock.cx, 0), cy: height / 2, diameter: spec.clock.diameter },
    logo: { right: rowsX + PLAIN.logo.right, baseline: PLAIN.logo.baseline, cap: PLAIN.logo.cap },
  };
}

function vertical(side: 'left' | 'right'): Layout {
  const width = MARGIN + STRIPE + 4 + ROWS_WIDTH + 6;
  const top = 70;
  const height = top + ROWS_HEIGHT + 9;
  // Left-handed (as photographed): stripe, then everything else; right-handed is the mirror image.
  const flip = (x: number, w: number) => (side === 'left' ? x : width - x - w);
  const rowsX = MARGIN + STRIPE + 4;
  return {
    width,
    height,
    stripe: { x: flip(MARGIN, STRIPE), y: MARGIN, width: STRIPE, height: height - 2 * MARGIN },
    rows: { x: flip(rowsX, ROWS_WIDTH), y: top },
    rowTops: ROW_TOPS,
    legend: LEGEND,
    platform: { x: flip(rowsX + 30, 0), legendY: MARGIN + 9, numberY: 61, size: 40, anchor: 'middle', stacked: false },
    clock: { cx: flip(width - 6 - 25, 0), cy: 36, diameter: 50 },
    logo: { right: flip(rowsX, ROWS_WIDTH) + ROWS_WIDTH / 2 + 10, baseline: height - 3.2, cap: 1.3 },
  };
}

export function layout(kind: Kind, side: 'left' | 'right'): Layout {
  if (kind === 'plain') return board(PLAIN_BOARD, side);
  return kind === 'vertical' ? vertical(side) : board(CLOCK_BOARD, side);
}

export const sizeOf = (kind: Kind): { width: number; height: number } => {
  const { width, height } = layout(kind, 'left');
  return { width, height };
};
