import { setDefaultTimeout } from '@cucumber/cucumber';

/**
 * Global step timeout
 * Must align with cucumber.js timeout
 */
setDefaultTimeout(90 * 1000);
