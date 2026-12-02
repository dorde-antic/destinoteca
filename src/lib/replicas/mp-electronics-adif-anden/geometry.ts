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
 * - `clock`: the rows, then the platform number and the stripe, with a
 *   round clock at the far end.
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

/**
 * The housing's border around the face: how wide it is on each side (the
 * face ends at a dark groove), and the darker lip along its bottom edge.
 */
export interface Frame {
  side: number;
  top: number;
  bottom: number;
  lip: number;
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
 * face runs the housing's border, about five LEDs wide, set off by a dark
 * groove, with a narrower border and a darker lip at the bottom.
 */
const PLAIN = {
  width: 232.6,
  height: 87.5,
  frame: { side: 5.3, top: 5.4, bottom: 3.3, lip: 1.9 },
  stripe: { x: 6.7, y: 6.6, width: 13.1, height: 71.3 },
  legendX: 24.5,
  rows: { x: 61.9, y: 10.8 },
  rowTops: { legend1: 5.8, time: 9, legend2: 33.8, destination: 37, line: 52.7 },
  // The bar is about a whole LED wide and runs from the capitals' top to a little below the baseline.
  legend: { strong: 7.4, en: 4.6, gap: { before: 3.5, after: 2.4 }, spacing: 0, enWidths: { time: 12, train: 12.2, place: 24.7 }, bar: { size: 6.5, stroke: 0.4, rise: 0.55 } },
  via: { y: 24.1, regionalDrop: 6.6, enDrop: 5.2, enWidth: 15.3 },
  number: { y: 72.2, size: 28.5, width: 23.1, stretch: 0.8 },
  logo: { right: 100.8, baseline: 80.5, cap: 2.7 },
} as const;

function plain(side: 'left' | 'right'): Layout {
  const { width, height } = PLAIN;
  // Left-handed (as photographed): stripe, platform, rows; right-handed is the mirror image,
  // with the legend and the number still set flush left.
  const flip = (x: number, w: number) => (side === 'left' ? x : width - x - w);
  const rowsX = flip(PLAIN.rows.x, ROWS_WIDTH);
  const columnWidth = PLAIN.number.width;
  return {
    width,
    height,
    frame: PLAIN.frame,
    stripe: { ...PLAIN.stripe, x: flip(PLAIN.stripe.x, PLAIN.stripe.width) },
    rows: { x: rowsX, y: PLAIN.rows.y },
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
    logo: { right: rowsX + PLAIN.logo.right, baseline: PLAIN.logo.baseline, cap: PLAIN.logo.cap },
  };
}

function withClock(side: 'left' | 'right'): Layout {
  const clockWidth = 64;
  const platformWidth = 40;
  const width = MARGIN + clockWidth + 2 + ROWS_WIDTH + 6 + platformWidth + STRIPE + MARGIN;
  const height = MARGIN + ROWS_HEIGHT + 9;
  // Right-handed: clock, rows, number, stripe. Left-handed is the mirror image.
  const flip = (x: number, w: number) => (side === 'right' ? x : width - x - w);
  const clockX = MARGIN;
  const rowsX = MARGIN + clockWidth + 2;
  const platformX = rowsX + ROWS_WIDTH + 6;
  const stripeX = width - MARGIN - STRIPE;
  return {
    width,
    height,
    stripe: { x: flip(stripeX, STRIPE), y: MARGIN, width: STRIPE, height: height - 2 * MARGIN },
    rows: { x: flip(rowsX, ROWS_WIDTH), y: MARGIN },
    rowTops: ROW_TOPS,
    legend: LEGEND,
    platform: { x: flip(platformX, platformWidth) + platformWidth / 2, legendY: MARGIN + 8, numberY: MARGIN + ROWS_HEIGHT - 1, size: 36, anchor: 'middle', stacked: true },
    clock: { cx: flip(clockX, clockWidth) + clockWidth / 2, cy: height / 2, diameter: 58 },
    logo: { right: flip(rowsX, ROWS_WIDTH) + ROWS_WIDTH / 2 + 10, baseline: height - 3.2, cap: 1.3 },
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
  if (kind === 'plain') return plain(side);
  return kind === 'vertical' ? vertical(side) : withClock(side);
}

export const sizeOf = (kind: Kind): { width: number; height: number } => {
  const { width, height } = layout(kind, 'left');
  return { width, height };
};
