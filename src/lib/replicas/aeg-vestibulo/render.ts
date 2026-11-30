import { aegLcd, h, helveticaWidth, layoutModules, num, toDocument, toDom, writable, type Placed, type VNode } from '../../hardware';
import { LEGEND_OUTLINES } from './legends-data';
import type { BoardFrame, BoardOptions, BoardRow } from './def';
import { CRYSTAL, FRAME } from '../aeg/housing';
import { runNodes, updateRun, type ModuleRun } from '../aeg/modules';
import {
  BORDER, COLUMNS, GROUP_X, GROUPS, HEADING, HEADING_EN, HEIGHT, LAYOUT, MARGIN, MODULE, MODULE_HEIGHT, MODULES, ROWS, rowTop, SEAM, TITLE, TITLE_EN, WIDTH, type Column,
} from './geometry';

const FONT = 'Helvetica, Arial, Liberation Sans, sans-serif';
/** Helvetica's capitals are 0.718 of the font size. */
const CAP = 0.718;
const FACE = '#eceee8';
const FACE_EDGE = '#a3a69e';
/** The printed blue, the platform displays' frame blue (see ../aeg/housing). */
const BLUE = FRAME;
const GREY = '#6d7689';
/** The modules' dark edges, where two meet and at the ends of a group. */
const EDGE = '#909284';
/**
 * The strips between two groups and between two rows, and round them all: grey, between the
 * face and the modules' glass, about a third of the way from the glass to
 * the face (0.30 in the Atocha photograph) and a little cooler than either.
 */
const GRID = '#d6d9d2';

/** The printed words, by mode: the title, and each column's heading with its English. */
const LEGENDS = {
  departures: { title: ['Salidas', 'DEPARTURES'], place: ['Destino', 'DESTINATION'] },
  // The English under «Procedencia» cannot be read in any picture: it is left out.
  arrivals: { title: ['Llegadas', 'ARRIVALS'], place: ['Procedencia', ''] },
} as const;
const HEADINGS: Record<Exclude<Column, 'place'>, readonly [string, string]> = {
  train: ['Tren', 'TRAIN'],
  time: ['Hora', 'TIME'],
  platform: ['Via', 'PLATFORM'],
  remarks: ['Observaciones', 'REMARKS'],
};

/** Every group of every row, as a run of modules. */
export const RUNS: ModuleRun[][] = Array.from({ length: ROWS }, (_, row) =>
  COLUMNS.map((column) => ({ spec: MODULE, font: aegLcd, x: GROUP_X[column], y: rowTop(row), count: GROUPS[column], seam: SEAM, seamFill: EDGE })),
);

const layout = (value: string, modules: number): Placed[] => layoutModules(value ?? '', aegLcd, writable(MODULE), modules, LAYOUT);

/** What a row writes, group by group: each field in its own group, or the message across all eleven modules. */
export function writtenRow(row: BoardRow | undefined, message?: string): Placed[][] {
  if (message !== undefined) {
    const all = layout(message, MODULES);
    let first = 0;
    return COLUMNS.map((column) => {
      const from = first;
      first += GROUPS[column];
      return all.filter((p) => p.module >= from && p.module < first).map((p) => ({ ...p, module: p.module - from }));
    });
  }
  return COLUMNS.map((column) => layout(row?.[column] ?? '', GROUPS[column]));
}

export function written(frame: BoardFrame): Placed[][][] {
  const message = (frame.message ?? '').trim();
  return Array.from({ length: ROWS }, (_, i) => writtenRow(frame.rows?.[i], i === ROWS - 1 && message ? message : undefined));
}

export function describe(frame: BoardFrame): string {
  const rows = (frame.rows ?? []).map((row) => [row.train, row.place, row.time, row.platform, row.remarks].map((part) => (part ?? '').trim()).filter(Boolean).join(' '));
  return [...rows, frame.message ?? ''].filter(Boolean).join(' · ');
}

/**
 * A printed legend, in Univers, the face of the board's printed sheet:
 * drawn from its outlines (legends-data.ts), so that it looks the same
 * everywhere. A legend that has none is set in Helvetica to Helvetica's
 * width.
 */
function print(value: string, x: number, baseline: number, cap: number, fill: string, bold: boolean): VNode | undefined {
  if (!value) return undefined;
  const outline = LEGEND_OUTLINES[`${bold ? 'bold' : 'regular'}:${value}`];
  if (outline) return h('path', { d: outline.d, transform: `translate(${num(x)} ${num(baseline)}) scale(${num(cap)})`, fill });
  const size = cap / CAP;
  return h(
    'text',
    { x, y: baseline, 'font-size': size, 'font-weight': bold ? 700 : 400, fill, textLength: helveticaWidth(value, size, bold), lengthAdjust: 'spacingAndGlyphs' },
    [value],
  );
}

function header(options: BoardOptions): VNode[] {
  const legends = LEGENDS[options.mode === 'arrivals' ? 'arrivals' : 'departures'];
  const nodes = [
    print(legends.title[0], TITLE.x, TITLE.baseline, TITLE.cap, BLUE, true),
    print(legends.title[1], TITLE_EN.x, TITLE.baseline, TITLE_EN.cap, BLUE, false),
    ...COLUMNS.flatMap((column) => {
      const [es, en] = column === 'place' ? legends.place : HEADINGS[column];
      const x = GROUP_X[column] + 0.4 * MODULE.colPitch;
      return [print(es, x, HEADING.baseline, HEADING.cap, BLUE, true), print(en, x, HEADING_EN.baseline, HEADING_EN.cap, GREY, false)];
    }),
  ];
  return nodes.filter((node): node is VNode => node !== undefined);
}

function scene(frame: BoardFrame, options: BoardOptions, refs?: SVGElement[][][]): VNode[] {
  const text = written(frame);
  return [
    h('rect', { x: 0.4, y: 0.4, width: WIDTH - 0.8, height: HEIGHT - 0.8, fill: FACE, stroke: FACE_EDGE, 'stroke-width': 0.8 }),
    h('g', { 'font-family': FONT }, header(options)),
    h('rect', {
      x: MARGIN - BORDER,
      y: rowTop(0) - BORDER,
      width: WIDTH - 2 * MARGIN + 2 * BORDER,
      height: rowTop(ROWS - 1) + MODULE_HEIGHT - rowTop(0) + 2 * BORDER,
      fill: GRID,
    }),
    ...RUNS.flatMap((runs, row) => runs.flatMap((run, i) => runNodes(run, text[row]?.[i] ?? [], CRYSTAL, refs?.[row]?.[i]))),
  ];
}

function root(frame: BoardFrame, children: VNode[], titleRef?: (element: SVGElement) => void): VNode {
  return h('svg', { viewBox: `0 0 ${WIDTH} ${HEIGHT}`, role: 'img' }, [h('title', {}, [describe(frame)], titleRef), ...children]);
}

export function renderToString(frame: BoardFrame, options: BoardOptions): string {
  const svg = root(frame, scene(frame, options));
  svg.attrs.width = 1400;
  svg.attrs.height = Math.round(((1400 * HEIGHT) / WIDTH) * 100) / 100;
  return toDocument(svg, 'destinoteca · tablero de vestíbulo de cristal líquido del AVE · https://oierlauzi.github.io/destinoteca/');
}

export interface MountedBoard {
  setFrame(frame: BoardFrame): void;
  setOptions(options: BoardOptions): void;
  destroy(): void;
}

/** Liquid crystal changes at once and nothing here moves: the segments are redrawn when the frame changes. */
export function mount(host: Element, initial: BoardOptions): MountedBoard {
  const doc = host.ownerDocument;
  let options = initial;
  let frame: BoardFrame = { rows: [], message: '' };
  let refs: SVGElement[][][] = [];
  let title: SVGElement | undefined;
  let element: SVGElement | undefined;

  const build = (): void => {
    refs = RUNS.map((runs) => runs.map(() => []));
    element = toDom(root(frame, scene(frame, options, refs), (node) => (title = node)), doc);
    element.setAttribute('width', '100%');
    element.style.display = 'block';
    host.replaceChildren(element);
  };
  build();

  return {
    setFrame(next: BoardFrame): void {
      frame = next;
      const text = written(frame);
      RUNS.forEach((runs, row) => runs.forEach((run, i) => updateRun(run, text[row]?.[i] ?? [], refs[row]?.[i] ?? [])));
      if (title) title.textContent = describe(frame);
    },
    setOptions(next: BoardOptions): void {
      options = next;
      build();
    },
    destroy(): void {
      element?.remove();
    },
  };
}
