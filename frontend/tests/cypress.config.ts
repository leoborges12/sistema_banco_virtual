import { defineConfig } from 'cypress';

// Os caminhos abaixo são relativos à pasta frontend (raiz do projeto Cypress).
export default defineConfig({
  allowCypressEnv: false,
  video: false,
  fixturesFolder: false,
  screenshotsFolder: 'tests/e2e/screenshots',
  downloadsFolder: 'tests/e2e/downloads',

  e2e: {
    baseUrl: 'http://localhost:3000',
    specPattern: 'tests/e2e/**/*.cy.ts',
    supportFile: 'tests/e2e/support/e2e.ts',
    // O primeiro acesso a cada rota no `next dev` compila a página.
    pageLoadTimeout: 120000,
    defaultCommandTimeout: 10000,
    setupNodeEvents(on) {
      // Imprime no terminal as violações de acessibilidade encontradas pelo axe.
      on('task', {
        a11yLog(rows: Record<string, string | number>[]) {
          console.table(rows);
          return null;
        },
      });
    },
  },
});
