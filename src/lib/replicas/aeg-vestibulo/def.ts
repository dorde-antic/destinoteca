import type { SelectionPolicy } from '../../model';
import type { Field, ParamSchema, Values } from '../../params';
import type { ReplicaDef } from '../types';
import { HEIGHT, ROWS, WIDTH } from './geometry';

/**
 * The liquid-crystal departure and arrival boards of the AVE line's
 * concourses, drawn like AEG's platform displays: a printed white face with
 * its title and column headings in Spanish and English, and five rows of
 * eleven modules (train, destination or origin, time, platform, remarks). A
 * message can take the bottom row across all of them.
 */
export interface BoardRow {
  train: string;
  /** Destination when departing, origin when arriving. */
  place: string;
  time: string;
  platform: string;
  remarks: string;
}

export interface BoardFrame {
  rows: BoardRow[];
  /** A message across the whole bottom row, in place of its train. */
  message: string;
  [key: string]: unknown;
}

export type Mode = 'departures' | 'arrivals';

export interface BoardOptions {
  mode: Mode;
  [key: string]: unknown;
}

export const optionsSchema: ParamSchema = {
  groups: [{ id: 'board', label: 'aegv.group.board' }],
  fields: [
    {
      key: 'mode', urlKey: 'modo', type: 'select', label: 'aegv.opt.mode', default: 'departures', group: 'board',
      choices: [{ value: 'departures', label: 'aegv.mode.departures' }, { value: 'arrivals', label: 'aegv.mode.arrivals' }],
    },
  ],
};

/** The example in the free-text form: the board of Atocha in the 1999 programme, message and double spaces included. */
const EXAMPLE: BoardRow[] = [
  { train: 'IC80', place: 'Albact-Valencia', time: '13:15', platform: '', remarks: '' },
  { train: 'AVE28', place: 'Córdoba-Sevilla', time: '14:00', platform: '', remarks: '' },
  { train: 'REG', place: 'C.Real-Badajoz', time: '14:45', platform: '', remarks: '' },
  { train: 'REG', place: 'Cuenca', time: '14:52', platform: '', remarks: '' },
  { train: '', place: '', time: '', platform: '', remarks: '' },
];

const KEYS: Record<keyof BoardRow, string> = { train: 't', place: 'd', time: 'h', platform: 'v', remarks: 'o' };
const MAX: Record<keyof BoardRow, number> = { train: 12, place: 24, time: 5, platform: 4, remarks: 28 };

export const frameSchema: ParamSchema = {
  fields: [
    ...EXAMPLE.flatMap((row, i): Field[] =>
      (Object.keys(KEYS) as (keyof BoardRow)[]).map((key) => ({
        key: `${KEYS[key]}${i + 1}`,
        type: 'text',
        label: `aegv.frame.${key}`,
        default: row[key],
        maxLength: MAX[key],
        group: `row${i + 1}`,
      })),
    ),
    { key: 'message', urlKey: 'aviso', type: 'text', label: 'aegv.frame.message', help: 'aegv.frame.message.help', default: 'DATOS  REFERENTES  A  SU  VIAJE', maxLength: 60 },
  ],
  groups: EXAMPLE.map((_, i) => ({ id: `row${i + 1}`, label: `aegv.frame.row${i + 1}`, layout: 'row' as const })),
};

/** Frames cross the replica's boundary flat (t1, d1, h1, v1, o1, t2...), as a form and a URL hold them; inside, they are rows. */
export function fromFlat(flat: Values): BoardFrame {
  const rows = Array.from({ length: ROWS }, (_, i) => {
    const row = {} as BoardRow;
    for (const key of Object.keys(KEYS) as (keyof BoardRow)[]) row[key] = String(flat[`${KEYS[key]}${i + 1}`] ?? '');
    return row;
  });
  return { rows, message: String(flat.message ?? '') };
}

export function toFlat(frame: BoardFrame): Values {
  const flat: Values = { message: frame.message };
  frame.rows.forEach((row, i) => {
    for (const key of Object.keys(KEYS) as (keyof BoardRow)[]) flat[`${KEYS[key]}${i + 1}`] = row[key];
  });
  return flat;
}

const selection = (options: Values): SelectionPolicy => ({
  events: options.mode === 'arrivals' ? 'arrivals' : 'departures',
  platforms: 'any',
  portions: 'merge',
  sortBy: 'scheduled',
  keepAfterMs: 60_000,
  includeCancelled: true,
  window: { size: ROWS, mode: 'top', dwellMs: 0 },
});

export const aegVestibulo: ReplicaDef = {
  id: 'aeg-vestibulo',
  viewBox: { width: WIDTH, height: HEIGHT },
  reads: ['services'],
  needs: { services: ROWS, calls: false },
  options: optionsSchema,
  frame: frameSchema,
  selection,
  sourceDefaults: { demo: { network: 'long-distance' }, adif: { traffic: 'RL' } },
  load: async () => (await import('./index')).default,
};
