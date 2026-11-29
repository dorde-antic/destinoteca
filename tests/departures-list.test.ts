// @vitest-environment happy-dom
import { describe, expect, it } from 'vitest';
import type { Service, View } from '../src/lib/model';
import { andenElectromagnetico } from '../src/lib/replicas/page-iberica-anden-electromagnetico/def';
import { LIST_LIMIT, renderDepartures } from '../src/lib/ui/departures';
import { sourceNotes } from '../src/lib/ui/source-notes';
import { adifDef } from '../src/lib/sources/adif/def';
import { mitrenDef } from '../src/lib/sources/mitren/def';

const NOW = Date.parse('2026-11-29T12:00:00+01:00');
const services = (count: number): Service[] =>
  Array.from({ length: count }, (_, i) => ({ id: `s${i}`, destination: { name: `Destino ${i}` }, here: { departure: { scheduled: NOW + (i + 1) * 60000 } } }));

function draw(all: Service[], onShow: Service[]): HTMLElement {
  const list = document.createElement('ol');
  const view: View = { now: NOW, timeZone: 'Europe/Madrid', services: onShow, total: all.length, notices: [], placement: { platforms: [], cycle: true } };
  renderDepartures(list, { frame: {} as never, view, eligible: all }, andenElectromagnetico, {});
  return list;
}

describe('the list of services', () => {
  it('stops after a few, and says how many it leaves out', () => {
    const all = services(300);
    const list = draw(all, all.slice(0, 1));
    expect(list.querySelectorAll('.dep')).toHaveLength(LIST_LIMIT);
    expect(list.lastElementChild?.textContent).toBe(`Y ${300 - LIST_LIMIT} más.`);
  });

  it('always reaches the last service on show', () => {
    const all = services(60);
    const list = draw(all, [all[34]!]);
    expect(list.querySelectorAll('.dep')).toHaveLength(35);
    expect(list.querySelectorAll('.is-shown')).toHaveLength(1);
    expect(list.lastElementChild?.textContent).toBe('Y 25 más.');
  });

  it('lists a short board whole', () => {
    const all = services(5);
    const list = draw(all, all.slice(0, 1));
    expect(list.children).toHaveLength(5);
  });
});

describe('the calls of a train in the list', () => {
  const calls = [{ place: { name: 'Sol' } }, { place: { name: 'Atocha' } }];
  const stopsOf = (service: Service): string[] =>
    [...draw([service], [service]).querySelectorAll('.dep-stops')].map((line) => line.textContent ?? '');

  it('are said once for a train joined from two origins', () => {
    const joined: Service = { ...services(1)[0]!, callsAfter: calls, portions: [{ origin: { name: 'Logroño' } }, { origin: { name: 'Pamplona' } }] };
    expect(stopsOf(joined)).toEqual(['Para en Sol, Atocha']);
  });

  it('are said per destination for a train that divides', () => {
    const divides: Service = {
      ...services(1)[0]!,
      portions: [
        { destination: { name: 'Bilbao' }, callsAfter: calls },
        { destination: { name: 'Irun' }, callsAfter: [calls[0]!] },
      ],
    };
    expect(stopsOf(divides)).toEqual(['Bilbao: Para en Sol, Atocha', 'Irun: Para en Sol']);
  });
});

describe('what a source panel says about its data', () => {
  it("opens mitren.app's with the thanks to its author", () => {
    const notes = sourceNotes(mitrenDef);
    expect(notes.first).toHaveLength(1);
    expect(notes.first[0]!.innerHTML).toContain('jotaelediaz');
    expect(notes.last).toEqual([]);
  });

  it("closes ADIF's with the credit, the disclaimer and the note for ADIF", () => {
    const notes = sourceNotes(adifDef);
    expect(notes.first).toEqual([]);
    expect(notes.last.map((p) => p.className)).toEqual(['credit muted', 'credit disclaimer', 'credit disclaimer']);
    expect(notes.last[1]!.textContent).toMatch(/No sirven para planificar ningún viaje/);
    expect(notes.last[2]!.textContent).toMatch(/^Nota para Adif\./);
    expect(notes.last[2]!.querySelector('a')?.getAttribute('href')).toBe('https://github.com/oierlauzi/destinoteca/issues');
  });
});
