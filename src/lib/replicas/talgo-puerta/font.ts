import { geascript } from '../../hardware';

const { geascript38 } = geascript;

/**
 * The characters of the doors' lines and of the Talgo 350's coach number.
 *
 * Their glass is Geascript 38, segment for segment: the photographs of 2019
 * show the cuts between the segments as fine lines across the lit ones (the
 * rounded corners, the crosses of the middle rows, the slanted cuts of the
 * right-hand column and of the fourth row), and they fall where AEG's
 * brochure draws them. So the letters are the brochure's, with these
 * differences, every one read from a photograph:
 *
 * - «I» is the middle column alone, with no bars at the top and foot
 *   (MADRID, VALENCIA, SALIDA, SERIE, GIJON, PALENCIA).
 * - «:» is the middle square of the second row and the middle of the fourth
 *   (SALIDA:, TREN:, 21:45); «-» is the third row across (MADRID-ATOCHA);
 *   «.» the middle of the foot (P.A.G); «/» a stroke leaning across the
 *   middle rows (15/10/15), read from a blurred photograph and drawn as the
 *   diagonal of the brochure's «7», which it looks like. The brochure prints none of them.
 *
 * `SEEN` lists what the photographs show; every other character is the
 * brochure's as printed (`BROCHURE`). Nothing is reconstructed: what neither
 * prints is left blank. The glass has no accent row, so accented letters are
 * written without their accent and «Ñ» as «N», as a guess at what the
 * controller did: no photograph shows one.
 */

/** The segments of the Geascript 38 layout by where they are, for the glyphs read from photographs. */
const ROW2_MIDDLE = [5, 8, 9, 11];
const ROW3 = [12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23];
const ROW4_MIDDLE = [24, 27, 30];
const FOOT_MIDDLE = 34;
const MIDDLE_COLUMN = [2, ...ROW2_MIDDLE, 13, 17, 18, 22, ...ROW4_MIDDLE, FOOT_MIDDLE];

const from = (segments: readonly number[]): boolean[] => geascript38.layout.segments.map((_, i) => segments.includes(i));

const READ: Record<string, boolean[]> = {
  I: from(MIDDLE_COLUMN),
  ':': from([...ROW2_MIDDLE, ...ROW4_MIDDLE]),
  '-': from(ROW3),
  '.': from([FOOT_MIDDLE]),
  // The diagonal of the brochure's «7», from the top right to the bottom left.
  '/': from([4, 6, 9, 11, 13, 16, 17, 21, 25, 28, 31, 33]),
};

/** Characters a photograph of the doors shows. */
export const SEEN = [...'ACDEFGHIJLMNOPRSTUV', ...'0123456789', ':', '-', '.', '/'] as const;
/** Characters only the brochure prints. */
export const BROCHURE = geascript38.documented.filter((char) => !(SEEN as readonly string[]).includes(char) && !(char in READ));

export const layout = geascript38.layout;

/** The segments a character switches; undefined for one the glass cannot write, which is left blank. */
export function glyph(char: string): readonly boolean[] | undefined {
  return READ[char] ?? geascript38.glyph(char);
}

/** Text as the doors write it: capitals, no accents. */
export function fold(text: string): string {
  return text
    .toUpperCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '');
}

/** A line of `cells` characters, padded with blanks and cut where it ends. */
export function cellsOf(text: string, cells: number): string[] {
  const chars = Array.from(fold(text)).slice(0, cells);
  while (chars.length < cells) chars.push(' ');
  return chars;
}
