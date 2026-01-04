import * as dotenv from 'dotenv';
import * as path from 'path';

const client = process.env.CLIENT;

if (!client) {
  throw new Error("CLIENT not specified");
}

const envPath = path.resolve(`configs/env/.env.${client}`);

dotenv.config({ path: envPath });

export const ENV = {
  baseUrl: process.env.BASE_URL!,
  timeout: Number(process.env.TIMEOUT || 30000),
  headless: process.env.HEADLESS !== 'false'
};
