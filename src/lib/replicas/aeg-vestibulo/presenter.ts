import { aegLcd, layoutModules, writable } from '../../hardware';
import {
  bestTime, clockTime, confirmedPlatform, delayMinutes, destinationsOf, nameLadder, platformDigits, portionsOf, text, type EventTime, type Place, type Service, type View,
} from '../../model';
import type { BoardFrame, BoardOptions, BoardRow, Mode } from './def';
import { GROUPS, LAYOUT, MODULE, ROWS } from './geometry';

/** Below this many minutes late, the board says nothing. */
const SHOW_DELAY = 5;

const blankRow = (): BoardRow => ({ train: '', place: '', time: '', platform: '', remarks: '' });

export function blank(): BoardFrame {
  return { rows: Array.from({ length: ROWS }, blankRow), message: '' };
}

const eventOf = (service: Service, mode: Mode): EventTime | undefined =>
  mode === 'arrivals' ? (service.here?.arrival ?? service.here?.departure) : (service.here?.departure ?? service.here?.arrival);

/** Whether a text is written whole in `modules` modules. */
export function fits(value: string, modules: number): boolean {
  const wanted = Array.from(aegLcd.fold(value)).filter((char) => char !== ' ').length;
  return layoutModules(value, aegLcd, writable(MODULE), modules, LAYOUT).length >= wanted;
}

/** The longest name of a place that fits the column. */
function placeName(places: Place[]): string {
  const ladders = places.map((place) => nameLadder(place));
  const depth = Math.max(1, ...ladders.map((ladder) => ladder.length));
  const forms = Array.from({ length: depth }, (_, i) => ladders.map((ladder) => ladder[Math.min(i, ladder.length - 1)] ?? '').join('/'));
  return forms.find((form) => fits(form, GROUPS.place)) ?? forms[forms.length - 1] ?? '';
}

function originsOf(service: Service): Place[] {
  const origins = portionsOf(service)
    .map((portion) => portion.origin ?? service.origin ?? portion.callsBefore?.[0]?.place ?? service.callsBefore?.[0]?.place)
    .filter((place): place is Place => place !== undefined);
  return origins.filter((place, i) => origins.findIndex((other) => other.name === place.name) === i);
}

/** «AVE28», «IC80»: the kind of train and its number, run together as the board writes them. */
function trainText(service: Service): string {
  const product = (service.product?.shortName ?? text(service.product?.name)).trim();
  return `${product}${service.number ?? ''}`;
}

/*
 * No picture shows the remarks written. What goes in them is drawn to match
 * other boards of the time: a train that does not run, and one that is late.
 */
function remarks(service: Service, event: EventTime | undefined): string {
  if (service.status === 'cancelled') return 'Suprimido';
  const late = delayMinutes(event);
  if (late !== undefined && late >= SHOW_DELAY) return `Retraso ${late} min`;
  return '';
}

function row(service: Service, view: View, mode: Mode): BoardRow {
  const event = eventOf(service, mode);
  const scheduled = event?.scheduled ?? bestTime(event);
  const places = mode === 'arrivals' ? originsOf(service) : destinationsOf(service);
  return {
    train: trainText(service),
    place: mode === 'departures' && service.headsign !== undefined ? text(service.headsign) : placeName(places),
    time: scheduled === undefined ? '' : clockTime(scheduled, view.timeZone),
    platform: platformDigits(confirmedPlatform(service.here?.platform)) ?? '',
    remarks: remarks(service, event),
  };
}

export function present(view: View, options: BoardOptions): BoardFrame {
  const mode: Mode = options.mode === 'arrivals' ? 'arrivals' : 'departures';
  const notice = view.notices[0] ? text(view.notices[0].text) : '';
  // A notice takes the bottom row, as the message of the board at Atocha does.
  const trains = notice ? ROWS - 1 : ROWS;
  const rows = Array.from({ length: ROWS }, (_, i) => {
    const service = i < trains ? view.services[i] : undefined;
    return service ? row(service, view, mode) : blankRow();
  });
  return { rows, message: notice };
}
