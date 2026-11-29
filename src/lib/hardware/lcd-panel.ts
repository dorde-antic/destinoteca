import { h, num, type VNode } from './svg';
import type { ProportionalFont } from './fonts/proportional';

/**
 * Liquid-crystal modules whose characters are written in columns of
 * segments, as against lcd-modules.ts, where one glass holds one character.
 *
 * A module is a strip of glass with a band that writes, a margin above and
 * below it in a slightly different shade, and a row of columns across the
 * band. Each column is a stack of segments, one per row, that touch one
 * another: lit together they read as one bar, while the columns stay apart.
 * So a vertical stroke is a continuous bar and a horizontal one a row of
 * separate dots, which is how these characters look in every photograph.
 * A run of lit segments does not always end square: it can end cut on the
 * diagonal of a segment, so that strokes that lean are made of pieces a
 * column wide: the sloping shoulders of the A, the foot of the V, the middle of the N
 * and the Z show it, in a close shot in a film of the Fundación de los
 * Ferrocarriles Españoles and in the stills of the small display.
 *
 * Reconciled over all the pictures, the cuts fall in every row and both
 * ways within one row (the A needs one in each direction in neighbouring
 * columns), and a character starts at any column, so one column must be
 * able to show either. Most cuts run over two segments, a column across in
 * two rows: that is what makes the inner strokes of the V and the A, and the
 * middle of the N, look slanted although each piece stays in its column.
 * The column drawn here can be cut along a diagonal over one segment or over
 * two, either way; the pieces of a segment touch, as the segments do, and
 * lit together read as one. Which cuts a real column has cannot all be
 * counted in a picture: this is a reconstruction.
 *
 * The columns of two modules side by side keep one pitch, and every column
 * can write; but in every picture the controller leaves the first column of
 * each module blank, so that two modules never write against each other.
 * Text runs from module to module, a character never straddling two; the
 * controller fills the modules as described at `layoutModules`, over the
 * columns after that first one.
 *
 * Nothing here lights. The crystal is dark where it is switched and every
 * other part is its own flat colour.
 */

export interface ModuleSpec {
  /** Columns of the module, every one of which can write. */
  columns: number;
  /** Columns the controller leaves blank at the head of every module: one in every picture. */
  lead: number;
  rows: number;
  /** Horizontal distance between two columns, in the drawing's units. */
  colPitch: number;
  /** Height of one segment: the segments of a column touch. */
  rowPitch: number;
  /** Width of a segment, as a share of the column pitch. */
  segment: number;
  /** Glass above and below the band that writes. */
  marginTop: number;
  marginBottom: number;
}

export interface ModuleLook {
  /** The glass of the module, outside the band. */
  margin: string;
  /** The band that writes. */
  band: string;
  /** Switched crystal. */
  ink: string;
}

export interface Box {
  x: number;
  y: number;
  width: number;
  height: number;
}

export const moduleWidth = (spec: ModuleSpec): number => spec.columns * spec.colPitch;
/** The columns the controller writes in, after the ones it leaves blank. */
export const writable = (spec: ModuleSpec): number => spec.columns - spec.lead;
export const bandHeight = (spec: ModuleSpec): number => spec.rows * spec.rowPitch;
export const moduleHeight = (spec: ModuleSpec): number => spec.marginTop + bandHeight(spec) + spec.marginBottom;

/** The module's glass with its top-left corner at `at`, and the band inside it. */
export function moduleBoxes(spec: ModuleSpec, at: { x: number; y: number }): { glass: Box; band: Box } {
  const glass = { x: at.x, y: at.y, width: moduleWidth(spec), height: moduleHeight(spec) };
  return { glass, band: { x: at.x, y: at.y + spec.marginTop, width: glass.width, height: bandHeight(spec) } };
}

// --- Faces ---------------------------------------------------------------------

/**
 * A face for these modules: every glyph has its ordinary form, and some have
 * a wider one, which the controller uses to fill a module that a word runs
 * out of (see `layoutModules`).
 */
export interface SegmentFont extends ProportionalFont {
  /** The wider form, when the glyph has one. */
  wide(char: string): number[] | undefined;
  /**
   * The glyph's rows, one character per segment: `#` lit whole, `.` not lit;
   * for a segment split by its own diagonal, the half that is lit: `J` ◢,
   * `L` ◣, `7` ◥, `F` ◤; and for a diagonal that runs over two segments, the
   * part of each that is lit: `d` `j` (rising, on the right), `f` `p`
   * (rising, on the left), `y` `q` (falling, on the right), `b` `l`
   * (falling, on the left), upper segment first; and for a segment with a
   * corner cut off, which corner: `r` top left, `s` top right, `t` bottom
   * left, `u` bottom right. Without it every lit segment is lit whole.
   */
  shape?(char: string, wide: boolean): string[] | undefined;
}

/** Where one character goes: its module, the column it starts at inside it, and which of its forms. */
export interface Placed {
  char: string;
  module: number;
  at: number;
  wide: boolean;
}

export const columnsOf = (font: SegmentFont, placed: Pick<Placed, 'char' | 'wide'>): number[] | undefined =>
  (placed.wide ? font.wide(placed.char) : undefined) ?? font.glyph(placed.char);

const widthOf = (font: SegmentFont, char: string): number => font.glyph(char)?.length ?? 0;

/**
 * A text laid out over a run of modules, as the photographs show the
 * controller doing it.
 *
 * Characters follow one another one blank column apart, each in its
 * ordinary form. A word that does not fit in what is left of a module, but
 * would fit in a whole one, starts the next module («VIAJE | INAGUR…»). A
 * word too long for that is broken at the last character that fits, and the
 * module it breaks out of is then filled to its last column by giving its
 * characters their wider forms, from the left, one after another, as far as
 * they go: «REGION|A», «BADAJ|OZ», «DESTIN|O SEVI|LLA SJ». The last module a
 * text reaches, and one a word leaves before writing anything in it
 * («VIAJE | INAGUR|AL»), keep the ordinary forms.
 * No character is ever drawn across two modules; what does not fit in the
 * last one is not written.
 */
export function layoutModules(text: string, font: SegmentFont, columns: number, modules: number): Placed[] {
  const out: Placed[] = [];
  const broken = new Set<number>();
  let module = 0;
  let at = 0;
  const tokens = font.fold(text).match(/\S+|\s+/g) ?? [];
  for (const token of tokens) {
    if (module >= modules) break;
    if (/^\s+$/.test(token)) {
      // A blank at the head of a module is dropped.
      if (at > 0) at += token.length * (font.space + font.spacing);
      if (at >= columns) {
        module++;
        at = 0;
      }
      continue;
    }
    const chars = Array.from(token).filter((char) => font.glyph(char));
    if (chars.length === 0) continue;
    let begun = false;
    for (const char of chars) {
      const w = widthOf(font, char);
      const gap = at > 0 ? font.spacing : 0;
      if (at + gap + w > columns) {
        // A module is broken out of only if the word began in it.
        if (begun) broken.add(module);
        module++;
        at = 0;
        if (module >= modules) break;
      }
      const start = at + (at > 0 ? font.spacing : 0);
      out.push({ char, module, at: start, wide: false });
      at = start + w;
      begun = true;
    }
  }
  for (const m of broken) justify(out.filter((p) => p.module === m), font, columns);
  return out;
}

/** Gives the characters of one module their wider forms from the left until the module is full. */
function justify(placed: Placed[], font: SegmentFont, columns: number): void {
  if (placed.length === 0) return;
  const last = placed[placed.length - 1]!;
  let spare = columns - (last.at + widthOf(font, last.char));
  for (const p of placed) {
    if (spare <= 0) break;
    const wide = font.wide(p.char);
    if (!wide) continue;
    const extra = wide.length - widthOf(font, p.char);
    if (extra <= 0 || extra > spare) continue;
    p.wide = true;
    spare -= extra;
    for (const q of placed) if (q.at > p.at) q.at += extra;
  }
}

/**
 * What part of a segment is lit, by the character that stands for it in a
 * glyph: its outline down the left side and down the right, as points
 * across and down the segment, from 0 to 1.
 */
type Outline = { left: readonly (readonly [number, number])[]; right: readonly (readonly [number, number])[] };
const edges = (left: [number, number][], right: [number, number][]): Outline => ({ left, right });
const CELLS: Record<string, Outline> = {
  '#': edges([[0, 0], [0, 1]], [[1, 0], [1, 1]]),
  // Half of a segment, on one side of its own diagonal.
  J: edges([[1, 0], [0, 1]], [[1, 0], [1, 1]]), // ◢
  L: edges([[0, 0], [0, 1]], [[0, 0], [1, 1]]), // ◣
  7: edges([[0, 0], [1, 1]], [[1, 0], [1, 1]]), // ◥
  F: edges([[0, 0], [0, 1]], [[1, 0], [0, 1]]), // ◤
  // Part of a diagonal that runs over two segments, rising to the right (/):
  // the upper segment and the lower, lit on its right or on its left.
  d: edges([[1, 0], [0.5, 1]], [[1, 0], [1, 1]]),
  j: edges([[0.5, 0], [0, 1]], [[1, 0], [1, 1]]),
  f: edges([[0, 0], [0, 1]], [[1, 0], [0.5, 1]]),
  p: edges([[0, 0], [0, 1]], [[0.5, 0], [0, 1]]),
  // And falling to the right (\\): upper and lower, lit on the right or on the left.
  y: edges([[0, 0], [0.5, 1]], [[1, 0], [1, 1]]),
  q: edges([[0.5, 0], [1, 1]], [[1, 0], [1, 1]]),
  b: edges([[0, 0], [0, 1]], [[0, 0], [0.5, 1]]),
  l: edges([[0, 0], [0, 1]], [[0.5, 0], [1, 1]]),
  // A segment with one corner cut off, half its width by half its height.
  r: edges([[0.5, 0], [0, 0.5], [0, 1]], [[1, 0], [1, 1]]), // top left
  s: edges([[0, 0], [0, 1]], [[0.5, 0], [1, 0.5], [1, 1]]), // top right
  t: edges([[0, 0], [0, 0.5], [0.5, 1]], [[1, 0], [1, 1]]), // bottom left
  u: edges([[0, 0], [0, 1]], [[1, 0], [1, 0.5], [0.5, 1]]), // bottom right
};

/** The rows of a placed character: from its shapes, or whole segments where it lights. */
function rowsOf(font: SegmentFont, p: Placed): string[] | undefined {
  const shaped = font.shape?.(p.char, p.wide);
  if (shaped) return shaped;
  const columns = columnsOf(font, p);
  if (!columns) return undefined;
  return Array.from({ length: font.rows }, (_, r) => columns.map((bits) => (bits & (1 << r) ? '#' : '.')).join(''));
}

/**
 * The switched segments of what one module writes, as one path: each run of
 * lit segments in a column is one piece, its ends cut square or on the
 * diagonal of a segment split in two.
 */
export function moduleInk(placed: readonly Placed[], font: SegmentFont, spec: ModuleSpec, band: Box): string {
  const width = spec.segment * spec.colPitch;
  const inset = (spec.colPitch - width) / 2;
  // The segments of a column touch; only the ends of a run are pulled in a hair.
  const trim = spec.rowPitch * 0.04;
  let d = '';
  for (const p of placed) {
    const rows = rowsOf(font, p);
    if (!rows) continue;
    const columns = rows[0]?.length ?? 0;
    for (let c = 0; c < columns; c++) {
      const x = band.x + (spec.lead + p.at + c) * spec.colPitch + inset;
      const cell = (r: number) => CELLS[rows[r]?.[c] ?? '.'];
      let r = 0;
      while (r < rows.length) {
        if (!cell(r)) {
          r++;
          continue;
        }
        let end = r;
        while (end + 1 < rows.length && cell(end + 1)) end++;
        // Down the right edge, then up the left one.
        const right: string[] = [];
        const left: string[] = [];
        for (let i = r; i <= end; i++) {
          const shape = cell(i)!;
          const top = band.y + i * spec.rowPitch + (i === r ? trim : 0);
          const bottom = band.y + (i + 1) * spec.rowPitch - (i === end ? trim : 0);
          const at = ([u, v]: readonly [number, number]) => `${num(x + u * width)} ${num(top + v * (bottom - top))}`;
          right.push(...shape.right.map(at));
          left.unshift(...shape.left.map(at).reverse());
        }
        d += `M${[...right, ...left].join('L')}z`;
        r = end + 1;
      }
    }
  }
  return d;
}

/** One module: its glass, its band, and what it writes, which `ref` can rewrite later. */
export function moduleNodes(
  spec: ModuleSpec,
  look: ModuleLook,
  at: { x: number; y: number },
  placed: readonly Placed[],
  font: SegmentFont,
  ref?: (element: SVGElement) => void,
): VNode[] {
  const { glass, band } = moduleBoxes(spec, at);
  return [
    h('rect', { ...glass, fill: look.margin }),
    h('rect', { ...band, fill: look.band }),
    h('path', { d: moduleInk(placed, font, spec, band), fill: look.ink }, [], ref),
  ];
}
