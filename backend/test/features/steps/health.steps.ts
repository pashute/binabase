import { Given, When, Then } from '@cucumber/cucumber';
import { loadConfig, type AppConfig } from '../../../src/config.js';

let config: AppConfig;

Given('no environment variables are set', function () {
  // Intentionally empty for skeleton
});

When('I load the configuration', function () {
  config = loadConfig({});
});

Then('the default NATS url is used', function () {
  if (config.NATS_URL !== 'nats://localhost:4222') {
    throw new Error('Expected default NATS_URL');
  }
});
