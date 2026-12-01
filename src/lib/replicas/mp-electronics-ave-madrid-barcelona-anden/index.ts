import type { Values } from '../../params';
import type { Frame, ReplicaImpl } from '../types';
import type { AveAndenFrame, AveAndenOptions } from './def';
import { blank, present } from './presenter';
import { mount, renderToString } from './render';

const options = (values: Values) => values as AveAndenOptions;
const frameOf = (values: Frame): AveAndenFrame => ({
  time: String(values.time ?? ''),
  train: String(values.train ?? ''),
  destination: String(values.destination ?? ''),
  line: String(values.line ?? ''),
  platform: String(values.platform ?? ''),
  clock: typeof values.clock === 'number' ? values.clock : undefined,
  zone: typeof values.zone === 'string' ? values.zone : undefined,
});
const flat = (frame: AveAndenFrame): Frame => Object.fromEntries(Object.entries(frame).filter(([, value]) => value !== undefined)) as Frame;

const impl: ReplicaImpl = {
  present: (view, values) => flat(present(view, options(values))),
  blank: (view, values) => flat(blank(view, options(values))),
  renderToString: (frame, values) => renderToString(frameOf(frame), options(values)),
  mount(host, values, env) {
    const mounted = mount(host, options(values), env);
    return {
      setFrame: (frame: Frame) => mounted.setFrame(frameOf(frame)),
      setOptions: (next: Values) => mounted.setOptions(options(next)),
      destroy: () => mounted.destroy(),
    };
  },
};

export default impl;
