// Carregado automaticamente antes de cada arquivo de teste E2E.
import './commands';
import 'cypress-axe';

beforeEach(() => {
  // O mapa do Google Maps é externo ao portal; bloqueá-lo deixa os testes
  // mais rápidos e independentes da internet.
  cy.intercept({ hostname: 'www.google.com' }, { statusCode: 200, body: '<html><body>mapa</body></html>' });
});
