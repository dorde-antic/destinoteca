import type { ParamSchema } from '../../params';
import { selection } from '../talgo-puerta/presenter';
import type { ReplicaDef } from '../types';
import { CELLS, COLOURS, DOOR } from './layout';

/**
 * The liquid-crystal display beside the doors of the Talgo VII coaches
 * (Renfe's series 130 and 730, and the Trenhotel): four lines and the
 * coach's number.
 */
export interface TalgoViiFrame {
  line1: string;
  line2: string;
  line3: string;
  line4: string;
  [key: string]: unknown;
}

export interface TalgoViiOptions {
  colour: (typeof COLOURS)[number];
  /** The coach the door belongs to. */
  coach: number;
  [key: string]: unknown;
}

export const optionsSchema: ParamSchema = {
  groups: [{ id: 'look', label: 'talgo.group.look' }],
  fields: [
    {
      key: 'colour', urlKey: 'color', type: 'select', label: 'talgo.opt.colour', help: 'talgo.opt.colour.help', default: 'amarillo', group: 'look',
      choices: COLOURS.map((value) => ({ value, label: `talgovii.colour.${value}` })),
    },
    { key: 'coach', urlKey: 'coche', type: 'number', label: 'talgo.opt.coach', help: 'talgo.opt.coach.help', default: 6, min: 0, max: 999, group: 'look' },
  ],
};

export const frameSchema: ParamSchema = {
  fields: [
    { key: 'line1', urlKey: 'l1', type: 'text', label: 'talgo.frame.line1', default: 'SALIDA: 07:10', maxLength: CELLS },
    { key: 'line2', urlKey: 'l2', type: 'text', label: 'talgo.frame.line2', default: 'DESTINO:', maxLength: CELLS },
    { key: 'line3', urlKey: 'l3', type: 'text', label: 'talgo.frame.line3', default: 'GIJON', maxLength: CELLS },
    { key: 'line4', urlKey: 'l4', type: 'text', label: 'talgo.frame.line4', default: 'PALENCIA', maxLength: CELLS },
  ],
};

export const talgoViiPuerta: ReplicaDef = {
  id: 'talgo-vii-puerta',
  viewBox: { width: DOOR.width, height: DOOR.height },
  reads: ['services'],
  needs: { services: 1, calls: false },
  options: optionsSchema,
  frame: frameSchema,
  sourceDefaults: { demo: { network: 'long-distance' }, adif: { traffic: 'RL' } },
  selection: () => selection,
  load: async () => (await import('./index')).default,
};
