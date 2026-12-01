import type { Point } from '../../hardware/geascript';

/**
 * The coach number of the Talgo VII's doors: three tall digits, narrower and
 * taller than the characters of the lines, at the left of the glass.
 *
 * The photographs show each digit as three columns of seven rows of
 * squares, every square of the five middle rows crossed by its diagonals,
 * the strokes a column wide; the corners of a «0» or an «8» are rounded and
 * the «8» is pinched at its waist, as in the brochure's Geascript 38. No
 * photograph is sharp enough to show how the glass is cut beyond that, so
 * the segments here are a reconstruction: in the middle rows, the four
 * triangles of each square; in the top and bottom rows, a square, or one
 * whose outer corner is cut off by a quarter circle, as Geascript 38 does.
 *
 * Measured in units of the digit's width: as tall as 2.16 widths, which is
 * what the photographs give.
 */

export const HEIGHT = 2.16;
export const COLUMNS = 3;
export const ROWS = 7;
const W = 1 / COLUMNS;
const H = HEIGHT / ROWS;
/** Radius of the quarter circle that rounds an outer corner. */
const R = 0.22;
const ARC = 8;

/** Points of a quarter circle round `centre`, between the angles `from` and `to` and without its ends. */
function arc(centre: Point, from: number, to: number): Point[] {
  return Array.from({ length: ARC - 1 }, (_, i) => {
    const t = from + ((to - from) * (i + 1)) / ARC;
    return [centre[0] + R * Math.cos(t), centre[1] + R * Math.sin(t)] as const;
  });
}

/**
 * The corner square at column `c` of row `r` (0 or the last), as its corner
 * piece and the rest.
 */
function cornerCell(c: number, r: number): [Point[], Point[]] {
  const x0 = c * W;
  const y0 = r * H;
  const x1 = x0 + W;
  const y1 = y0 + H;
  const left = c === 0;
  const top = r === 0;
  const cx = left ? x0 + R : x1 - R;
  const cy = top ? y0 + R : y1 - R;
  // The corner of the glyph, and the two points where the arc meets the edges.
  const corner: Point = [left ? x0 : x1, top ? y0 : y1];
  const onRow: Point = [cx, corner[1]];
  const onColumn: Point = [corner[0], cy];
  const angle = (point: Point) => Math.atan2(point[1] - cy, point[0] - cx);
  // Sweep the short way round, from the point on the row to the one on the column.
  const a = angle(onRow);
  let b = angle(onColumn);
  if (b - a > Math.PI) b -= 2 * Math.PI;
  if (a - b > Math.PI) b += 2 * Math.PI;
  const bend = arc([cx, cy], a, b);
  const piece: Point[] = [corner, onRow, ...bend, onColumn];
  const far: Point[] = [
    [left ? x1 : x0, top ? y0 : y1],
    [left ? x1 : x0, top ? y1 : y0],
    [left ? x0 : x1, top ? y1 : y0],
  ];
  const rest: Point[] = [onRow, ...far, onColumn, ...[...bend].reverse()];
  return [piece, rest];
}

/** The four triangles of a crossed square: top, right, bottom, left. */
function crossed(c: number, r: number): Point[][] {
  const x0 = c * W;
  const y0 = r * H;
  const x1 = x0 + W;
  const y1 = y0 + H;
  const m: Point = [(x0 + x1) / 2, (y0 + y1) / 2];
  return [
    [[x0, y0], [x1, y0], m],
    [[x1, y0], [x1, y1], m],
    [[x1, y1], [x0, y1], m],
    [[x0, y1], [x0, y0], m],
  ];
}

interface Cell {
  /** Index of its first segment. */
  first: number;
  kind: 'corner' | 'plain' | 'crossed';
}

const SEGMENTS: Point[][] = [];
const CELLS: Cell[][] = [];
for (let r = 0; r < ROWS; r++) {
  const row: Cell[] = [];
  for (let c = 0; c < COLUMNS; c++) {
    const first = SEGMENTS.length;
    const edge = r === 0 || r === ROWS - 1;
    if (edge && c !== 1) {
      SEGMENTS.push(...cornerCell(c, r));
      row.push({ first, kind: 'corner' });
    } else if (edge) {
      SEGMENTS.push([[c * W, r * H], [(c + 1) * W, r * H], [(c + 1) * W, (r + 1) * H], [c * W, (r + 1) * H]]);
      row.push({ first, kind: 'plain' });
    } else {
      SEGMENTS.push(...crossed(c, r));
      row.push({ first, kind: 'crossed' });
    }
  }
  CELLS.push(row);
}

export const segments: readonly (readonly Point[])[] = SEGMENTS;

/**
 * Triangles of a crossed square, by token: top, right, bottom, left.
 * `◤ ◥ ◢ ◣` are half squares; `> < v ^` a square missing the triangle on
 * the left, the right, the top or the bottom, which notches the stroke.
 */
const TRIANGLES: Record<string, readonly [boolean, boolean, boolean, boolean]> = {
  '#': [true, true, true, true],
  '.': [false, false, false, false],
  '◤': [true, false, false, true],
  '◥': [true, true, false, false],
  '◢': [false, true, true, false],
  '◣': [false, false, true, true],
  '>': [true, true, true, false],
  '<': [true, false, true, true],
  v: [false, true, true, true],
  '^': [true, true, false, true],
};

/**
 * The ten digits. Each is seven rows of three squares; in the top and
 * bottom rows `(` and `)` are a corner rounded off, `#` a square one.
 */
const DIGITS: Record<string, readonly string[]> = {
  '0': ['( # )', '# . #', '# . #', '# . #', '# . #', '# . #', '( # )'],
  '1': ['. # .', '# # .', '. # .', '. # .', '. # .', '. # .', '# # #'],
  '2': ['( # )', '. . #', '. . #', '. ◢ ◤', '◢ ◤ .', '# . .', '# # #'],
  '3': ['( # )', '. . #', '. . #', '. # <', '. . #', '. . #', '( # )'],
  '4': ['# . #', '# . #', '# . #', '# # #', '. . #', '. . #', '. . #'],
  '5': ['# # #', '# . .', '# . .', '# # ◣', '. . #', '. . #', '( # )'],
  '6': ['( # )', '# . .', '# . .', '# # ◣', '# . #', '# . #', '( # )'],
  '7': ['# # #', '. . #', '. . #', '. ◢ ◤', '. # .', '. # .', '. # .'],
  '8': ['( # )', '# . #', '# . #', '> # <', '# . #', '# . #', '( # )'],
  '9': ['( # )', '# . #', '# . #', '◥ # #', '. . #', '. . #', '( # )'],
};

/** Digits the photographs show (0, 5, 6, 8, 9); the rest are drawn to match them. */
export const SEEN = ['0', '5', '6', '8', '9'] as const;
export const RECONSTRUCTED = Object.keys(DIGITS).filter((digit) => !(SEEN as readonly string[]).includes(digit));

function read(rows: readonly string[]): boolean[] {
  const lit = SEGMENTS.map(() => false);
  rows.forEach((row, r) => {
    row.split(' ').forEach((token, c) => {
      const cell = CELLS[r]![c]!;
      if (cell.kind === 'corner') {
        if (token === '.') return;
        lit[cell.first + 1] = true;
        if (token === '#') lit[cell.first] = true;
      } else if (cell.kind === 'plain') {
        lit[cell.first] = token === '#';
      } else {
        const triangles = TRIANGLES[token];
        if (!triangles) throw new Error(`unknown token ${token}`);
        triangles.forEach((on, i) => (lit[cell.first + i] = on));
      }
    });
  });
  return lit;
}

const TABLE = new Map(Object.entries(DIGITS).map(([digit, rows]) => [digit, read(rows)]));

/** The segments of a digit; a blank for anything else. */
export function digit(char: string): readonly boolean[] {
  return TABLE.get(char) ?? SEGMENTS.map(() => false);
}
