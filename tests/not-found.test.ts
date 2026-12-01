import { describe, expect, it } from 'vitest';
import { RAW, readConfig } from '../src/lib/player/config';
import { getReplica } from '../src/lib/replicas/registry';
import { LOST_SIGNS, lostSignQuery } from '../src/site/not-found';

describe('the signs of the 404 page', () => {
  it.each(LOST_SIGNS.map((sign) => [sign.replica, sign] as const))('%s shows its frame as typed', async (_id, sign) => {
    const def = getReplica(sign.replica);
    expect(def).toBeDefined();
    const fields = def!.frame?.fields ?? [];
    for (const [key, value] of Object.entries(sign.frame)) {
      const field = fields.find((candidate) => ((candidate as { urlKey?: string }).urlKey ?? candidate.key) === key);
      expect(field, `${sign.replica}: no frame field "${key}"`).toBeDefined();
      if (field && 'maxLength' in field && typeof field.maxLength === 'number') expect(value.length).toBeLessThanOrEqual(field.maxLength);
    }
    const config = readConfig(def!, new URLSearchParams(lostSignQuery(sign)));
    expect(config.source).toBe(RAW);
    const impl = await def!.load();
    expect(impl.renderToString(config.frame, config.options)).toContain('<svg');
  });
});
