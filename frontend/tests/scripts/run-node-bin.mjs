// Executa um binário de pacote (vitest, cypress) a partir da pasta frontend,
// garantindo que a letra do drive esteja em maiúscula no Windows. Sem isso, um
// terminal aberto em "c:\..." faz o Vitest carregar módulos duas vezes.
//
// Uso: node tests/scripts/run-node-bin.mjs <pacote> [args...]
import { spawn } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const [pkg, ...args] = process.argv.slice(2);

const bins = {
  vitest: 'vitest/vitest.mjs',
  cypress: 'cypress/bin/cypress',
};

if (!pkg || !bins[pkg]) {
  console.error(`Uso: node tests/scripts/run-node-bin.mjs <${Object.keys(bins).join('|')}> [args...]`);
  process.exit(1);
}

const frontendDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..').replace(/^[a-z]:/, (drive) => drive.toUpperCase());

const env = { ...process.env };
// O Electron do Cypress não abre se essa variável vier herdada do VS Code.
delete env.ELECTRON_RUN_AS_NODE;

const binPath = path.join(frontendDir, 'node_modules', bins[pkg]);
const child = spawn(process.execPath, [binPath, ...args], { cwd: frontendDir, env, stdio: 'inherit' });

child.on('exit', (code, signal) => {
  if (signal) {
    process.kill(process.pid, signal);
    return;
  }
  process.exit(code ?? 1);
});
