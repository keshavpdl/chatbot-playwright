import { Before, After, BeforeAll, AfterAll } from '@cucumber/cucumber';
import { chromium, Browser, Page, BrowserContext } from '@playwright/test';
import fs from 'fs/promises';
import path from 'path';
import { exec } from 'child_process';
import { promisify } from 'util';
import { ENV } from '../../configs/env/env.helper';
import { logger } from '../commons/logger';
import { generate } from 'multiple-cucumber-html-reporter';

const execAsync = promisify(exec);

let browser: Browser;
let context: BrowserContext;
export let page: Page;

// Artifact folders
const SCREENSHOT_DIR = path.join(process.cwd(), 'screenshots');
const VIDEO_DIR = path.join(process.cwd(), 'videos');
const LOG_DIR = path.join(process.cwd(), 'logs');

// Helper to clean folder
async function clearFolder(dir: string) {
  try {
    await fs.rm(dir, { recursive: true, force: true });
  } catch (e) {
    console.warn(`Could not delete folder ${dir}: ${(e as Error).message}`);
  }
  await fs.mkdir(dir, { recursive: true });
}

// Helper to convert WebM to MP4
async function convertWebmToMp4(webmPath: string, mp4Path: string) {
  try {
    await execAsync(`ffmpeg -y -i "${webmPath}" -c:v libx264 -preset fast -pix_fmt yuv420p "${mp4Path}"`);
    await fs.unlink(webmPath); // delete original webm
    logger.info(`Video converted to MP4: ${mp4Path}`);
  } catch (err) {
    logger.error(`Video conversion failed: ${(err as Error).message}`);
  }
}

// Before all scenarios
BeforeAll(async () => {
  await Promise.all([
    clearFolder(SCREENSHOT_DIR),
    clearFolder(VIDEO_DIR),
    clearFolder(LOG_DIR)
  ]);
  logger.info('Artifact folders cleared before test run');
});

// Launch browser before each scenario
Before({ timeout: 30000 }, async () => {
  browser = await chromium.launch({ headless: ENV.headless });
  context = await browser.newContext({
    recordVideo: { dir: VIDEO_DIR, size: { width: 1024, height: 768 } }
  });
  page = await context.newPage();
});

// After each scenario
After({ timeout: 30000 }, async function (scenario) {
  try {
    const timestamp = Date.now();

    // Screenshot for failed scenarios
    if (scenario.result?.status === 'FAILED') {
      const screenshotPath = path.join(SCREENSHOT_DIR, `screenshot-${timestamp}.png`);
      await page.screenshot({ path: screenshotPath });
      logger.error(`Screenshot saved: ${screenshotPath}`);
    }

    // Close browser
    if (page && !page.isClosed()) await page.close();
    if (context) await context.close();
    if (browser) await browser.close();

    // Convert recorded videos to MP4
    const videoFiles = await fs.readdir(VIDEO_DIR);
    for (const file of videoFiles.filter(f => f.endsWith('.webm'))) {
      const webmPath = path.join(VIDEO_DIR, file);
      const mp4Path = path.join(VIDEO_DIR, file.replace('.webm', '.mp4'));
      await convertWebmToMp4(webmPath, mp4Path);
    }

  } catch (err) {
    logger.error(`Error in After hook: ${(err as Error).message}`);
    if (browser) await browser.close();
  }
});

AfterAll(async () => {
  try {
    const jsonReportPath = path.join(process.cwd(), 'reports/report.json');
    const htmlReportDir = path.join(process.cwd(), 'reports/html');

    // Check if JSON report exists
    try {
      await fs.access(jsonReportPath);
    } catch {
      logger.warn('No JSON report found, skipping HTML report generation.');
      return;
    }

    generate({
      jsonDir: path.dirname(jsonReportPath),
      reportPath: htmlReportDir,
      metadata: {
        browser: {
          name: 'chromium',
          version: 'latest',
        },
        device: 'Local test machine',
        platform: {
          name: process.platform,
          version: process.version,
        },
      },
      customData: {
        title: 'Run Info',
        data: [
          { label: 'Project', value: 'Palm Mind Chatbot' },
          { label: 'Release', value: '1.0.0' },
          { label: 'Execution Start Time', value: new Date().toLocaleString() },
        ],
      },
    });

    logger.info(`HTML report generated at ${htmlReportDir}`);
    
    // Delete JSON report after successful HTML generation
    await fs.unlink(jsonReportPath);
    logger.info('report.json deleted after HTML report generation');
  } catch (err) {
    logger.error(`Failed to generate HTML report: ${(err as Error).message}`);
  }
});


