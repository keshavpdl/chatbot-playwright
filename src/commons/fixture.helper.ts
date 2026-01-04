import fs from 'fs';
import path from 'path';

const client = process.env.CLIENT;

if (!client) {
  throw new Error('CLIENT not set for fixture loading');
}

const fixturePath = path.resolve(`src/fixtures/${client}.json`);

if (!fs.existsSync(fixturePath)) {
  throw new Error(`Fixture not found for client: ${client}`);
}

export const fixture = JSON.parse(
  fs.readFileSync(fixturePath, 'utf-8')
);
