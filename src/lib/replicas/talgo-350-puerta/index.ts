import { mountDoor, toSvg, type Drawing } from '../talgo-puerta/draw';
import { markNodes } from '../talgo-puerta/marks';
import type { ReplicaImpl } from '../types';
import type { Talgo350Frame, Talgo350Options } from './def';
import { DOOR, PALETTES } from './layout';
import { blank, present } from './presenter';

export function drawing(frame: Talgo350Frame, options: Talgo350Options): Drawing {
  const palette = PALETTES[options.colour] ?? PALETTES.azul;
  return {
    door: DOOR,
    palette,
    frame: { coach: String(options.coach ?? 0), lines: [frame.first ?? '', frame.second ?? ''] },
    printed: markNodes(options.mark, palette.legend),
  };
}

export function renderToString(frame: Talgo350Frame, options: Talgo350Options): string {
  return toSvg(drawing(frame, options), 'indicador de puerta de los Talgo 350');
}

const impl: ReplicaImpl<Talgo350Frame, Talgo350Options> = {
  present,
  blank,
  renderToString,
  mount: (host, options) => mountDoor(host, options, blank(), drawing),
};

export default impl as unknown as ReplicaImpl;
