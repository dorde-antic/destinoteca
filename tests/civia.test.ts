// @vitest-environment happy-dom
import { describe, expect, it } from 'vitest';
import type { View } from '../src/lib/model';
import { defaults, decode } from '../src/lib/params';
import { civiaInterior } from '../src/lib/replicas/cercanias-civia-interior/def';
import impl, { present, renderToString } from '../src/lib/replicas/cercanias-civia-interior';
import { getReplica } from '../src/lib/replicas/registry';
import { ManualTicker } from '../src/lib/player/ticker';
const view: View = { now: Date.UTC(2026, 11, 5, 19, 32), timeZone: 'Europe/Madrid', services: [], total: 0, notices: [], placement: { platforms: [], cycle: false } };
const options = defaults(civiaInterior.options);

describe('Civia interior display', () => {
 it('registers a loadable replica with editable defaults', async () => {
  expect(await getReplica(civiaInterior.id)!.load()).toBe(impl);
  expect(renderToString(defaults(civiaInterior.frame!), options)).toContain('NUEVOS MINISTERIOS');
 });
 it('uses supplied calls, omits skipped stops and never invents missing route or weather data', () => {
  const frame = present({ ...view, services: [{ id: 'a', line: { name: 'C-7' }, destination: { name: 'Chamartín' }, callsAfter: [
   { place: { name: 'Atocha' } }, { place: { name: 'Omitida' }, status: 'skipped' }, { place: { name: 'Recoletos' } },
  ] }] });
  expect(frame).toMatchObject({ line: 'C-7', destination: 'Chamartín', time: '20:32', stop1: 'Atocha', stop2: 'Recoletos', stop3: '', stop4: '' });
  expect(present(view)).toMatchObject({ destination: '', stop1: '', time: '20:32' });
  expect(options.temperature).toBe('');
 });
 it('escapes user content and constrains long labels', () => {
  const svg = renderToString({ destination: '<script>alert(1)</script>', stop1: 'A'.repeat(48) }, options);
  expect(svg).not.toContain('<SCRIPT>');
  expect(svg).toContain('&lt;SCRIPT&gt;');
  expect(svg).toContain('textLength="540"');
 });
 it('keeps URL decoding safe for unknown settings', () => {
  const frame = decode(civiaInterior.frame!, new URLSearchParams('parada1=Sol&unknown=anything'));
  expect(frame.stop1).toBe('Sol');
 });
 it('replaces the server-rendered preview with exactly one live SVG', () => {
  const host = document.createElement('div');
  host.innerHTML = renderToString(defaults(civiaInterior.frame!), options);
  const mounted = impl.mount(host, options, { ticker: new ManualTicker() });
  expect(host.querySelectorAll('svg')).toHaveLength(1);
  mounted.setFrame({ destination: 'Sol' });
  expect(host.querySelectorAll('svg')).toHaveLength(1);
  expect(host.textContent).toContain('SOL');
  mounted.setOptions({ unit: 'CIVIA 100', temperature: '21°C' });
  expect(host.textContent).toContain('21°C');
  mounted.destroy();
  expect(host.children).toHaveLength(0);
 });
});
