import type { View } from '../../model';
import { departure, destinations } from '../talgo-puerta/presenter';
import type { TalgoViiFrame } from './def';
import { CELLS } from './layout';

export function blank(): TalgoViiFrame {
  return { line1: '', line2: '', line3: '', line4: '' };
}

/**
 * The train at the platform as a television report of the Alvia shows it:
 * «SALIDA: 07:10», «DESTINO:», and the places below. A train that divides
 * gives each of its destinations a line; the report's two names may as
 * well be the destination and a call, which no other photograph settles.
 */
export function present(view: View): TalgoViiFrame {
  const service = view.services[0];
  if (!service) return blank();
  const [line3 = '', line4 = ''] = destinations(service, CELLS);
  return { line1: departure(service, view), line2: 'DESTINO:', line3, line4 };
}
