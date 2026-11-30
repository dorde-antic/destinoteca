import { h, inkAttrs, moduleBoxes, moduleInk, moduleWidth, type ModuleLook, type ModuleSpec, type Placed, type SegmentFont, type VNode } from '../../hardware';

/**
 * A run of liquid-crystal modules butted side by side, as AEG's units hang
 * them: each module's glass, with a hairline of the sheet behind showing
 * where two meet, its band, and what it writes.
 */
export interface ModuleRun {
  spec: ModuleSpec;
  font: SegmentFont;
  /** The top-left corner of the first module. */
  x: number;
  y: number;
  count: number;
  /** The hairline between two modules, cut from the edges of their glass. */
  seam: number;
  /**
   * Sheet left between two modules besides the hairline: the modules stand
   * this much further apart, and what they write moves with them.
   */
  spread?: number;
  /**
   * What shows in that hairline, and at the run's two ends: by default
   * whatever is drawn behind the run; a colour here is the modules' own
   * dark edges, as the concourse boards show them.
   */
  seamFill?: string;
}

/** The left edge of module `i` of a run. */
export const moduleX = (run: ModuleRun, i: number): number => run.x + i * (moduleWidth(run.spec) + (run.spread ?? 0));

export const runWidth = (run: ModuleRun): number => run.count * moduleWidth(run.spec) + (run.count - 1) * (run.spread ?? 0);

/** What the run writes, module by module. */
function inks(run: ModuleRun, placed: readonly Placed[]): string[] {
  return Array.from({ length: run.count }, (_, i) => {
    const { band } = moduleBoxes(run.spec, { x: moduleX(run, i), y: run.y });
    return moduleInk(
      placed.filter((p) => p.module === i),
      run.font,
      run.spec,
      band,
    );
  });
}

/** The run drawn: glasses and bands first, then the ink of every module, which `refs` keeps for redrawing. */
export function runNodes(run: ModuleRun, placed: readonly Placed[], look: ModuleLook, refs?: SVGElement[]): VNode[] {
  const glass: VNode[] = [];
  const half = run.seam / 2;
  if (run.seamFill) {
    const first = moduleBoxes(run.spec, { x: run.x, y: run.y }).glass;
    glass.push(h('rect', { x: run.x, y: run.y, width: runWidth(run), height: first.height, fill: run.seamFill }));
  }
  for (let i = 0; i < run.count; i++) {
    const boxes = moduleBoxes(run.spec, { x: moduleX(run, i), y: run.y });
    glass.push(h('rect', { x: boxes.glass.x + half, y: boxes.glass.y, width: boxes.glass.width - run.seam, height: boxes.glass.height, fill: look.margin }));
    glass.push(h('rect', { x: boxes.band.x + half, y: boxes.band.y, width: boxes.band.width - run.seam, height: boxes.band.height, fill: look.band }));
  }
  const ink = inks(run, placed).map((d, i) => h('path', { d, ...inkAttrs(run.spec, look.ink) }, [], refs ? (element) => (refs[i] = element) : undefined));
  return [...glass, ...ink];
}

/** Rewrites what a run drawn with `refs` writes. */
export function updateRun(run: ModuleRun, placed: readonly Placed[], refs: readonly SVGElement[]): void {
  inks(run, placed).forEach((d, i) => refs[i]?.setAttribute('d', d));
}

/**
 * Fields written one after another along a run, each starting at a module
 * of its own: the first at module 0, every other at the first module the
 * one before leaves free, and never before `least[i]`.
 */
export function fields(values: readonly string[], run: ModuleRun, layout: (text: string, modules: number) => Placed[], least: readonly number[] = []): Placed[] {
  const out: Placed[] = [];
  let from = 0;
  values.forEach((value, i) => {
    from = Math.max(from, least[i] ?? 0);
    if (from >= run.count || !value.trim()) return;
    const placed = layout(value, run.count - from).map((p) => ({ ...p, module: p.module + from }));
    out.push(...placed);
    const used = placed.reduce((max, p) => Math.max(max, p.module), from - 1);
    from = used + 1;
  });
  return out;
}
