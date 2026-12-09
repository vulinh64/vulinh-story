import { spawn } from 'node:child_process';
import { resolve } from 'node:path';

const vinextCli = resolve('node_modules/vinext/dist/cli.js');
const child = spawn(process.execPath, [vinextCli, 'dev', ...process.argv.slice(2)], {
  stdio: 'inherit',
  windowsHide: false,
});

let shuttingDown = false;

function shutdown() {
  if (shuttingDown) return;
  shuttingDown = true;
  if (child.exitCode === null) child.kill();
}

process.on('SIGINT', shutdown);
process.on('SIGTERM', shutdown);

child.once('exit', (code, signal) => {
  if (signal) {
    process.exitCode = 0;
  } else {
    process.exitCode = code ?? 1;
  }
});
