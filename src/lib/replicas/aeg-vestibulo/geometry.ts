import type { ModuleSpec } from '../../hardware';

/*
 * One board, in C, a twentieth of the width of one of its modules, scaled
 * for drawing.
 *
 * Measured in the stills of RTVE's «Viajeros al tren» (1999), above all a
 * close shot of a departures board at Madrid-Puerta de Atocha, stacked
 * frame on frame; the boards of Ciudad Real and Sevilla-Santa Justa in the
 * same programme are laid out alike:
 *
 * - A printed white face: the title and its English on top, the column
 *   headings with their English under them, and five rows of liquid-crystal
 *   modules.
 * - Each row is eleven modules in five groups: the train in two, the
 *   destination (or origin) in three, the time in one, the platform in one
 *   and the remarks in four. The groups stand a little apart, 2.1 C from
 *   one module's edge to the next, with the face between; the modules of a
 *   group meet at a dark line about 0.45 C wide, the modules' own edges.
 *   The time and the platform are the exception: in all five rows of the
 *   close shot they meet at such a line, with no face between.
 * - A module has 19 columns (19.4 pitches between two joints, with the
 *   joint's own strip), and «Albac», «Córdo» and «Cuenc» fill them
 *   exactly. Its characters, with lower case, are about 5.4 column pitches
 *   tall, close to the tall modules of AEG's platform display.
 * - The module's band is as tall as the characters; the glass above and
 *   below it is 2.2 and 2.1 C, and 1.35 C of the face shows between two
 *   rows (the rows 11.25 C apart). Lit from above, the face casts a dark
 *   line on the top of each module; it is light, not a part, and is not
 *   drawn.
 *
 * No unit has been measured: there are no sizes here, only proportions.
 */

export const C = 2;

/** 19 columns in the width 20 C, capitals 5.4 columns tall, with 2.15 C of glass above and below them. */
const PITCH = (20 * C) / 19;
const CAP = 5.4 * PITCH;
export const MODULE: ModuleSpec = { columns: 19, colPitch: PITCH, capHeight: CAP, segment: 0.87, marginTop: 2.15 * C, marginBottom: 2.15 * C };
export const MODULE_WIDTH = MODULE.columns * MODULE.colPitch;
export const MODULE_HEIGHT = MODULE.marginTop + MODULE.capHeight + MODULE.marginBottom;

/** The columns of a row, left to right, in modules. */
export const GROUPS = { train: 2, place: 3, time: 1, platform: 1, remarks: 4 } as const;
export type Column = keyof typeof GROUPS;
export const COLUMNS = Object.keys(GROUPS) as Column[];
export const MODULES = Object.values(GROUPS).reduce((a, b) => a + b, 0);
export const ROWS = 5;

/** Between two groups, and the dark line between two modules of a group. */
export const GROUP_GAP = 1.65 * C;
export const SEAM = 0.45 * C;
export const ROW_GAP = 1.35 * C;
/**
 * The grey strip round the whole of the modules. In the Atocha photograph it
 * is about as wide as the strip between two rows at the left and at the
 * bottom; it is drawn narrower, as the English headings stand close above
 * the modules.
 */
export const BORDER = 0.6 * C;
/**
 * The modules of a group meet at a thin dark line, which keeps nothing
 * apart: two characters on either side of it keep one blank column between
 * them, as they would inside a module.
 */
export const LAYOUT = { joinGap: 1 } as const;
/** The groups that butt on the next one, as a group's own modules do, with no face between. */
const BUTTED: ReadonlySet<Column> = new Set(['time']);

/** The face past the modules at the sides and at the bottom, and the printed header above them. */
export const MARGIN = 2.8 * C;
export const BOTTOM = 2.2 * C;
export const HEADER = 24.2 * C;

/** The left edge of each group. */
export const GROUP_X: Record<Column, number> = (() => {
  const out = {} as Record<Column, number>;
  let x = MARGIN;
  for (const column of COLUMNS) {
    out[column] = x;
    x += GROUPS[column] * MODULE_WIDTH + (BUTTED.has(column) ? 0 : GROUP_GAP);
  }
  return out;
})();

export const WIDTH = MARGIN * 2 + MODULES * MODULE_WIDTH + COLUMNS.slice(0, -1).filter((column) => !BUTTED.has(column)).length * GROUP_GAP;
export const rowTop = (row: number): number => HEADER + row * (MODULE_HEIGHT + ROW_GAP);
export const HEIGHT = rowTop(ROWS - 1) + MODULE_HEIGHT + BOTTOM;

/**
 * The printed header: baselines and sizes, in C, read in the close shot of
 * Atocha. The title is sized by its length in that shot, measured against
 * the distance from «Tren» to «Destino»: «Salidas» takes 0.96 of it and
 * «DEPARTURES» 0.93, whose capitals then stand as tall as the headings', as
 * the shot shows them.
 */
export const TITLE = { baseline: 10.6 * C, cap: 8.0 * C, x: 3.9 * C };
export const TITLE_EN = { cap: 4.0 * C, x: 53 * C };
export const HEADING = { baseline: 18.9 * C, cap: 3.9 * C };
export const HEADING_EN = { baseline: 23 * C, cap: 1.7 * C };
