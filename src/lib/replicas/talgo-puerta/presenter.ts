import type { SelectionPolicy } from '../../model';
import { boardTime, clockTime, destinationsOf, fitName, fitNames, text, type Service, type View } from '../../model';
import { fold } from './font';

/** A door shows the train standing at the platform: the next to leave it. */
export const selection: SelectionPolicy = {
  events: 'departures',
  platforms: 'one',
  portions: 'merge',
  sortBy: 'scheduled',
  keepAfterMs: 30_000,
  includeCancelled: false,
  window: { size: 1, mode: 'top', dwellMs: 0 },
};

/** «SALIDA: 11:05», as the doors write the time the train leaves. */
export function departure(service: Service, view: View): string {
  const at = boardTime(service, selection);
  return at === undefined ? '' : `SALIDA: ${clockTime(at, view.timeZone)}`;
}

/** «TREN: 2077». */
export function train(service: Service): string {
  return service.number ? `TREN: ${service.number}` : '';
}

/** Where the train goes, by the longest of its names that fits a line; both, for a train that divides. */
export function destination(service: Service, cells: number): string {
  if (service.headsign !== undefined) return fold(text(service.headsign)).slice(0, cells);
  return fitNames(destinationsOf(service), cells, '/', fold);
}

/** Each place a train that divides goes to, on a line of its own. */
export function destinations(service: Service, cells: number): string[] {
  if (service.headsign !== undefined) return [destination(service, cells)];
  return destinationsOf(service).map((place) => fitName(place, cells, fold));
}
