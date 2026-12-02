import { existsSync } from 'node:fs';
export const executablePath = [process.env.CHROME_PATH, '/opt/google/chrome/chrome', '/usr/bin/google-chrome', '/usr/bin/chromium', '/usr/bin/chromium-browser', '/opt/brave.com/brave/brave'].find(path => path && existsSync(path));
export const browserOptions = { ...(executablePath ? { executablePath } : {}), headless:true, args:['--no-sandbox', '--disable-dev-shm-usage'] };
