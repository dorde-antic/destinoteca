import { h, num, toDocument, toDom, type VNode } from '../../hardware';
import type { Point } from '../../hardware/geascript';
import { cellsOf, glyph, layout as g38 } from './font';

/**
 * What the door displays of Talgo's coaches have in common: a dark glass in
 * a rounded rubber frame, lines of character cells and the coach number in
 * liquid crystal, and legends printed on the glass.
 *
 * Every measure is in units of the pitch of the line's cells, taken from
 * photographs: proportions, not sizes.
 *
 * The liquid crystal is drawn as it photographs: every segment the colour
 * of the cell, the ones switched on in a light colour, and the cuts between
 * segments as fine lines, which show on the lit ones. The colours changed
 * from one photograph to another, on trains of the same series; each
 * display offers those it was photographed in.
 */

export interface Palette {
  /** The glass round the cells. */
  glass: string;
  /** A segment that is off, and the cuts round it. */
  unlit: string;
  unlitLine: string;
  /** A segment that is on, and the cuts round it. */
  lit: string;
  litLine: string;
  /** The printed legends. */
  legend: string;
}

/** The rubber frame. */
const RIM = '#28292b';
const BEVEL = '#3c3e41';

export const FONT = 'Helvetica, Arial, Liberation Sans, sans-serif';
/** Helvetica's capitals stand 0.718 of the size. */
const CAP = 0.718;

/** A layout of segments in units of a character's width, and the segments one character switches. */
export interface Face {
  segments: readonly (readonly Point[])[];
  /** How much lower the glass is than the outlines are drawn: 1 for as drawn. */
  squeeze: number;
  /** Height of a character for a width of 1, squeezed. */
  height: number;
  glyph(char: string): readonly boolean[] | undefined;
}

export interface Legend {
  text: string;
  x: number;
  baseline: number;
  /** Height of its capitals. */
  cap: number;
  /** The width it is set to. */
  width: number;
  weight: number;
}

export interface Door {
  width: number;
  height: number;
  radius: number;
  /** The black lip of the frame, and the grey band inside it before the glass. */
  rim: number;
  bevel: number;
  /** The lines: where each starts, how many cells, the pitch of 1 and how wide a cell is. */
  lines: readonly { x: number; y: number }[];
  cells: number;
  cellWidth: number;
  face: Face;
  coach: { x: number; y: number; pitch: number; width: number; face: Face };
  legends: readonly Legend[];
}

/** Geascript 38, its height multiplied by `squeeze` where the glass is lower than the brochure draws it. */
export function geascript38(squeeze = 1): Face {
  return { segments: g38.segments, squeeze, height: g38.height * squeeze, glyph };
}

export interface DoorFrame {
  /** The coach's number, three digits. */
  coach: string;
  lines: readonly string[];
}

/** The coach number as the doors write it: three digits, zeros in front. */
export function coachDigits(value: number | string): string {
  const digits = String(value).replace(/\D/g, '').slice(-3);
  return digits.padStart(3, '0');
}

function polygon(segment: readonly Point[], x: number, y: number, sx: number, sy: number): string {
  return `M${segment.map(([px, py]) => `${num(x + px * sx)} ${num(y + py * sy)}`).join('L')}z`;
}

/** Path data of one character placed at (x, y), `width` wide. */
function character(face: Face, lit: readonly boolean[] | undefined, x: number, y: number, width: number, out: { on: string; off: string }): void {
  const sy = width * face.squeeze;
  face.segments.forEach((segment, i) => {
    const d = polygon(segment, x, y, width, sy);
    if (lit?.[i]) out.on += d;
    else out.off += d;
  });
}

/** The segments of every line and of the coach number, lit and not. */
export function crystal(door: Door, frame: DoorFrame): { on: string; off: string } {
  const out = { on: '', off: '' };
  door.lines.forEach((line, i) => {
    cellsOf(frame.lines[i] ?? '', door.cells).forEach((char, c) => {
      character(door.face, door.face.glyph(char), line.x + c, line.y, door.cellWidth, out);
    });
  });
  const { coach } = door;
  Array.from(coachDigits(frame.coach)).forEach((char, c) => {
    character(coach.face, coach.face.glyph(char), coach.x + c * coach.pitch, coach.y, coach.width, out);
  });
  return out;
}

export const lineHeight = (door: Door): number => door.cellWidth * door.face.height;

function rounded(x: number, y: number, width: number, height: number, radius: number, fill: string): VNode {
  return h('rect', { x, y, width, height, rx: radius, ry: radius, fill });
}

/** The display: frame, glass, legends and other marks printed on it (`printed`), and crystal. */
export function scene(door: Door, palette: Palette, frame: DoorFrame, printed: VNode[] = []): VNode[] {
  const { width, height, radius, rim, bevel } = door;
  const inner = rim + bevel;
  const stroke = num(door.cellWidth * 0.02);
  const { on, off } = crystal(door, frame);
  return [
    rounded(0, 0, width, height, radius, RIM),
    rounded(rim, rim, width - 2 * rim, height - 2 * rim, radius - rim, BEVEL),
    rounded(inner, inner, width - 2 * inner, height - 2 * inner, radius - inner, palette.glass),
    ...door.legends.map((legend) =>
      h(
        'text',
        {
          x: legend.x,
          y: legend.baseline,
          'font-family': FONT,
          'font-size': num(legend.cap / CAP),
          'font-weight': legend.weight,
          textLength: legend.width,
          lengthAdjust: 'spacingAndGlyphs',
          fill: palette.legend,
        },
        [legend.text],
      ),
    ),
    ...printed,
    h('path', { d: off, fill: palette.unlit, stroke: palette.unlitLine, 'stroke-width': stroke, 'stroke-linejoin': 'round' }),
    h('path', { d: on, fill: palette.lit, stroke: palette.litLine, 'stroke-width': stroke, 'stroke-linejoin': 'round' }),
  ];
}

export function describe(frame: DoorFrame): string {
  return [`Coche ${coachDigits(frame.coach)}`, ...frame.lines.map((line) => line.trim()).filter(Boolean)].join(' · ');
}

function root(door: Door, frame: DoorFrame, children: VNode[]): VNode {
  return h('svg', { viewBox: `0 0 ${num(door.width)} ${num(door.height)}`, role: 'img' }, [h('title', {}, [describe(frame)]), ...children]);
}

export interface Drawing {
  door: Door;
  palette: Palette;
  frame: DoorFrame;
  printed?: VNode[];
}

export function toSvg({ door, palette, frame, printed }: Drawing, name: string): string {
  const svg = root(door, frame, scene(door, palette, frame, printed));
  svg.attrs.width = 1200;
  svg.attrs.height = Math.round(((1200 * door.height) / door.width) * 100) / 100;
  return toDocument(svg, `destinoteca · ${name} · https://oierlauzi.github.io/destinoteca/`);
}

export interface MountedDoor<F, O> {
  setFrame(frame: F): void;
  setOptions(options: O): void;
  destroy(): void;
}

/** Liquid crystal changes at once and nothing moves, so the display is drawn again only when its frame or settings change. */
export function mountDoor<F, O>(host: Element, initial: O, empty: F, draw: (frame: F, options: O) => Drawing): MountedDoor<F, O> {
  const doc = host.ownerDocument;
  let options = initial;
  let frame = empty;
  let element: SVGElement | undefined;
  const build = (): void => {
    const { door, palette, frame: shown, printed } = draw(frame, options);
    element = toDom(root(door, shown, scene(door, palette, shown, printed)), doc);
    element.setAttribute('width', '100%');
    element.style.display = 'block';
    host.replaceChildren(element);
  };
  build();
  return {
    setFrame(next: F): void {
      frame = next;
      build();
    },
    setOptions(next: O): void {
      options = next;
      build();
    },
    destroy(): void {
      element?.remove();
    },
  };
}
