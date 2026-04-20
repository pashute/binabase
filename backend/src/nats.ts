import { connect, type NatsConnection, StringCodec } from 'nats';
import type { AppConfig } from './config.js';

export type NatsClients = {
  nc: unknown;
  sc: ReturnType<typeof StringCodec>;
};

export async function createNatsClients(config: AppConfig): Promise<NatsClients> {
  const nc = await connect({
    servers: config.NATS_URL,
    name: config.SERVICE_NAME
  });

  const sc = StringCodec();

  return { nc, sc };
}
