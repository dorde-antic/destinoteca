import { aegLcd, aegLcdCaps, h, layoutModules, toDocument, toDom, writable, type Placed, type VNode } from '../../hardware';
import type { AegFrame, AegOptions } from './def';
import { aegLogo, aegLogoWidth } from '../aeg/aeg-logo';
import { CRYSTAL, frameBack, frameFront, MARK, SHEET } from '../aeg/housing';
import { fields, runNodes, updateRun, type ModuleRun } from '../aeg/modules';
import {
  BEZEL, BOARD_WIDTH, CALLS_FROM, CLOCK_WIDTH, GAP, GLASS_AT, GLASS_HEIGHT, GLASS_WIDTH, HEIGHT, INNER_RADIUS, MARK_HEIGHT, MARK_RIGHT, MODULES, OPENING_LINE,
  PAD_X, RADIUS, ROW_TOPS, SEAM, SHORT, SPREAD, TALL, WIDTH,
} from './geometry';
import { clockBox } from './clock';

/** The three rows of modules, where they sit on the glass. */
export const RUNS: ModuleRun[] = ROW_TOPS.map((top, i) => ({
  spec: i === 0 ? TALL : SHORT,
  font: i === 0 ? aegLcd : aegLcdCaps,
  x: GLASS_AT.x + PAD_X,
  y: GLASS_AT.y + top,
  count: MODULES,
  seam: SEAM,
  spread: SPREAD,
}));

const layoutOf = (run: ModuleRun) => (text: string, modules: number): Placed[] => layoutModules(text, run.font, writable(run.spec), modules);

/**
 * What the controller writes. Every field starts at a module: the time takes
 * the first and the destination follows at the second; the kind of train
 * takes the first of its line and what follows it starts at the third, or
 * at the first module after that it leaves free («TALGO 200 | | VIA AVE» at
 * Atocha, the second module empty).
 */
export function written(frame: AegFrame): Placed[][] {
  const [top, middle, bottom] = RUNS as [ModuleRun, ModuleRun, ModuleRun];
  return [
    fields([frame.time ?? '', frame.text ?? ''], top, layoutOf(top), [0, 1]),
    fields([frame.product ?? '', frame.calls ?? ''], middle, layoutOf(middle), [0, CALLS_FROM]),
    fields([frame.extra ?? ''], bottom, layoutOf(bottom)),
  ];
}

export function describe(frame: AegFrame): string {
  return [frame.time, frame.text, frame.product, frame.calls, frame.extra].map((part) => (part ?? '').trim()).filter(Boolean).join(' · ');
}

function scene(frame: AegFrame, options: AegOptions, refs?: SVGElement[][]): VNode[] {
  const markWidth = aegLogoWidth(MARK_HEIGHT);
  const left = options.clockSide === 'left';
  const board = left ? CLOCK_WIDTH + GAP : 0;
  const clock = left ? 0 : BOARD_WIDTH + GAP;
  const text = written(frame);
  const unit = { x: 0, y: 0, width: BOARD_WIDTH, height: HEIGHT };
  const glass = { x: BEZEL, y: BEZEL, width: GLASS_WIDTH, height: GLASS_HEIGHT };
  return [
    h('g', { transform: `translate(${board},0)` }, [
      frameBack(unit, RADIUS),
      h('rect', { ...glass, fill: SHEET }),
      ...RUNS.flatMap((run, i) => runNodes(run, text[i] ?? [], CRYSTAL, refs?.[i])),
      ...frameFront(unit, glass, RADIUS, INNER_RADIUS, OPENING_LINE),
      aegLogo(MARK_RIGHT - markWidth, HEIGHT - BEZEL + (BEZEL - MARK_HEIGHT) / 2, MARK_HEIGHT, MARK),
    ]),
    h('g', { transform: `translate(${clock},0)` }, clockBox(frame.clock ?? '', { face: SHEET, ink: CRYSTAL.ink })),
  ];
}

function root(frame: AegFrame, children: VNode[], titleRef?: (element: SVGElement) => void): VNode {
  return h('svg', { viewBox: `0 0 ${WIDTH} ${HEIGHT}`, role: 'img' }, [h('title', {}, [describe(frame)], titleRef), ...children]);
}

export function renderToString(frame: AegFrame, options: AegOptions): string {
  const svg = root(frame, scene(frame, options));
  svg.attrs.width = 1200;
  svg.attrs.height = Math.round(((1200 * HEIGHT) / WIDTH) * 100) / 100;
  return toDocument(svg, 'destinoteca · teleindicador de andén de cristal líquido de AEG · https://oierlauzi.github.io/destinoteca/');
}

export interface MountedAeg {
  setFrame(frame: AegFrame): void;
  setOptions(options: AegOptions): void;
  destroy(): void;
}

/** Liquid crystal changes at once and nothing here moves, so the segments are redrawn only when the frame does. */
export function mount(host: Element, initial: AegOptions): MountedAeg {
  const doc = host.ownerDocument;
  let options = initial;
  let frame: AegFrame = { time: '', text: '', product: '', calls: '', extra: '', clock: '' };
  let refs: SVGElement[][] = [];
  let title: SVGElement | undefined;
  let element: SVGElement | undefined;

  const build = (): void => {
    refs = RUNS.map(() => []);
    element = toDom(root(frame, scene(frame, options, refs), (node) => (title = node)), doc);
    element.setAttribute('width', '100%');
    element.style.display = 'block';
    host.replaceChildren(element);
  };
  build();

  return {
    setFrame(next: AegFrame): void {
      // The hands move with the frame, so the whole unit is redrawn.
      const sameClock = next.clock === frame.clock;
      frame = next;
      if (!sameClock) {
        build();
        return;
      }
      const text = written(frame);
      RUNS.forEach((run, i) => updateRun(run, text[i] ?? [], refs[i] ?? []));
      if (title) title.textContent = describe(frame);
    },
    setOptions(next: AegOptions): void {
      options = next;
      build();
    },
    destroy(): void {
      element?.remove();
    },
  };
}
