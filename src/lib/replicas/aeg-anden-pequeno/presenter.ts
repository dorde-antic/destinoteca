import { aegLcd5Small, layoutModules, writable } from '../../hardware';
import { boardTime, clockTime, destinationsOf, nameLadder, text, type Service, type View } from '../../model';
import type { AegSmallFrame } from './def';
import { MODULE } from './geometry';

/**
 * The only photographed unit writes «REGIONA» for the kind of train: as if
 * the controller kept seven characters of it. The presenter does the same.
 */
export const PRODUCT_CHARS = 7;

export function blank(): AegSmallFrame {
  return { time: '', product: '', destination: '', route: '' };
}

const fold = (value: string): string => aegLcd5Small.fold(value).trim();

/** Whether a text is written whole in a row of two modules. */
export function fits(value: string): boolean {
  const wanted = Array.from(fold(value)).filter((char) => char !== ' ').length;
  return layoutModules(value, aegLcd5Small, writable(MODULE), 2).length >= wanted;
}

/** The longest of several forms that fits a row; the shortest if none does. */
function pick(forms: string[]): string {
  const usable = forms.map(fold).filter(Boolean);
  return usable.find(fits) ?? usable[usable.length - 1] ?? '';
}

/** Short names, as the route «PLLANO-BADAJ» is written. */
const shortest = (ladder: string[]): string => ladder[ladder.length - 1] ?? '';

/** The route: where the train calls and where it ends, joined by hyphens, as many as fit. */
function route(service: Service): string {
  const calls = (service.callsAfter ?? []).filter((call) => !call.status).map((call) => shortest(nameLadder(call.place)));
  const end = destinationsOf(service).map((place) => shortest(nameLadder(place))).join('/');
  const stops = [...calls, end].filter(Boolean);
  if (stops.length <= 1) return '';
  // Leave out calls from the end of the list until it fits; the destination always closes it.
  const forms = Array.from({ length: stops.length - 1 }, (_, i) => [...calls.slice(0, calls.length - i), end].join('-'));
  return pick(forms);
}

export function present(view: View): AegSmallFrame {
  const service = view.services[0];
  if (!service) return blank();
  const at = boardTime(service, { events: 'departures', sortBy: 'scheduled' });
  const destination = pick(
    destinationsOf(service)
      .map((place) => nameLadder(place))
      .flatMap((ladder) => ladder),
  );
  return {
    time: at === undefined ? '' : clockTime(at, view.timeZone),
    product: fold(service.product?.shortName ?? text(service.product?.name)).slice(0, PRODUCT_CHARS).trim(),
    destination: service.headsign !== undefined ? pick([text(service.headsign)]) : destination,
    route: service.here?.activity === 'passes' ? '' : route(service),
  };
}
