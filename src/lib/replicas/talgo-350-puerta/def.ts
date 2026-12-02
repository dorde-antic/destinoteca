import type { ParamSchema } from '../../params';
import { selection } from '../talgo-puerta/presenter';
import { MARKS, type Mark } from '../talgo-puerta/marks';
import type { ReplicaDef } from '../types';
import { CELLS, COLOURS, DOOR } from './layout';

/**
 * The liquid-crystal display beside the doors of the Talgo 350 coaches
 * (Renfe's series 102 and 112): the coach's number, and two lines, the
 * second under the printed «DESTINO:».
 */
export interface Talgo350Frame {
  /** The first line: the time the train leaves, or its number. */
  first: string;
  /** The second line, under «DESTINO:». */
  second: string;
  [key: string]: unknown;
}

export interface Talgo350Options {
  colour: (typeof COLOURS)[number];
  /** The coach the door belongs to. */
  coach: number;
  /** What the first line says when a source fills it. */
  first: 'departure' | 'train';
  /** Renfe's mark printed at the top left. */
  mark: Mark;
  [key: string]: unknown;
}

export const optionsSchema: ParamSchema = {
  groups: [{ id: 'look', label: 'talgo.group.look' }],
  fields: [
    {
      key: 'colour', urlKey: 'color', type: 'select', label: 'talgo.opt.colour', help: 'talgo.opt.colour.help', default: 'azul', group: 'look',
      choices: COLOURS.map((value) => ({ value, label: `talgo350.colour.${value}` })),
    },
    {
      key: 'mark', urlKey: 'marca', type: 'select', label: 'talgo350.opt.mark', help: 'talgo350.opt.mark.help', default: 'ninguna', group: 'look',
      choices: MARKS.map((value) => ({ value, label: `talgo350.mark.${value}` })),
    },
    { key: 'coach', urlKey: 'coche', type: 'number', label: 'talgo.opt.coach', help: 'talgo.opt.coach.help', default: 3, min: 0, max: 999, group: 'look' },
    {
      key: 'first', urlKey: 'linea1', type: 'select', label: 'talgo350.opt.first', help: 'talgo350.opt.first.help', default: 'departure', group: 'look',
      choices: [{ value: 'departure', label: 'talgo350.first.departure' }, { value: 'train', label: 'talgo350.first.train' }],
    },
  ],
};

export const frameSchema: ParamSchema = {
  fields: [
    { key: 'first', urlKey: 'l1', type: 'text', label: 'talgo.frame.line1', default: 'SALIDA: 11:05', maxLength: CELLS },
    { key: 'second', urlKey: 'l2', type: 'text', label: 'talgo350.frame.destination', default: 'VALENCIA', maxLength: CELLS },
  ],
};

export const talgo350Puerta: ReplicaDef = {
  id: 'talgo-350-puerta',
  viewBox: { width: DOOR.width, height: DOOR.height },
  reads: ['services'],
  needs: { services: 1, calls: false },
  options: optionsSchema,
  frame: frameSchema,
  sourceDefaults: { demo: { network: 'long-distance' }, adif: { traffic: 'RL' } },
  selection: () => selection,
  load: async () => (await import('./index')).default,
};
