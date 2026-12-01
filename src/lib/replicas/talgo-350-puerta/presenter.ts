import type { View } from '../../model';
import { departure, destination, train } from '../talgo-puerta/presenter';
import type { Talgo350Frame, Talgo350Options } from './def';
import { CELLS } from './layout';

export function blank(): Talgo350Frame {
  return { first: '', second: '' };
}

/**
 * The train at the platform: when it leaves («SALIDA: 11:05») or its number
 * («TREN: 2077»), both of which the photographs show on the first line, and
 * where it goes on the second.
 */
export function present(view: View, options: Talgo350Options): Talgo350Frame {
  const service = view.services[0];
  if (!service) return blank();
  const first = options.first === 'train' ? train(service) : departure(service, view);
  return { first, second: destination(service, CELLS) };
}
