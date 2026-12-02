// @vitest-environment happy-dom
import { describe, expect, it } from 'vitest';
import { offered } from '../src/lib/replicas/solari-renfe/drum';
import { drumEditor } from '../src/lib/ui/drum-editor';

const visible = (root: HTMLElement) => Array.from(root.querySelectorAll<HTMLElement>('.drum-option')).filter((option) => !option.hidden);
const type = (input: HTMLInputElement, text: string) => {
  input.value = text;
  input.dispatchEvent(new Event('input'));
};
const key = (input: HTMLInputElement, name: string) => input.dispatchEvent(new KeyboardEvent('keydown', { key: name }));

describe('The drum editor', () => {
  it('offers every card it can add, each drawn, under a search', () => {
    const root = drumEditor([], () => {}, { drum: 'rotulado' });
    document.body.append(root);
    const options = root.querySelectorAll('.drum-option');
    // The default drum is the lettered words, so the rest are on offer.
    expect(options.length).toBe(offered('largo').length - 10);
    for (const option of Array.from(options)) expect(option.querySelector('svg')).not.toBeNull();
    expect(root.querySelector('.drum-search')).not.toBeNull();
    root.remove();
  });

  it('narrows the cards by every word typed, accents or not, and Enter adds the first', () => {
    const changes: unknown[] = [];
    const root = drumEditor([], (value) => changes.push(value), { drum: 'rotulado' });
    document.body.append(root);
    const search = root.querySelector<HTMLInputElement>('.drum-search')!;
    type(search, 'cercanias 2026');
    const names = visible(root).map((option) => option.querySelector('.drum-card-name')!.textContent);
    expect(names).toEqual(['Cercanías · renfe 2026 · Adif', 'Cercanías · renfe 2026 (solo símbolos) · Adif']);
    key(search, 'ArrowDown');
    key(search, 'Enter');
    const added = changes.at(-1) as string[];
    expect(added.at(-1)).toBe('CERCANIAS@renfe-2026-simbolos-adif');
    // The search is kept, and what was added is no longer offered.
    const again = root.querySelector<HTMLInputElement>('.drum-search')!;
    expect(again.value).toBe('cercanias 2026');
    expect(visible(root).map((option) => option.querySelector('.drum-card-name')!.textContent)).toEqual(['Cercanías · renfe 2026 · Adif']);
    type(again, 'nada parecido');
    expect(visible(root)).toEqual([]);
    expect(root.querySelector<HTMLElement>('.drum-none')!.hidden).toBe(false);
    root.remove();
  });

  it('adds a card that is clicked', () => {
    const changes: unknown[] = [];
    const root = drumEditor([], (value) => changes.push(value), { drum: 'rotulado' });
    const option = Array.from(root.querySelectorAll<HTMLElement>('.drum-option')).find((one) => one.querySelector('.drum-card-name')!.textContent?.startsWith('Talgo · renfe 2005'))!;
    option.click();
    expect((changes.at(-1) as string[]).at(-1)).toBe('TALGO@renfe-2005');
  });
});
