import { spawn, execSync } from 'child_process';
import { writeFileSync } from 'fs';
import { join } from 'path';

export default async function globalSetup() {
  killProcessOnPort(3000);

  const server = spawn('node_modules/.bin/tsx', ['src/server.ts'], {
    stdio: 'ignore',
    detached: true,
  });
  server.unref();
  writeFileSync(join(process.cwd(), '.e2e-server.pid'), String(server.pid));
  await waitForServer('http://localhost:3000/greeting');
}

function killProcessOnPort(port) {
  try {
    const pid = parseInt(execSync(`lsof -ti :${port}`).toString().trim());
    if (pid) process.kill(pid);
  } catch {
    // no process on port, nothing to do
  }
}

async function waitForServer(url, retries = 20, delay = 250) {
  for (let i = 0; i < retries; i++) {
    try {
      const res = await fetch(url);
      if (res.ok) return;
    } catch {
      await new Promise(resolve => setTimeout(resolve, delay));
    }
  }
  throw new Error(`Server did not start at ${url}`);
}
