import { aegLcdCaps, h, layoutModules, toDocument, toDom, writable, type Placed, type VNode } from '../../hardware';
import type { AegSmallFrame } from './def';
import { aegLogo, aegLogoWidth } from '../aeg/aeg-logo';
import { CRYSTAL, frameBack, frameFront, MARK, SHEET } from '../aeg/housing';
import { runNodes, updateRun, type ModuleRun } from '../aeg/modules';
import {
  GLASS_AT, GLASS_HEIGHT, GLASS_WIDTH, HEIGHT, INNER_RADIUS, MARK_HEIGHT, MARK_RIGHT, MODULE, OPENING_LINE, RADIUS, ROWS, SEAM, SHEET_AT, SPREAD, SHEET_HEIGHT,
  SHEET_WIDTH, WIDTH, BEZEL, C,
} from './geometry';

/** The four rows of modules. */
export const RUNS: ModuleRun[] = ROWS.map((row) => ({ spec: MODULE, font: aegLcdCaps, x: row.x, y: row.y, count: row.count, seam: SEAM, spread: SPREAD }));

/** The glass round the sheet is a touch greyer than the sheet. */
const GLASS = '#dddcd2';
const SHEET_LINE = '#8d8f84';

/** What each row writes: the time, the kind of train, the destination and the route, each from its row's first module. */
export function written(frame: AegSmallFrame): Placed[][] {
  return [frame.time, frame.product, frame.destination, frame.route].map((value, i) =>
    layoutModules(value ?? '', aegLcdCaps, writable(MODULE), RUNS[i]!.count),
  );
}

export function describe(frame: AegSmallFrame): string {
  return [frame.time, frame.product, frame.destination, frame.route].map((part) => (part ?? '').trim()).filter(Boolean).join(' · ');
}

function scene(frame: AegSmallFrame, refs?: SVGElement[][]): VNode[] {
  const unit = { x: 0, y: 0, width: WIDTH, height: HEIGHT };
  const glass = { x: GLASS_AT.x, y: GLASS_AT.y, width: GLASS_WIDTH, height: GLASS_HEIGHT };
  const text = written(frame);
  const markWidth = aegLogoWidth(MARK_HEIGHT);
  return [
    frameBack(unit, RADIUS),
    h('rect', { ...glass, fill: GLASS }),
    h('rect', { ...SHEET_AT, width: SHEET_WIDTH, height: SHEET_HEIGHT, fill: SHEET, stroke: SHEET_LINE, 'stroke-width': 0.15 * C }),
    ...RUNS.flatMap((run, i) => runNodes(run, text[i] ?? [], CRYSTAL, refs?.[i])),
    ...frameFront(unit, glass, RADIUS, INNER_RADIUS, OPENING_LINE),
    aegLogo(MARK_RIGHT - markWidth, HEIGHT - BEZEL + (BEZEL - MARK_HEIGHT) / 2, MARK_HEIGHT, MARK),
  ];
}

function root(frame: AegSmallFrame, children: VNode[], titleRef?: (element: SVGElement) => void): VNode {
  return h('svg', { viewBox: `0 0 ${WIDTH} ${HEIGHT}`, role: 'img' }, [h('title', {}, [describe(frame)], titleRef), ...children]);
}

export function renderToString(frame: AegSmallFrame): string {
  const svg = root(frame, scene(frame));
  svg.attrs.width = 800;
  svg.attrs.height = Math.round(((800 * HEIGHT) / WIDTH) * 100) / 100;
  return toDocument(svg, 'destinoteca · teleindicador de andén pequeño de cristal líquido de AEG · https://oierlauzi.github.io/destinoteca/');
}

export interface MountedAegSmall {
  setFrame(frame: AegSmallFrame): void;
  setOptions(): void;
  destroy(): void;
}

/** Liquid crystal changes at once and nothing here moves: the segments are redrawn when the frame changes. */
export function mount(host: Element): MountedAegSmall {
  const doc = host.ownerDocument;
  let frame: AegSmallFrame = { time: '', product: '', destination: '', route: '' };
  const refs: SVGElement[][] = RUNS.map(() => []);
  let title: SVGElement | undefined;
  const element = toDom(root(frame, scene(frame, refs), (node) => (title = node)), doc);
  element.setAttribute('width', '100%');
  element.style.display = 'block';
  host.replaceChildren(element);

  return {
    setFrame(next: AegSmallFrame): void {
      frame = next;
      const text = written(frame);
      RUNS.forEach((run, i) => updateRun(run, text[i] ?? [], refs[i] ?? []));
      if (title) title.textContent = describe(frame);
    },
    setOptions(): void {},
    destroy(): void {
      element.remove();
    },
  };
}
