import { t } from '../../i18n';
import type { SourceDef } from '../sources/types';
import { el } from './dom';

/**
 * What a source's panel says about where its data comes from: the thanks
 * that open it, and the credit and disclaimers that close it.
 *
 * All of it is the site's own dictionary text, with links: the one place
 * markup is set in a panel, and never from data.
 */
export function sourceNotes(source: SourceDef): { first: HTMLElement[]; last: HTMLElement[] } {
  const html = (className: string, key: string): HTMLElement => {
    const p = el('p', { class: className });
    p.innerHTML = t(key);
    return p;
  };
  return {
    first: source.thanks ? [html('credit thanks', source.thanks)] : [],
    last: [
      ...(source.credit ? [html('credit muted', source.credit)] : []),
      ...(source.disclaimers ?? []).map((key) => html('credit disclaimer', key)),
    ],
  };
}
