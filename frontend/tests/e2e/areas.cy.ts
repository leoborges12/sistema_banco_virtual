/// <reference types="cypress" />

import { areas, desktop, externalLinks } from './support/helpers';

describe('Áreas do portal', () => {
  beforeEach(desktop);

  for (const area of areas) {
    it(`/${area.slug} mostra título e conteúdos`, () => {
      cy.visit(`/${area.slug}`);
      cy.contains('h1', area.title).should('be.visible');
      cy.contains('h2', 'Sobre esta área').should('be.visible');
      for (const topic of area.topics) {
        cy.get('section[aria-labelledby="contents-title"]').contains(topic).should('be.visible');
      }
      cy.contains('Conteúdo em preparação').should('be.visible');
    });
  }

  it('volta para a página inicial pelo link da área', () => {
    cy.visit('/documentacao');
    cy.contains('a', 'Página inicial').click();
    cy.location('pathname').should('eq', '/');
  });

  it('Links Úteis abre portais oficiais em nova aba', () => {
    cy.visit('/links-uteis');
    for (const link of externalLinks) {
      cy.contains('a', link.label).should('have.attr', 'href', link.href).and('have.attr', 'target', '_blank').and('have.attr', 'rel', 'noreferrer');
    }
  });

  it('tópicos sem página ainda não são links', () => {
    cy.visit('/unidades-de-saude');
    cy.contains('Locais de exames').closest('a').should('not.exist');
    cy.contains('Localizar a ESF pelo endereço').closest('a').should('have.attr', 'href', '/unidades-de-saude/esf');
  });

  it('mostra 404 para área inexistente', () => {
    cy.request({ url: '/area-que-nao-existe', failOnStatusCode: false }).its('status').should('eq', 404);
    cy.visit('/area-que-nao-existe', { failOnStatusCode: false });
    cy.contains('404').should('be.visible');
  });
});

describe('Páginas institucionais', () => {
  beforeEach(desktop);

  it('Acesso informa que o login ainda não está disponível', () => {
    cy.visit('/acesso');
    cy.contains('h1', 'Acesso').should('be.visible');
    cy.contains('ainda não requer login').should('be.visible');
    cy.get('input[type="password"]').should('not.exist');
    cy.contains('a', 'Voltar ao início').click();
    cy.location('pathname').should('eq', '/');
  });

  it('Sobre o portal leva às unidades de saúde', () => {
    cy.visit('/sobre-o-portal');
    cy.contains('a', 'Conheça as unidades de saúde').click();
    cy.location('pathname').should('eq', '/unidades-de-saude');
  });
});

describe('Rotas antigas', () => {
  beforeEach(desktop);

  for (const [from, to] of [
    ['/mapeamento', '/unidades-de-saude'],
    ['/locais-de-exames', '/unidades-de-saude'],
    ['/mapeamento/esf', '/unidades-de-saude/esf'],
  ]) {
    it(`${from} redireciona para ${to}`, () => {
      cy.visit(from);
      cy.location('pathname').should('eq', to);
    });
  }
});
