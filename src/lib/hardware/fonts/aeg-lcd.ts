import { fromRows } from './proportional';
import type { SegmentFont } from '../lcd-panel';

/**
 * The faces of AEG's liquid-crystal modules on the AVE, and of the concourse
 * boards drawn like them.
 *
 * The characters are written in columns of segments that touch one another
 * (see lcd-panel.ts): a vertical stroke is a bar, a horizontal one a row of
 * dots. Each character below was read cell by cell, on a grid fitted to its
 * columns and rows, in the sharpest pictures there are:
 *
 * - Short modules: «VIA AVE» in a close pan in the film «AVE, a todo tren»
 *   of the Fundación de los Ferrocarriles Españoles, its frames registered
 *   to a quarter of a pixel and stacked; «AVE» and «PROCEDE…» in a close
 *   shot of the same film, seventeen frames stacked.
 * - Tall modules: «DESTIN | O MAL | AGA» in that pan; «13:55» in that shot.
 * - The small display: «10:40», «REGIONA», «BADAJOZ», «PLLANO-BADAJ», RTVE,
 *   «Viajeros al tren», 1999, thirty frames stacked.
 * - Concourse boards: the Atocha board in the same programme, twenty-four
 *   frames stacked; «AVE» and «LANZ» in a close shot in the film «Bienvenidos
 *   al AVE».
 *
 * What they show:
 *
 * - Short modules and the small display write capitals five segments tall;
 *   tall modules and concourse boards, seven, with lower case: x-height of
 *   five, ascenders the full seven, the l with a foot, accents above the
 *   x-height, no descenders seen.
 * - Most capitals and figures are three columns wide; A, M and V four, and
 *   so are wide forms; I and the colon one; the 1 and the hyphen two.
 * - Strokes that lean are wedge-shaped segments, mostly cut over two rows:
 *   the A has a narrow square top over its inner columns, which taper into
 *   its outer bars so that its shoulders slope; the V's inner pieces lean in
 *   to its foot; the M's lean down from its top corners to meet in its
 *   middle; the N's middle and the Z's stroke are pieces cut at both ends;
 *   the 1 has a slanted flag.
 * - Some single blocks have a corner cut off, by a diagonal from a corner
 *   to the middle of the opposite side: the end of the E's middle arm (a
 *   column short in the wide form), the last block of the L's foot, the
 *   middle of the bottom of the a, which is otherwise a box like the o, and
 *   the four corners of the O, the 0 and the o, which are rounded. The same
 *   cut makes the A's narrow top and the V's foot. The C's corners are
 *   square.
 * - The 2's middle and the 4's arm lean, and so does the z's.
 * - Many characters have a wider form, a column wider: a module that a word
 *   is broken out of is filled to its last column with them, from the left.
 *   «BADAJ» has B, D and J four columns wide in one module of a still and
 *   three in the next, where the word fits.
 * - The small display's A has its crossbar a row lower than the short
 *   modules' A: its modules have a face of their own, otherwise the same.
 *
 * SEEN lists the characters that can be made out in a picture, in any face,
 * and RECONSTRUCTED the ones drawn to match; the wide forms of letters not
 * seen widened are drawn the same way, a column wider.
 */

/** Characters legible in at least one picture. */
export const AEG_SEEN = [
  'A', 'B', 'C', 'D', 'E', 'F', 'G', 'I', 'J', 'L', 'M', 'N', 'O', 'P', 'R', 'S', 'T', 'U', 'V', 'Z',
  'a', 'b', 'c', 'd', 'e', 'i', 'j', 'l', 'n', 'o', 'r', 't', 'u', 'v', 'z', 'ó',
  '0', '1', '2', '3', '4', '5', '8', ':', '-', '.', ' ',
] as const;

/** Drawn to match the ones above, never read from a picture. */
export const AEG_RECONSTRUCTED = [
  'H', 'K', 'Q', 'W', 'X', 'Y', 'Ñ',
  'f', 'g', 'h', 'k', 'm', 'p', 'q', 's', 'w', 'x', 'y', 'ñ', 'á', 'é', 'ú', 'ü',
  '6', '7', '9', ',', '/', "'", '(', ')', '+',
] as const;

// --- Five segments tall: the short modules and the small display --------------

/**
 * `ordinary|wide`, rows top to bottom, one character per segment, in the
 * codes of lcd-panel.ts: `#` lit whole, `.` not lit, the other letters lit
 * in part (half a segment, part of a diagonal over two, or a segment with a
 * corner cut off).
 */
const FIVE: Record<string, string> = {
  // The A's roof: two strokes leaning out from a flat top, each ending in the
  // same diagonal as the top of the leg below it, with a gap between.
  A: '.jl. JF7L #..# #### #..#',
  B: '##. #.# ##. #.# ##.|###. #..# ###. #..# ###.',
  C: '### #.. #.. #.. ###|#### #... #... #... ####',
  D: '##. #.# #.# #.# ##.|###. #..# #..# #..# ###.',
  E: '### #.. ### #.. ###|#### #... ###. #... ####',
  F: '### #.. ### #.. #..|#### #... ###. #... #...',
  G: '### #.. #.# #.# ###|#### #... #.## #..# ####',
  H: '#.# #.# ### #.# #.#|#..# #..# #### #..# #..#',
  I: '# # # # #',
  J: '..# ..# ..# #.# ###|...# ...# ...# #..# ####',
  K: '#.# #.f ##. #.l #.#|#..# #.f. ##.. #.l. #..#',
  L: '#.. #.. #.. #.. ##f|#... #... #... #... ###f',
  M: '#bd# #lj# #yf# #qp# #..#',
  N: '#.# #l# ### #y# #.#|#..# #l.# #yl# #.y# #..#',
  Ñ: '### ... ### #.# #.#|#### .... ##.# #.## #..#',
  O: '### #.# #.# #.# ###|#### #..# #..# #..# ####',
  P: '### #.# ### #.. #..|#### #..# #### #... #...',
  Q: '### #.# #.# ### ..#|#### #..# #..# #### ...#',
  // «PROCEDENTE», filling its module: the R keeps three columns and leaves
  // the fourth blank, where the other letters widen.
  R: '### #.# ##F #7# #.#|###. #.#. ##F. #7#. #.#.',
  S: '### #.. ### ..# ###|#### #... #### ...# ####',
  T: '### .#. .#. .#. .#.|##### ..#.. ..#.. ..#.. ..#..',
  U: '#.# #.# #.# #.# ###|#..# #..# #..# #..# ####',
  V: '#..# #..# ybdf qljp .yf.',
  W: '#..# #db# #jl# #fy# #pq#',
  X: '#.# y.f .#. j.l #.#|#...# .y.f. ..#.. .j.l. #...#',
  Y: '#.# y.f .#. .#. .#.|#...# .y.f. ..#.. ..#.. ..#..',
  Z: '### .jf j#. #f. ###|#### ..jf .jf. jf.. ####',
  0: '### #.# #.# #.# ###',
  1: 'J# .# .# .# .#',
  2: 'j#l ..# .jf jf. ###',
  3: '### ..# .## ..# ###',
  4: '.## jf# #.# ### ..#',
  5: '### #.. ##l ..# ##f',
  6: '### #.. ### #.# ###',
  7: '### ..# ..# ..# ..#',
  8: '### #.# ### #.# ###',
  9: '### #.# ### ..# ###',
  ':': '. # . # .',
  '.': '. . . . #',
  ',': '. . . . #',
  '-': '.. .. ## .. ..|... ... ### ... ...',
  '/': '..# .jf .#. jf. #..',
  "'": '# # . . .',
  '(': '.# #. #. #. .#',
  ')': '#. .# .# .# #.',
  '+': '... .#. ### .#. ...',
};

// --- Seven segments tall: the tall modules and the concourse boards -----------

const SEVEN: Record<string, string> = {
  // The A's roof, as in the close-ups: the strokes and the tops of the legs
  // cut by parallel diagonals over two segments.
  A: '.jl. dfyb jpql #..# #### #..# #..#',
  B: '### #.# #.# ### #.# #.# ###|###s #..# #..# #### #..# #..# ###u',
  C: '### #.. #.. #.. #.. #.. ###|#### #... #... #... #... #... ####',
  D: '##. #.# #.# #.# #.# #.# ##.|###. #..# #..# #..# #..# #..# ###.',
  E: '### #.. #.. ##f #.. #.. ###|#### #... #... ###. #... #... ####',
  F: '### #.. #.. ### #.. #.. #..|#### #... #... ###. #... #... #...',
  G: '### #.# #.. #j# ### #.# ###|#### #..# #... #.j# #.## #..# ####',
  H: '#.# #.# #.# ### #.# #.# #.#|#..# #..# #..# #### #..# #..# #..#',
  I: '# # # # # # #',
  J: '..# ..# ..# ..# ..# #.# ###|...# ...# ...# ...# ...# #..# ####',
  K: '#.# #.# #.f ##. #.l #.# #.#|#..# #..# #.f. ##.. #.l. #..# #..#',
  L: '#.. #.. #.. #.. #.. #.. ##f|#... #... #... #... #... #... ###f',
  M: '#bd# #lj# #### #yf# #qp# #..# #..#',
  N: '#.# #b# #l# ### #y# #q# #.#|#..# #l.# ##.# #yl# #.## #.y# #..#',
  Ñ: '### ... #.# ### ### #.# #.#|#### .... #..# ##.# #.## #..# #..#',
  O: 'r#s #.# #.# #.# #.# #.# t#u|r##s #..# #..# #..# #..# #..# t##u',
  P: '### #.# #.# ### #.. #.. #..|#### #..# #..# #### #... #... #...',
  Q: '### #.# #.# #.# #.# ### ..#|#### #..# #..# #..# #..# #### ...#',
  R: '### #.# #.# ##F #7# #.# #.#|#### #..# #..# ###F #..# #..# #..#',
  S: '### #.. #.. ### ..# ..# ###|#### #... #... #### ...# ...# ####',
  T: '### .#. .#. .#. .#. .#. .#.|##### ..#.. ..#.. ..#.. ..#.. ..#.. ..#..',
  U: '#.# #.# #.# #.# #.# #.# ###|#..# #..# #..# #..# #..# #..# ####',
  V: '#..# #..# #..# #..# ybdf qljp .yf.',
  W: '#..# #..# #db# #jl# #### #fy# #pq#',
  X: '#.# #.# y.f .#. j.l #.# #.#|#...# #...# .y.f. ..#.. .j.l. #...# #...#',
  Y: '#.# #.# y.f .#. .#. .#. .#.|#...# #...# .y.f. ..#.. ..#.. ..#.. ..#..',
  Z: '### .d# .jf d#p jf. #p. ###|#### ...# ..jf .jf. jf.. #... ####',
  a: '... ... r#s #.# #.# #.# tfu',
  á: '.j. .f. r#s #.# #.# #.# tfu',
  b: '#.. #.. ##s #.# #.# #.# ##u|#... #... ###s #..# #..# #..# ###u',
  c: '... ... r## #.. #.. #.. t##',
  d: '..# ..# r## #.# #.# #.# t##',
  e: '... ... r#s #.# ### #.. t##',
  é: '.j. .f. r#s #.# ### #.. t##',
  f: '.## #.. ### #.. #.. #.. #..',
  g: '... ... ### #.# ### ..# ###',
  h: '#.. #.. ### #.# #.# #.# #.#',
  i: '# . # # # # #',
  j: '.# .. .# .# .# .# ##',
  k: '#.. #.. #.# #.f ##. #.l #.#',
  l: '#. #. #. #. #. #. ##',
  m: '..... ..... ####. #.#.# #.#.# #.#.# #.#.#',
  n: '... ... r#s #.# #.# #.# #.#',
  ñ: '### ... ##. #.# #.# #.# #.#',
  o: '... ... r#s #.# #.# #.# t#u',
  ó: '.j. .f. r#s #.# #.# #.# t#u',
  p: '... ... ### #.# ### #.. #..',
  q: '... ... ### #.# ### ..# ..#',
  r: '.. .. r# #. #. #. #.',
  s: '... ... ### #.. ### ..# ###',
  t: '.#. .#. ### .#. .#. .#. .##',
  u: '... ... #.# #.# #.# #.# t#u',
  ú: '.j. .f. #.# #.# #.# #.# t#u',
  ü: '#.# ... #.# #.# #.# #.# ###',
  v: '.... .... #..# ybdf qljp .##. .yf.',
  w: '..... ..... #...# #...# #.#.# #.#.# .#.#.',
  x: '... ... #.# y.f .#. j.l #.#',
  y: '... ... #.# #.# ### ..# ###',
  z: '... ... ### ..f .jf j.. ###',
  0: 'r#s #.# #.# #.# #.# #.# t#u',
  1: '.j# .p# ..# ..# ..# ..# ..#',
  2: '### #.# ..# .jf jf. #.. ###',
  3: '### ..# ..# .## ..# ..# ###',
  4: '.## jf# #.# #.# ### ..# ..#',
  5: '### #.. #.. ##l ..# ..# ##f',
  6: '### #.. #.. ### #.# #.# ###',
  7: '### ..# ..# ..# ..# ..# ..#',
  8: '### #.# #.# ### #.# #.# ###',
  9: '### #.# #.# ### ..# ..# ###',
  ':': '. # # . # # .',
  '.': '. . . . . . #',
  ',': '. . . . . . #',
  '-': '.. .. .. ## .. .. ..|... ... ... ### ... ... ...',
  '/': '..# ..# .jf .#. jf. #.. #..',
  "'": '# # . . . . .',
  '(': '.# #. #. #. #. #. .#',
  ')': '#. .# .# .# .# .# #.',
  '+': '... ... .#. ### .#. ... ...',
};

/** Where the small display's modules write differently from the short ones. */
const SMALL: Record<string, string> = {
  ...FIVE,
  // Read cell by cell in the stacked stills of Ciudad Real: square blocks
  // and full bars, no rounding; the 1's flag a small leaning piece.
  B: '### #.# ### #.# ###|#### #..# #### #..# ####',
  D: '### #.# #.# #.# ###|#### #..# #..# #..# ####',
  P: '### #.# ### #.. #..|#### #..# #### #... #...',
  J: '..# ..# ..# ..# ###|...# ...# ...# ...# ####',
  L: '#.. #.. #.. #.. ###|#... #... #... #... ####',
  O: '### #.# #.# #.# ###|#### #..# #..# #..# ####',
  0: '### #.# #.# #.# ###',
  R: '### #.# ##F #7# #.#|#### #..# ###F #..# #..#',
  1: 'j# p# .# .# .#',
};

/** Where the tall modules of the platform display write differently from the concourse boards. */
const TALL: Record<string, string> = {
  ...SEVEN,
  // Read in the close pan of «AVE, a todo tren»: square O, plain foot to the
  // L, and the G's spur a single cut block.
  O: '### #.# #.# #.# #.# #.# ###|#### #..# #..# #..# #..# #..# ####',
  0: '### #.# #.# #.# #.# #.# ###',
  L: '#.. #.. #.. #.. #.. #.. ###|#... #... #... #... #... #... ####',
  G: '### #.# #.. #j# #.# #.# ###|#### #..# #... #.j# #..# #..# ####',
  // The legs of the A start a row lower than on the concourse boards.
  A: '.jl. .fy. JpqL #..# #### #..# #..#',
};

interface Forms {
  ordinary: number[];
  wide?: number[];
  /** The rows as written above, with the slant of every segment. */
  shapes: { ordinary: string[]; wide?: string[] };
}

/** `#` a whole segment, `J`, `L`, `7` and `F` half of one: all of them lit. */
const lit = (rows: string[]): number[] => fromRows(rows.map((row) => row.replace(/[JL7Fdjfpyqblrstu]/g, '#')));

function build(table: Record<string, string>, rows: number): Map<string, Forms> {
  const out = new Map<string, Forms>();
  for (const [char, spec] of Object.entries(table)) {
    const [ordinary, wide] = spec.split('|').map((form) => form.split(' '));
    for (const form of [ordinary!, ...(wide ? [wide] : [])]) {
      if (form.length !== rows || form.some((row) => row.length !== form[0]!.length)) throw new Error(`AEG glyph ${char}: bad shape`);
    }
    out.set(char, { ordinary: lit(ordinary!), ...(wide ? { wide: lit(wide) } : {}), shapes: { ordinary: ordinary!, ...(wide ? { wide } : {}) } });
  }
  return out;
}

const FIVE_FORMS = build(FIVE, 5);
const SMALL_FORMS = build(SMALL, 5);
const SEVEN_FORMS = build(SEVEN, 7);
const TALL_FORMS = build(TALL, 7);

/** A character without its accents, keeping the eñe. */
const bare = (char: string): string => (char === 'ñ' || char === 'Ñ' ? char : char.normalize('NFD').replace(/[̀-ͯ]/g, ''));

/** Each character as the face has it: itself, or without its accent, or a blank. */
function folder(forms: Map<string, Forms>, upper: boolean): (text: string) => string {
  return (text) =>
    Array.from(upper ? text.toUpperCase() : text)
      .map((char) => {
        if (char === ' ' || forms.has(char)) return char;
        const plain = bare(char);
        return forms.has(plain) ? plain : ' ';
      })
      .join('');
}

/** The short modules of the platform display: capitals only. */
export const aegLcd5: SegmentFont = {
  id: 'aeg-lcd-5',
  rows: 5,
  spacing: 1,
  space: 1,
  glyph: (char) => FIVE_FORMS.get(char)?.ordinary,
  wide: (char) => FIVE_FORMS.get(char)?.wide,
  shape: (char, wide) => (wide ? FIVE_FORMS.get(char)?.shapes.wide : undefined) ?? FIVE_FORMS.get(char)?.shapes.ordinary,
  fold: folder(FIVE_FORMS, true),
};

/** The modules of the small platform display: capitals only. */
export const aegLcd5Small: SegmentFont = {
  id: 'aeg-lcd-5-small',
  rows: 5,
  spacing: 1,
  space: 1,
  glyph: (char) => SMALL_FORMS.get(char)?.ordinary,
  wide: (char) => SMALL_FORMS.get(char)?.wide,
  shape: (char, wide) => (wide ? SMALL_FORMS.get(char)?.shapes.wide : undefined) ?? SMALL_FORMS.get(char)?.shapes.ordinary,
  fold: folder(SMALL_FORMS, true),
};

/** The concourse boards: capitals and lower case. */
export const aegLcd7: SegmentFont = {
  id: 'aeg-lcd-7',
  rows: 7,
  spacing: 1,
  space: 3,
  glyph: (char) => SEVEN_FORMS.get(char)?.ordinary,
  wide: (char) => SEVEN_FORMS.get(char)?.wide,
  shape: (char, wide) => (wide ? SEVEN_FORMS.get(char)?.shapes.wide : undefined) ?? SEVEN_FORMS.get(char)?.shapes.ordinary,
  fold: folder(SEVEN_FORMS, false),
};

/** The tall modules of the platform display: capitals and lower case. */
export const aegLcd7Tall: SegmentFont = {
  id: 'aeg-lcd-7-tall',
  rows: 7,
  spacing: 1,
  space: 3,
  glyph: (char) => TALL_FORMS.get(char)?.ordinary,
  wide: (char) => TALL_FORMS.get(char)?.wide,
  shape: (char, wide) => (wide ? TALL_FORMS.get(char)?.shapes.wide : undefined) ?? TALL_FORMS.get(char)?.shapes.ordinary,
  fold: folder(TALL_FORMS, false),
};

/** Rows of a glyph as they are written above, for tests. */
export function aegRows(char: string, face: 5 | 7, wide = false): string[] | undefined {
  const spec = (face === 5 ? FIVE : SEVEN)[char];
  if (spec === undefined) return undefined;
  const [ordinary, other] = spec.split('|');
  const form = wide ? other : ordinary;
  return form?.split(' ');
}
