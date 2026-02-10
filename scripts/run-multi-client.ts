import { exec } from 'child_process';
import { clients } from '../configs/clients';

// CLI flags
const ENV = process.env.ENV || 'dev';
const HEADLESS = process.env.HEADLESS !== 'false';
const TAGS = process.env.TAGS || '@regression';

// clients array example
// clients = [
//   { name: 'keepme', crms: ['zoho', 'keepme'] },
//   { name: 'cedardale', crms: ['hubspot'] }
// ];

clients.forEach(clientObj => {
  const clientName = clientObj.name;

  clientObj.crms.forEach(crm => {
    const cmd = `cross-env ENV=${ENV} CLIENT=${clientName} CRM=${crm} HEADLESS=${HEADLESS} cucumber-js --tags ${TAGS}`;

    console.log(`\n🔹 Running ${TAGS} for ${clientName}/${crm} (${HEADLESS ? 'headless' : 'headed'})\n`);

    const child = exec(cmd);

    child.stdout?.pipe(process.stdout);
    child.stderr?.pipe(process.stderr);

    child.on('exit', code => {
      console.log(`\n ${clientName}/${crm} finished with exit code ${code}\n`);
    });
  });
});
