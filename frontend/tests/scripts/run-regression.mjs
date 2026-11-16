// Suíte de regressão: roda os testes unitários (Vitest) e os E2E (Cypress).
// Se já houver um servidor em http://localhost:3000 ele é reaproveitado; senão
// o script sobe o `next dev`, espera ficar pronto e o encerra no final.
//
// Uso:
//   npm run test:regression            -> unitários + E2E completos
//   npm run test:regression -- --rapido -> unitários + só o fluxo principal
import { spawn } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const frontendDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..').replace(/^[a-z]:/, (drive) => drive.toUpperCase());
const BASE_URL = 'http://localhost:3000';
const quick = process.argv.includes('--rapido');

function run(command, args) {
  return new Promise((resolve) => {
    const child = spawn(process.execPath, [path.join(frontendDir, command), ...args], { cwd: frontendDir, stdio: 'inherit' });
    child.on('exit', (code) => resolve(code === 0));
  });
}

async function serverIsUp() {
  try {
    const response = await fetch(BASE_URL);
    return response.ok;
  } catch {
    return false;
  }
}

async function startDevServer() {
  if (await serverIsUp()) {
    console.log(`[REGRESSÃO] Usando o servidor que já está rodando em ${BASE_URL}`);
    return null;
  }

  console.log('[REGRESSÃO] Iniciando next dev...');
  const nextBin = path.join(frontendDir, 'node_modules', 'next', 'dist', 'bin', 'next');
  const server = spawn(process.execPath, [nextBin, 'dev', '-p', '3000'], { cwd: frontendDir, stdio: 'ignore' });

  for (let attempt = 0; attempt < 120; attempt += 1) {
    if (await serverIsUp()) return server;
    await new Promise((resolve) => setTimeout(resolve, 1000));
  }
  server.kill();
  throw new Error('O next dev não respondeu em 2 minutos.');
}

function stopDevServer(server) {
  if (!server) return;
  if (process.platform === 'win32') {
    spawn('taskkill', ['/pid', String(server.pid), '/T', '/F'], { stdio: 'ignore' });
  } else {
    server.kill();
  }
}

async function main() {
  /** @type {{ name: string, needsServer: boolean, args: string[] }[]} */
  const steps = [
    { name: 'Testes unitários e de componentes (Vitest)', needsServer: false, args: ['vitest', 'run', '--config', 'tests/vitest.config.ts'] },
    {
      name: quick ? 'E2E - fluxo principal (Cypress)' : 'E2E - todos os cenários (Cypress)',
      needsServer: true,
      args: ['cypress', 'run', '--config-file', 'tests/cypress.config.ts', ...(quick ? ['--spec', 'tests/e2e/fluxo_principal.cy.ts'] : [])],
    },
  ];

  /** @type {string[]} */
  const failures = [];
  let server = null;

  try {
    for (const { name, needsServer, args } of steps) {
      console.log(`\n${'='.repeat(80)}\n[REGRESSÃO] ${name}\n${'='.repeat(80)}`);
      if (needsServer) server = await startDevServer();
      const ok = await run('tests/scripts/run-node-bin.mjs', args);
      console.log(ok ? `[OK] ${name}` : `[FALHA] ${name}`);
      if (!ok) failures.push(name);
    }
  } finally {
    stopDevServer(server);
  }

  console.log(`\n${'='.repeat(80)}\n[RESUMO DA REGRESSÃO]\n${'='.repeat(80)}`);
  console.log(`Total de etapas: ${String(steps.length)}`);
  console.log(`Etapas aprovadas: ${String(steps.length - failures.length)}`);
  console.log(`Etapas reprovadas: ${String(failures.length)}`);

  if (failures.length > 0) {
    console.log('\nEtapas com falha:');
    for (const failure of failures) console.log(`- ${failure}`);
    process.exit(1);
  }

  console.log('\nSuíte de regressão aprovada com sucesso.');
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
