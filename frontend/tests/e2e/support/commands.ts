/// <reference types="cypress" />

declare global {
  // Cypress expõe os comandos personalizados pelo namespace global.
  // oxlint-disable-next-line typescript/no-namespace
  namespace Cypress {
    interface Chainable {
      /** Clica em um link da navegação principal (desktop) pelo texto. */
      navigateTo(label: string): Chainable<void>;
      /** Verifica que a página não tem rolagem horizontal. */
      shouldNotScrollHorizontally(): Chainable<void>;
    }
  }
}

Cypress.Commands.add('navigateTo', (label: string) => {
  cy.get('nav[aria-label="Navegação principal"]').contains('a', label).click();
});

Cypress.Commands.add('shouldNotScrollHorizontally', () => {
  cy.document().then((doc) => {
    expect(doc.documentElement.scrollWidth, 'largura do conteúdo').to.be.lte(doc.documentElement.clientWidth + 1);
  });
});

export {};
