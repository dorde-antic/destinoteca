import { h, toDocument, toDom, type VNode } from '../../hardware/svg';
import { helveticaWidth } from '../../hardware/fonts/helvetica';
import { boardTime, minutesUntil, portionsOf, text, type View } from '../../model';
import type { Values } from '../../params';
import type { ReplicaImpl } from '../types';
import { lineColors } from '../cercanias-civia-interior/colors';
const str = (v: unknown): string => typeof v === 'string' ? v : '';
export const blank = (): Values => ({ line: '', destination: '', minutes: '', stops: '' });
export function present(view: View): Values {
  const service = view.services[0];
  if (!service) return blank();
  const portions = portionsOf(service).filter(p => p.status !== 'cancelled');
  const at = boardTime(service, { events: 'departures', sortBy: 'expected' });
  return { line: service.line?.name ?? '',
    destination: portions.map(p => p.headsign ? text(p.headsign) : p.destination?.name ?? '').filter(Boolean).join(' / '),
    minutes: at === undefined ? '' : String(minutesUntil(at, view.now)),
    stops: [...new Set(portions.flatMap(p => p.callsAfter ?? []).filter(c => c.status !== 'skipped' && c.status !== 'cancelled').map(c => c.place.name))].join(', '),
  };
}
export function truncate(value: string, width = 410): string {
  if (helveticaWidth(value, 38, true) * 1.18 <= width) return value;
  const chars = Array.from(value);
  while (chars.length && helveticaWidth(chars.join('') + '...', 38, true) * 1.18 > width) chars.pop();
  return chars.join('') + '...';
}
function label(value: string, x: number, y: number, size: number, maxWidth?: number, fill = '#f5eee9', scale = 1): VNode {
  const width = Math.min(helveticaWidth(value, size, true) * scale, maxWidth ?? Infinity);
  return h('text', { x, y, fill, 'font-family': 'Helvetica, Arial, Liberation Sans, sans-serif', 'font-size': size,
    'font-weight': 700, 'font-kerning': 'none', ...(value ? { textLength: width, lengthAdjust: 'spacingAndGlyphs' } : {}) }, [value]);
}
/** Proportions from the contributor's photograph, not measured physical sizes. */
export function drawing(frame: Values): VNode {
  const line = str(frame.line);
  const colors = lineColors(line);
  return h('svg', { viewBox: '0 0 800 236', role: 'img', 'aria-label': 'Teleindicador de andén de Vallecas' }, [
    h('title', {}, ['Teleindicador de andén de Vallecas']),
    h('defs', {}, [h('pattern', { id: 'vallecas-led-grid', width: 2, height: 2, patternUnits: 'userSpaceOnUse' }, [
      h('path', { d: 'M0 0 H2 M0 0 V2', stroke: '#000', 'stroke-width': 0.6, opacity: 0.5 }),
    ])]),
    h('path', { d: 'M2 218 H798 L786 234 H14 Z', fill: '#b8bab6' }),
    h('rect', { x: 2, y: 2, width: 796, height: 220, rx: 2, fill: '#111412' }),
    h('rect', { x: 31, y: 33, width: 738, height: 153, fill: '#050706', stroke: '#252624', 'stroke-width': 5 }),
    h('svg', { x: 35, y: 36, width: 730, height: 146, viewBox: '0 0 730 146', overflow: 'hidden' }, [
      h('rect', { width: 94, height: 91, fill: line ? colors.background : '#050706' }),
      label(line, 7, 61, 38, 80, colors.foreground),
      label(truncate(str(frame.destination)), 104, 60, 38, 410, '#f5eee9', 1.18),
      h('path', { d: 'M94 91 H719 M526 0 V91', stroke: '#e93c40', 'stroke-width': 1.4, fill: 'none' }),
      label(str(frame.minutes), 552, 60, 44, 80),
      label(str(frame.minutes) ? 'min.' : '', 641, 63, 26, 72),
      h('svg', { y: 98, width: 730, height: 45, viewBox: '0 0 730 45', overflow: 'hidden' }, [
        h('g', { 'data-stops': '' }, [label(str(frame.stops), 0, 31, 30)]),
      ]),
      h('rect', { width: 730, height: 146, fill: 'url(#vallecas-led-grid)', 'pointer-events': 'none' }),
    ]),
  ]);
}
export const renderToString = (frame: Values): string => toDocument(drawing(frame));
const impl: ReplicaImpl = {
  present, blank, renderToString,
  mount(host, _options, { ticker }) {
    let frame: Values = blank();
    let element = toDom(drawing(frame), host.ownerDocument);
    host.replaceChildren(element);
    let start: number | undefined;
    let last = 0;
    const unsubscribe = ticker.subscribe(now => {
      last = now;
      if (start === undefined) start = now;
      const width = helveticaWidth(str(frame.stops), 30, true);
      if (!width) return;
      // A repeated right-to-left pass; speed is illustrative, not timed from the still photograph.
      const x = 730 - ((now - start) * 0.055 % (730 + width + 60));
      element.querySelector('[data-stops]')?.setAttribute('transform', `translate(${x} 0)`);
    });
    return {
      setFrame(value) {
        const changed = value.stops !== frame.stops;
        if (changed) start = last;
        frame = value;
        const transform = element.querySelector('[data-stops]')?.getAttribute('transform');
        const next = toDom(drawing(frame), host.ownerDocument);
        if (changed) next.querySelector('[data-stops]')?.setAttribute('transform', 'translate(730 0)');
        else if (transform) next.querySelector('[data-stops]')?.setAttribute('transform', transform);
        element.replaceWith(next); element = next;
      },
      setOptions() {},
      destroy() { unsubscribe(); element.remove(); },
    };
  },
};
export default impl;
