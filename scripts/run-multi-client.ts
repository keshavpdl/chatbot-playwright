import { exec } from 'child_process';
import { clients } from '../configs/clients';

// Get HEADLESS flag from CLI (default true)
const headless = process.env.HEADLESS !== 'false';
const tag = process.env.TAGS || '@regression';

clients.forEach(client => {
  const cmd = `cross-env CLIENT=${client} HEADLESS=${headless} cucumber-js --tags ${tag}`;
  console.log(`\n🔹 Running ${tag} for ${client} (${headless ? 'headless' : 'headed'})\n`);
  const child = exec(cmd);

  child.stdout?.pipe(process.stdout);
  child.stderr?.pipe(process.stderr);

  child.on('exit', code => {
    console.log(`\n ${client} finished with exit code ${code}\n`);
  });
});
