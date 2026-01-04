import fs from 'fs';
import path from 'path';

const LOG_DIR = path.join(process.cwd(), 'logs');

if (!fs.existsSync(LOG_DIR)) fs.mkdirSync(LOG_DIR, { recursive: true });

const logFile = path.join(LOG_DIR, `run-${Date.now()}.log`);

function writeLog(level: string, message: string) {
  const logLine = `[${new Date().toISOString()}] [${level.toUpperCase()}] ${message}\n`;
  fs.appendFileSync(logFile, logLine, 'utf-8');
  // console.log(logLine); // Also print to console
}

export const logger = {
  info: (msg: string) => writeLog('info', msg),
  warn: (msg: string) => writeLog('warn', msg),
  error: (msg: string) => writeLog('error', msg),
};
