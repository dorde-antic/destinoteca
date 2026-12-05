// @vitest-environment happy-dom
import { describe, expect, it } from 'vitest';
import { defaults, decode } from '../src/lib/params';
import { aesysVallecas } from '../src/lib/replicas/aesys-vallecas/def';
import impl, { present, truncate, renderToString } from '../src/lib/replicas/aesys-vallecas';
import { getReplica } from '../src/lib/replicas/registry';
import { ManualTicker } from '../src/lib/player/ticker';
import { helveticaWidth } from '../src/lib/hardware/fonts/helvetica';
import type { View } from '../src/lib/model';
const view: View = { now: 0, timeZone: 'Europe/Madrid', services: [], total: 0, notices: [], placement: { platforms: [], cycle: false } };
describe('Vallecas platform display', () => {
 it('loads and decodes its public frame', async () => {
  expect(await getReplica(aesysVallecas.id)!.load()).toBe(impl);
  expect(decode(aesysVallecas.frame!, new URLSearchParams('linea=C2&unknown=x')).line).toBe('C2');
 });
 it('truncates the destination without squeezing or scrolling it', () => {
  expect(truncate('Sol')).toBe('Sol');
  const long = truncate('Chamartín-Príncipe Pío');
  expect(long.endsWith('...')).toBe(true);
  expect(helveticaWidth(long, 38, true) * 1.18).toBeLessThanOrEqual(410);
 });
 it('presents expected departure time and only supplied stopping calls', () => {
  expect(present(view)).toMatchObject({ destination: '', minutes: '', stops: '' });
  expect(present({ ...view, services: [{ id: 'a', line: { name: 'C2' }, destination: { name: 'Sol' },
    here: { departure: { scheduled: 120000, estimated: 480000 } }, callsAfter: [
      { place: { name: 'Atocha' } }, { place: { name: 'Skip' }, status: 'skipped' }, { place: { name: 'Cancel' }, status: 'cancelled' },
    ] }] })).toMatchObject({ destination: 'Sol', minutes: '8', stops: 'Atocha' });
 });
 it('uses green for C2, red for C7 and escapes arbitrary content', () => {
  expect(renderToString({ line: 'C2' })).toContain('#269f44');
  expect(renderToString({ line: 'C7' })).toContain('#ee2235');
  expect(renderToString({ stops: '<script>bad</script>' })).toContain('&lt;script&gt;');
 });
 it('scrolls only the stops right to left, preserves phase on refresh and cleans up', () => {
  const host = document.createElement('div'); const ticker = new ManualTicker();
  const mounted = impl.mount(host, {}, { ticker });
  const frame = defaults(aesysVallecas.frame!);
  mounted.setFrame(frame); ticker.advance(1000);
  const destination = host.querySelectorAll('text')[1]!.outerHTML;
  const before = host.querySelector('[data-stops]')!.getAttribute('transform');
  ticker.advance(1000);
  const after = host.querySelector('[data-stops]')!.getAttribute('transform');
  expect(before).not.toBe(after);
  expect(host.querySelectorAll('text')[1]!.outerHTML).toBe(destination);
  mounted.setFrame({ ...frame, minutes: '7' });
  expect(host.querySelector('[data-stops]')!.getAttribute('transform')).toBe(after);
  expect(host.querySelectorAll('svg[role="img"]')).toHaveLength(1);
  mounted.destroy(); ticker.advance(1000); expect(host.children).toHaveLength(0);
 });
});
// One-time before/after comparison is run separately; no machine-local fixture belongs in the suite.
