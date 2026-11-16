/// <reference types="cypress" />

import { desktop, mobile } from './support/helpers';

// Jornada principal de quem usa o portal: sai da página inicial, encontra o
// serviço de localizar a ESF, vê o mapa e volta.
describe('Fluxo principal: localizar a ESF de referência', () => {
  function journey() {
    cy.visit('/');
    cy.get('section[aria-labelledby="quick-access-title"]').contains('a', 'Unidades de Saúde').click();

    cy.location('pathname').should('eq', '/unidades-de-saude');
    cy.contains('h1', 'Unidades de Saúde').should('be.visible');
    cy.contains('a', 'Localizar a ESF pelo endereço').click();

    cy.location('pathname').should('eq', '/unidades-de-saude/esf');
    cy.contains('h1', 'Localizar a ESF pelo endereço').should('be.visible');
    cy.contains('h2', 'Como funcionará').should('be.visible');
    cy.get('ol li').should('have.length', 3).first().should('contain.text', 'Informar o endereço completo.');
    cy.get('iframe[title="Mapa Itaqui RS"]').should('exist').and('have.attr', 'src').and('include', 'Itaqui');

    cy.contains('a', 'Voltar às unidades de saúde').click();
    cy.location('pathname').should('eq', '/unidades-de-saude');
    cy.contains('a', 'Página inicial').click();
    cy.location('pathname').should('eq', '/');
  }

  it('no computador', () => {
    desktop();
    journey();
  });

  it('no celular', () => {
    mobile();
    journey();
  });
});
