import type { ReplicaImpl } from '../types';
import type { AegSmallFrame } from './def';
import { blank, present } from './presenter';
import { mount, renderToString } from './render';

const impl: ReplicaImpl<AegSmallFrame> = {
  present,
  blank: () => blank(),
  renderToString: (frame) => renderToString(frame),
  mount: (host) => mount(host),
};

export default impl as unknown as ReplicaImpl;
