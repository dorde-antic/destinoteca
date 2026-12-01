import { mountDoor, toSvg, type Drawing } from '../talgo-puerta/draw';
import type { ReplicaImpl } from '../types';
import type { TalgoViiFrame, TalgoViiOptions } from './def';
import { DOOR, PALETTES } from './layout';
import { blank, present } from './presenter';

export function drawing(frame: TalgoViiFrame, options: TalgoViiOptions): Drawing {
  return {
    door: DOOR,
    palette: PALETTES[options.colour] ?? PALETTES.amarillo,
    frame: { coach: String(options.coach ?? 0), lines: [frame.line1 ?? '', frame.line2 ?? '', frame.line3 ?? '', frame.line4 ?? ''] },
  };
}

export function renderToString(frame: TalgoViiFrame, options: TalgoViiOptions): string {
  return toSvg(drawing(frame, options), 'indicador de puerta de los Talgo VII');
}

const impl: ReplicaImpl<TalgoViiFrame, TalgoViiOptions> = {
  present,
  blank,
  renderToString,
  mount: (host, options) => mountDoor(host, options, blank(), drawing),
};

export default impl as unknown as ReplicaImpl;
