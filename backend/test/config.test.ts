import { loadConfig } from '../src/config.js';

describe('loadConfig', () => {
  it('uses defaults when env vars are missing', () => {
    const cfg = loadConfig({});
    expect(cfg.NATS_URL).toBe('nats://localhost:4222');
    expect(cfg.SERVICE_NAME).toBe('backend');
  });
});
