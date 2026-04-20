import { loadConfig } from './config.js';
import { createNatsClients } from './nats.js';

async function main() {
  const config = loadConfig();
  const { nc } = await createNatsClients(config);

  const onShutdown = async () => {
    if (typeof (nc as any)?.drain === 'function') {
      await (nc as any).drain();
    }
    process.exit(0);
  };

  process.on('SIGINT', onShutdown);
  process.on('SIGTERM', onShutdown);

  // Skeleton: no HTTP server yet. This process exists to own the NATS connection.
  // Add subscriptions/publishers as we define the first bounded contexts.
  // Keep running.
  // eslint-disable-next-line no-constant-condition
  while (true) {
    await new Promise((r) => setTimeout(r, 1000));
  }
}

main().catch((err) => {
  // eslint-disable-next-line no-console
  console.error(err);
  process.exit(1);
});
