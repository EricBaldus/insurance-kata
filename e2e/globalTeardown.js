import { readFileSync } from 'fs';
import { join } from 'path';

export default async function globalTeardown() {
  try {
    const pid = parseInt(readFileSync(join(process.cwd(), '.e2e-server.pid'), 'utf-8'));
    if (pid) process.kill(pid);
  } catch {
    // server already stopped
  }
}
