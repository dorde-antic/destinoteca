import type { SelectionPolicy } from '../../model';
import type { Field, ParamSchema, Values } from '../../params';
import { AMBER, GREEN, RED } from '../mp-electronics-adif/def';
import type { ReplicaDef } from '../types';
import { CELLS, HEIGHT, ROWS, WIDTH } from './geometry';
import type { Face, Mode, Regional } from './labels';

/**
 * The LED departure board of the Madrid-Barcelona high-speed line, as at
 * Lleida Pirineus: seven rows of five LED panels (time, destination, train,
 * platform, remarks), a row of notices across the whole width and a digital
 * clock in the header. The same unit has worn two faces: a white one, and
 * later ADIF's.
 */
export interface AveRow {
  time: string;
  place: string;
  /** The product on the left, the number on the right: "AVE 3123", "R  15624". */
  train: string;
  platform: string;
  remarks: string;
}

export interface AveFrame {
  rows: AveRow[];
  /** The row of notices. */
  wide: string;
  /** Station time, for the clock. */
  clock?: number;
  zone?: string;
  [key: string]: unknown;
}

export interface AveOptions {
  face: Face;
  mode: Mode;
  regional: Regional;
  clock: boolean;
  remarksEn: string;
  color: string;
  wideColor: string;
  wideScroll: boolean;
  wideSpeed: number;
  wideIdle: string;
  deadOn: number;
  deadOff: number;
  deadRows: number;
  deadSeed: number;
  [key: string]: unknown;
}

const colorChoices = [
  { value: AMBER, label: 'adif.color.amber' },
  { value: GREEN, label: 'adif.color.green' },
  { value: RED, label: 'adif.color.red' },
];

export const optionsSchema: ParamSchema = {
  groups: [
    { id: 'board', label: 'adif.group.board' },
    { id: 'look', label: 'adif.group.look' },
    { id: 'defects', label: 'adif.group.defects' },
  ],
  fields: [
    {
      key: 'face', urlKey: 'cara', type: 'select', label: 'ave.mp.opt.face', help: 'ave.mp.opt.face.help', default: 'white', group: 'board',
      choices: [{ value: 'white', label: 'ave.mp.face.white' }, { value: 'adif', label: 'ave.mp.face.adif' }],
    },
    {
      key: 'mode', urlKey: 'modo', type: 'select', label: 'adif.opt.mode', default: 'departures', group: 'board',
      choices: [{ value: 'departures', label: 'adif.mode.departures' }, { value: 'arrivals', label: 'adif.mode.arrivals' }],
    },
    {
      key: 'regional', urlKey: 'lengua', type: 'select', label: 'adif.opt.regional', help: 'ave.mp.opt.regional.help', default: 'ca', group: 'board',
      choices: [{ value: '', label: 'adif.regional.none' }, { value: 'ca', label: 'adif.regional.ca' }],
    },
    { key: 'clock', urlKey: 'reloj', type: 'boolean', label: 'ave.mp.opt.clock', help: 'ave.mp.opt.clock.help', default: true, group: 'board' },
    {
      key: 'remarksEn', urlKey: 'obs', type: 'select', label: 'adif.opt.remarksEn', default: 'OBSERVATIONS', group: 'look', literal: true,
      choices: [{ value: 'OBSERVATIONS', label: 'OBSERVATIONS' }, { value: 'REMARKS', label: 'REMARKS' }],
    },
    { key: 'color', type: 'color', label: 'adif.opt.color', default: AMBER, group: 'look', choices: colorChoices },
    { key: 'wideColor', urlKey: 'colorfila', type: 'color', label: 'adif.opt.wideColor', default: RED, group: 'look', choices: colorChoices },
    { key: 'wideScroll', urlKey: 'scroll', type: 'boolean', label: 'adif.opt.wideScroll', default: true, group: 'look' },
    { key: 'wideSpeed', urlKey: 'speed', type: 'range', label: 'adif.opt.wideSpeed', default: 24, min: 4, max: 60, step: 1, unit: 'col/s', group: 'look' },
    { key: 'wideIdle', urlKey: 'idle', type: 'text', label: 'adif.opt.wideIdle', help: 'adif.opt.wideIdle.help', default: '', group: 'look' },
    { type: 'switch', key: 'deadPixels', label: 'adif.opt.deadPixels', controls: ['deadOn', 'deadOff', 'deadRows'], on: { deadOn: 0, deadOff: 1, deadRows: 3 }, group: 'defects' },
    { key: 'deadOn', urlKey: 'deadon', type: 'range', label: 'adif.opt.deadOn', default: 0, min: 0, max: 10, step: 0.5, unit: '%', group: 'defects' },
    { key: 'deadOff', urlKey: 'deadoff', type: 'range', label: 'adif.opt.deadOff', default: 0, min: 0, max: 20, step: 0.5, unit: '%', group: 'defects' },
    { key: 'deadRows', urlKey: 'deadrows', type: 'range', label: 'adif.opt.deadRows', help: 'adif.opt.deadRows.help', default: 0, min: 0, max: 20, step: 1, unit: '%', group: 'defects' },
    { key: 'deadSeed', urlKey: 'deadseed', type: 'number', label: 'adif.opt.deadSeed', default: 1, min: 0, max: 0xffffffff, group: 'defects', hidden: true, shuffle: true },
  ],
};

/** The example in the free-text form: the board at Lleida in 2006, still with its white face. */
const EXAMPLE: AveRow[] = [
  { time: '10:20', place: 'BARCELONA-ESTACION', train: 'ALVIA', platform: '2', remarks: 'ALTARIA' },
  { time: '10:30', place: 'BALAGUER', train: 'REGIONAL', platform: '4', remarks: 'TREN FGC' },
  { time: '11:00', place: 'POBLA DE SEGUR', train: 'CHARTER', platform: '6', remarks: 'TREN DE VAPOR' },
  { time: '11:32', place: 'MADRID-ATOCHA', train: 'ALVIA', platform: '2', remarks: 'ALVIA' },
  { time: '12:40', place: 'BARCELONA-ESTACION', train: 'ALVIA', platform: '2', remarks: 'ALVIA' },
  { time: '12:40', place: 'MADRID-PUERTA DE A', train: 'AVE', platform: '1', remarks: 'AVE 9874' },
  { time: '13:10', place: 'BARCELONA SAN ANDR', train: 'REGIONAL', platform: '', remarks: 'VIA REUS/TGNA' },
];

const KEYS: Record<keyof AveRow, string> = { time: 'h', place: 'd', train: 't', platform: 'v', remarks: 'o' };
const MAX: Record<keyof AveRow, number> = { ...CELLS };

export const frameSchema: ParamSchema = {
  fields: [
    ...EXAMPLE.flatMap((row, i): Field[] =>
      (Object.keys(KEYS) as (keyof AveRow)[]).map((key) => ({
        key: `${KEYS[key]}${i + 1}`,
        type: 'text',
        label: `adif.frame.${key}`,
        default: row[key],
        maxLength: MAX[key],
        group: `row${i + 1}`,
      })),
    ),
    { key: 'wide', urlKey: 'fila', type: 'text', label: 'adif.frame.wide', default: 'ADIF LES DESEA UN FELIZ VIAJE. LES RECORDAMOS QUE ...' },
  ],
  groups: EXAMPLE.map((_, i) => ({ id: `row${i + 1}`, label: `adif.frame.row${i + 1}`, layout: 'row' as const })),
};

/** Frames cross the replica's boundary flat (h1, d1, t1, v1, o1, h2...), as a form and a URL hold them. */
export function fromFlat(flat: Values): AveFrame {
  const rows = Array.from({ length: ROWS }, (_, i) => {
    const row = {} as AveRow;
    for (const key of Object.keys(KEYS) as (keyof AveRow)[]) row[key] = String(flat[`${KEYS[key]}${i + 1}`] ?? '');
    return row;
  });
  return {
    rows,
    wide: String(flat.wide ?? ''),
    clock: typeof flat.clock === 'number' ? flat.clock : undefined,
    zone: typeof flat.zone === 'string' ? flat.zone : undefined,
  };
}

export function toFlat(frame: AveFrame): Values {
  const flat: Values = { wide: frame.wide };
  frame.rows.forEach((row, i) => {
    for (const key of Object.keys(KEYS) as (keyof AveRow)[]) flat[`${KEYS[key]}${i + 1}`] = row[key];
  });
  if (frame.clock !== undefined) flat.clock = frame.clock;
  if (frame.zone !== undefined) flat.zone = frame.zone;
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

export const mpElectronicsAveMadridBarcelona: ReplicaDef = {
  id: 'mp-electronics-ave-madrid-barcelona',
  viewBox: { width: WIDTH, height: HEIGHT },
  reads: ['services', 'time'],
  needs: { services: ROWS, calls: false },
  options: optionsSchema,
  frame: frameSchema,
  selection,
  sourceDefaults: { demo: { network: 'long-distance' }, adif: { traffic: 'RL' } },
  load: async () => (await import('./index')).default,
};
