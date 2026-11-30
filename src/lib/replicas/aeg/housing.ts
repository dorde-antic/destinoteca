import { h, num, type ModuleLook, type VNode } from '../../hardware';

/*
 * What AEG's units on the AVE share: a blue frame with rounded corners, an
 * opening with rounded corners of its own, a dark line running round where
 * the frame meets the glass, AEG's mark printed light on the frame, and the
 * colours of the liquid crystal.
 */

export interface Box {
  x: number;
  y: number;
  width: number;
  height: number;
}

/**
 * The frame, flat: no light is drawn, only the colours the parts are. Its
 * hue is 218 to 228 degrees in every photograph that shows it (La Cartuja,
 * the slide and the film of the Fundación de los Ferrocarriles Españoles,
 * the first trip at Atocha, RTVE at Ciudad Real); the slide, the one taken
 * on colour film in daylight, gives the saturation and the depth, between
 * #2a4589 and #162e6d. The printed blue of the concourse boards, of the
 * same hue in RTVE's close shot at Atocha, is this one too.
 */
export const FRAME = '#203d88';
export const FRAME_EDGE = '#15285a';
/** The dark line where the frame meets the glass. */
export const OPENING = '#0c0e16';
export const MARK = '#d2d5dc';

/** The off-white sheet the modules are set in, which shows between them; the clock's face is the same. */
export const SHEET = '#e9e7dd';

/**
 * The crystal is a pale grey-green: the band that writes, and a shade apart
 * from it the glass above and below. One tone for every module: nothing here
 * ages or lights apart. The band is 0.78 to 0.91 as bright as the glass
 * round it in La Cartuja, RTVE's Ciudad Real and Atocha, and the film of
 * the Fundación (0.87 here).
 */
export const CRYSTAL: ModuleLook = {
  band: '#b1b4a1',
  margin: '#cdd0bd',
  ink: '#24271f',
};

/** A rounded rectangle as a path, clockwise. */
export function roundedPath(box: Box, r: number): string {
  const radius = Math.max(0, Math.min(r, box.width / 2, box.height / 2));
  const { x, y, width: w, height: hgt } = box;
  return (
    `M${num(x + radius)} ${num(y)}H${num(x + w - radius)}A${num(radius)} ${num(radius)} 0 0 1 ${num(x + w)} ${num(y + radius)}` +
    `V${num(y + hgt - radius)}A${num(radius)} ${num(radius)} 0 0 1 ${num(x + w - radius)} ${num(y + hgt)}` +
    `H${num(x + radius)}A${num(radius)} ${num(radius)} 0 0 1 ${num(x)} ${num(y + hgt - radius)}` +
    `V${num(y + radius)}A${num(radius)} ${num(radius)} 0 0 1 ${num(x + radius)} ${num(y)}Z`
  );
}

/** The frame itself, behind everything. */
export function frameBack(box: Box, radius: number, fill = FRAME, edge = FRAME_EDGE): VNode {
  return h('rect', { x: box.x + 0.3, y: box.y + 0.3, width: box.width - 0.6, height: box.height - 0.6, rx: radius, fill, stroke: edge, 'stroke-width': 0.6 });
}

/**
 * Drawn over the glass: the frame again, with the opening cut out of it, so
 * that the glass shows only through the rounded opening; and the dark line
 * round it.
 */
export function frameFront(box: Box, opening: Box, radius: number, innerRadius: number, line: number, fill = FRAME, edge = FRAME_EDGE): VNode[] {
  const outer = roundedPath({ x: box.x + 0.3, y: box.y + 0.3, width: box.width - 0.6, height: box.height - 0.6 }, radius);
  return [
    h('path', { d: `${outer}${roundedPath(opening, innerRadius)}`, 'fill-rule': 'evenodd', fill, stroke: edge, 'stroke-width': 0.6 }),
    h('path', { d: roundedPath(opening, innerRadius), fill: 'none', stroke: OPENING, 'stroke-width': line }),
  ];
}
