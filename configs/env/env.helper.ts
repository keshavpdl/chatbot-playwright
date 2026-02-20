import * as dotenv from 'dotenv';
import * as path from 'path';
import fs from 'fs';

const ENV_NAME = process.env.ENV || 'dev';
const CLIENT = process.env.CLIENT;
const CRM = process.env.CRM || 'keepme';

if (!CLIENT) throw new Error('CLIENT environment variable not specified');

const paths = [
  path.resolve(`configs/env/base.env`),
  path.resolve(`configs/env/${ENV_NAME}.env`),
  path.resolve(`configs/clients/${CLIENT}.env`),
  path.resolve(`configs/crm/${CRM}.env`)
];

// Load in order: base → env → client → CRM
paths.forEach(p => {
  if (!fs.existsSync(p)) {
    console.warn(`Env file not found: ${p}`);
    return;
  }
  dotenv.config({ path: p, override: true });
});

export const ENV = {
  env: ENV_NAME,
  client: CLIENT,
  crm: CRM,
  headless: process.env.HEADLESS !== 'true',
  baseUrl: process.env.BASE_URL!,
  email: process.env.DASHBOARD_USERNAME!,
  password: process.env.DASHBOARD_PASSWORD!,
  timeout: Number(process.env.TIMEOUT ?? 30000),
  retryAttempts: Number(process.env.RETRY_ATTEMPTS ?? 2),

  crmConfig: {
    type: process.env.CRM!,
    url: process.env.CRM_URL!,
    username: process.env.CRM_USERNAME,
    password: process.env.CRM_PASSWORD,
    apiKey: process.env.CRM_API_KEY
  }
};
