/// <reference types="cypress" />

import { desktop, mobile, navigation } from './support/helpers';

describe('Navegação', () => {
  describe('desktop', () => {
    beforeEach(desktop);

    it('mostra o menu principal e esconde o menu móvel', () => {
      cy.visit('/');
      cy.get('nav[aria-label="Navegação principal"]').should('be.visible');
      cy.get('header details').should('not.be.visible');
    });

    for (const item of navigation) {
      it(`menu "${item.label}" abre ${item.path}`, () => {
        cy.visit(item.path === '/' ? '/documentacao' : '/');
        cy.navigateTo(item.label);
        cy.location('pathname').should('eq', item.path);
        cy.get('main').should('be.visible');
      });
    }

    it('logotipo volta para a página inicial', () => {
      cy.visit('/links-uteis');
      cy.get('a[aria-label="Portal de Saúde — página inicial"]').click();
      cy.location('pathname').should('eq', '/');
    });

    it('rodapé leva para a documentação', () => {
      cy.visit('/');
      cy.get('footer').contains('a', 'Acessar documentação').click();
      cy.location('pathname').should('eq', '/documentacao');
    });
  });

  describe('celular', () => {
    beforeEach(mobile);

    it('abre o menu móvel e navega', () => {
      cy.visit('/');
      cy.get('nav[aria-label="Navegação principal"]').should('not.be.visible');
      cy.get('header details').should('not.have.attr', 'open');

      cy.get('header summary').click();
      cy.get('header details').should('have.attr', 'open');
      cy.get('nav[aria-label="Navegação móvel"]').should('be.visible').contains('a', 'Notícias').click();
      cy.location('pathname').should('eq', '/noticias');
    });

    it('mostra todos os itens no menu móvel', () => {
      cy.visit('/');
      cy.get('header summary').click();
      for (const item of navigation) {
        cy.get('nav[aria-label="Navegação móvel"]').contains('a', item.label).should('be.visible').and('have.attr', 'href', item.path);
      }
    });

    for (const path of ['/', '/unidades-de-saude', '/unidades-de-saude/esf', '/noticias', '/links-uteis', '/acesso', '/sobre-o-portal']) {
      it(`${path} não tem rolagem horizontal`, () => {
        cy.visit(path);
        cy.shouldNotScrollHorizontally();
      });
    }
  });
});
