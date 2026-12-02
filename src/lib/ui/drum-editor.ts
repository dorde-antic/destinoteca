import { t } from '../../i18n';
import { toDom } from '../hardware';
import type { Values } from '../params';
import { cardLabel, DEFAULT_PRESET, flapsOfPreset, offered, parseFlap, PRESETS } from '../replicas/solari-renfe/drum';
import { pillOf, type Pills } from '../replicas/solari-renfe/logos';
import { cardPreview } from '../replicas/solari-renfe/render';
import { el, uid } from './dom';

/**
 * The editor of a Solari board's drum: the cards printed for the train
 * column, in the order they fall.
 *
 * A drum is hardware, so this is the list of cards a board carries and not a
 * filter over what it may show. Each card is drawn as it falls on the board,
 * because the cards are pictures and a list of names would not say which
 * identity is which.
 *
 * The drums offered are loaded, not followed: loading one throws away
 * whatever the list holds and fills it afresh, so a board is built by loading
 * the nearest drum and then changing it. While nothing has been changed the
 * list is the loaded drum itself, and the URL carries its name instead of
 * every card.
 */

/**
 * What a card is called in the list, the same way for every card: the
 * product, what it is printed in with its year, and where it is copied from
 * when it is a copy. «Talgo · renfe 2005 · Solari Chamartín».
 */
const name = (key: string): string => {
  const label = cardLabel(key);
  const year = label.year?.endsWith('s') ? t(`solari.decade.${label.year}`) : label.year;
  const variant = label.variant ? ` (${t(`solari.variant.${label.variant}`)})` : '';
  const design = [t(`solari.family.${label.family}`), year].filter(Boolean).join(' ') + variant;
  return [label.name, design, label.source ? t(`solari.source.${label.source}`) : ''].filter(Boolean).join(' · ');
};

/** The card as it falls on the board, at the width of the column it belongs to. */
const preview = (key: string, pills: Pills): HTMLElement =>
  el('span', { class: 'drum-card-art', attrs: { 'aria-hidden': 'true' } }, [toDom(cardPreview(key, pills), document)]);

/** Whether a card prints one of ADIF's pills, whose pictures are fetched only when one is on the list. */
const needsPills = (key: string): boolean => {
  const flap = parseFlap(key);
  return pillOf(flap.text, flap.identity) !== undefined;
};

/** Text as the search compares it: lower case, accents dropped. */
const fold = (text: string): string => text.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase();

/** Everything a card can be found by: its name in the list and its key. */
const haystack = (key: string): string => fold(`${name(key)} ${key}`);

export function drumEditor(value: unknown, onChange: (value: unknown, also?: Values) => void, siblings: Values): HTMLElement {
  // The long-distance board is the only one with a drum of plates.
  let loaded = String(siblings?.drum ?? DEFAULT_PRESET);
  const own: string[] = Array.isArray(value) ? value.map(String) : [];
  let cards = own.length ? [...own] : flapsOfPreset(loaded, 'largo');
  // The form keeps this editor alive across changes, so what the list holds is
  // remembered here rather than read back from the value.
  let edited = own.length > 0;
  let open = false;
  let pills: Pills = {};
  let fetching = false;
  // The picker of cards to add: whether it is open, what is typed in its
  // search, and how far down its list was scrolled, all kept across redraws.
  let adding = false;
  let query = '';
  let scrolled = 0;
  let refocus = false;
  const root = el('div', { class: 'drum-editor' });

  /**
   * ADIF's pills are heavy, so they come only once a card on the list needs
   * them or the picker is opened, and everything is drawn again.
   */
  const fetchPills = (): void => {
    if (fetching || !(adding || cards.some(needsPills))) return;
    fetching = true;
    void import('../replicas/solari-renfe/adif-pills').then((module) => {
      pills = module.ADIF_PILLS;
      draw();
    });
  };

  const emit = (): void => {
    edited = true;
    onChange([...cards]);
  };

  /** Loading a drum clears the list and fills it with that drum's cards. */
  const load = (id: string): void => {
    loaded = id;
    cards = flapsOfPreset(id, 'largo');
    edited = false;
    onChange([], { drum: id });
    draw();
  };

  const move = (from: number, to: number): void => {
    cards.splice(to, 0, ...cards.splice(from, 1));
    emit();
    draw();
  };

  const add = (card: string, keepFocus: boolean): void => {
    cards.push(card);
    emit();
    refocus = keepFocus;
    draw();
  };

  /**
   * The cards that can still be added, each drawn as it falls, under a search
   * that narrows them by name, design, year or source as it is typed. The
   * arrow keys move through what is left and Enter adds it, so a drum can be
   * built without leaving the keyboard.
   */
  const picker = (): HTMLElement => {
    // Only cards the drum does not already carry: a board has one of each.
    const rest = offered('largo').filter((card) => !cards.includes(card));
    const listId = uid('drum-options');
    const search = el('input', {
      class: 'drum-search',
      attrs: {
        type: 'search', placeholder: t('solari.drum.search'), 'aria-label': t('solari.drum.search'), role: 'combobox',
        'aria-controls': listId, 'aria-expanded': 'true', 'aria-autocomplete': 'list', autocomplete: 'off', spellcheck: 'false',
      },
    });
    search.value = query;
    const options = rest.map((card, i) =>
      el('li', { class: 'drum-option', attrs: { role: 'option', id: `${listId}-${i}`, 'aria-selected': 'false' }, on: { click: () => add(card, false) } }, [
        preview(card, pills),
        el('span', { class: 'drum-card-name', text: name(card) }),
      ]),
    );
    const listbox = el('ul', { class: 'drum-options', attrs: { role: 'listbox', id: listId, 'aria-label': t('solari.drum.add') } }, options);
    listbox.addEventListener('scroll', () => (scrolled = listbox.scrollTop));
    const none = el('p', { class: 'drum-none', text: t('solari.drum.none'), attrs: { hidden: true } });

    let shown: number[] = [];
    let active = -1;
    const activate = (at: number): void => {
      options[shown[active] ?? -1]?.setAttribute('aria-selected', 'false');
      active = at;
      const option = options[shown[at] ?? -1];
      if (!option) return search.removeAttribute('aria-activedescendant');
      option.setAttribute('aria-selected', 'true');
      search.setAttribute('aria-activedescendant', option.id);
      option.scrollIntoView?.({ block: 'nearest' });
    };
    const filter = (): void => {
      const terms = fold(search.value).split(/\s+/).filter(Boolean);
      shown = [];
      rest.forEach((card, i) => {
        const match = terms.every((term) => haystack(card).includes(term));
        options[i]!.hidden = !match;
        if (match) shown.push(i);
      });
      none.hidden = shown.length > 0;
      for (const option of options) option.setAttribute('aria-selected', 'false');
      active = -1;
      // While searching, the first match is the one Enter adds.
      activate(terms.length && shown.length ? 0 : -1);
    };
    search.addEventListener('input', () => {
      query = search.value;
      filter();
    });
    search.addEventListener('keydown', (event) => {
      if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
        event.preventDefault();
        if (shown.length) activate(event.key === 'ArrowDown' ? Math.min(active + 1, shown.length - 1) : Math.max(active - 1, 0));
      } else if (event.key === 'Enter') {
        // Never the form's: Enter here only ever adds a card.
        event.preventDefault();
        const card = rest[shown[active] ?? -1];
        if (card) add(card, true);
      } else if (event.key === 'Escape' && search.value) {
        event.preventDefault();
        search.value = query = '';
        filter();
      }
    });
    filter();

    const details = el('details', { class: 'drum-picker', attrs: { open: adding } }, [
      el('summary', { text: t('solari.drum.add') }),
      search,
      none,
      listbox,
    ]);
    details.addEventListener('toggle', () => {
      adding = details.open;
      if (!adding) return;
      fetchPills();
      search.focus();
    });
    return details;
  };

  const button = (text: string, title: string, card: string, enabled: boolean, click: () => void): HTMLElement =>
    el('button', { text, attrs: { type: 'button', title, 'aria-label': `${title}: ${name(card)}`, disabled: !enabled }, on: { click } });

  const draw = (): void => {
    fetchPills();
    const list = el(
      'ol',
      { class: 'drum-cards' },
      cards.map((card, index) =>
        el('li', { class: 'drum-card' }, [
          preview(card, pills),
          el('span', { class: 'drum-card-name', text: name(card) }),
          button('↑', t('solari.drum.up'), card, index > 0, () => move(index, index - 1)),
          button('↓', t('solari.drum.down'), card, index < cards.length - 1, () => move(index, index + 1)),
          button('×', t('solari.drum.remove'), card, true, () => {
            cards.splice(index, 1);
            emit();
            draw();
          }),
        ]),
      ),
    );

    const adder = picker();

    const details = el('details', { class: 'drum-list', attrs: { open } }, [
      el('summary', {}, [el('span', { text: t('solari.drum.cards') }), el('span', { class: 'drum-count', text: String(cards.length) })]),
      list,
      el('div', { class: 'drum-add' }, [adder]),
    ]);
    details.addEventListener('toggle', () => (open = details.open));

    // The drums on offer are curated by hand, and there may be none; the row
    // that loads them is left out rather than standing empty.
    const offers = PRESETS.length
      ? [
          // Outside the list, because loading one replaces everything in it.
          el('div', { class: 'drum-presets' }, [
            el('span', { class: 'drum-presets-label', text: t('solari.drum.load') }),
            ...PRESETS.map((preset) =>
              el('button', {
                class: 'drum-preset',
                text: t(`solari.drum.${preset.id}`),
                attrs: { type: 'button', 'aria-pressed': String(!edited && preset.id === loaded) },
                on: { click: () => load(preset.id) },
              }),
            ),
          ]),
        ]
      : [];
    const note = edited ? t('solari.drum.own') : t(PRESETS.some((preset) => preset.id === loaded) ? `solari.drum.${loaded}.note` : 'solari.drum.default.note');
    root.replaceChildren(...offers, el('p', { class: 'drum-note', text: note }), details);
    // Adding a card redraws everything: the picker is put back where it was.
    const options = adder.querySelector<HTMLElement>('.drum-options');
    if (options) options.scrollTop = scrolled;
    if (refocus) adder.querySelector<HTMLInputElement>('.drum-search')?.focus();
    refocus = false;
  };

  draw();
  return root;
}
