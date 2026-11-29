import type { SelectionPolicy } from '../../model';
import type { ParamSchema } from '../../params';
import type { ReplicaDef } from '../types';
import { HEIGHT, WIDTH } from './geometry';

/**
 * AEG's small liquid-crystal platform display of the AVE line: in a blue
 * frame a little wider than tall, one module on top with the time and three
 * rows of two below, with the kind of train, the destination and the route.
 */
export interface AegSmallFrame {
  /** The departure time, in the module on top. */
  time: string;
  /** The kind of train. */
  product: string;
  destination: string;
  /** The route, or where the train calls. */
  route: string;
  [key: string]: unknown;
}

export const optionsSchema: ParamSchema = { fields: [] };

export const frameSchema: ParamSchema = {
  fields: [
    { key: 'time', urlKey: 'hora', type: 'text', label: 'aegp.frame.time', default: '10:40', maxLength: 8 },
    { key: 'product', urlKey: 'tren', type: 'text', label: 'aegp.frame.product', default: 'REGIONA', maxLength: 16 },
    { key: 'destination', urlKey: 'destino', type: 'text', label: 'aegp.frame.destination', default: 'BADAJOZ', maxLength: 16 },
    { key: 'route', urlKey: 'paradas', type: 'text', label: 'aegp.frame.route', default: 'PLLANO-BADAJOZ', maxLength: 24 },
  ],
};

/** One platform, the next train to leave it. */
const selection: SelectionPolicy = {
  events: 'departures',
  platforms: 'one',
  portions: 'merge',
  sortBy: 'scheduled',
  keepAfterMs: 30_000,
  includeCancelled: false,
  window: { size: 1, mode: 'top', dwellMs: 0 },
};

export const aegAndenPequeno: ReplicaDef = {
  id: 'aeg-anden-pequeno',
  viewBox: { width: WIDTH, height: HEIGHT },
  reads: ['services'],
  needs: { services: 1, calls: true },
  options: optionsSchema,
  frame: frameSchema,
  sourceDefaults: { demo: { network: 'long-distance' }, adif: { traffic: 'RL' } },
  selection: () => selection,
  load: async () => (await import('./index')).default,
};
