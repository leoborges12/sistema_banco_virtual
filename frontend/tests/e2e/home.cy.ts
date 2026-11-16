/// <reference types="cypress" />

import { areas, desktop, expectImagesLoaded } from './support/helpers';

describe('Página inicial', () => {
  beforeEach(() => {
    desktop();
    cy.visit('/');
  });

  it('mostra cabeçalho, título e rodapé do portal', () => {
    cy.title().should('not.be.empty');
    cy.get('header').should('be.visible');
    cy.contains('h1', 'Portal de Saúde').should('be.visible');
    cy.contains('Itaqui, Rio Grande do Sul').should('be.visible');
    cy.get('footer').should('contain.text', 'Instituição responsável: a definir');
  });

  it('carrega a foto do cabeçalho e as imagens das notícias', () => {
    cy.get('img[alt="Fachada do Theatro Prezewodowski, em Itaqui"]').should('be.visible');
    expectImagesLoaded();
  });

  it('tem um acesso rápido para cada área', () => {
    cy.get('section[aria-labelledby="quick-access-title"] a').should('have.length', 5);
    for (const area of areas) {
      cy.get('section[aria-labelledby="quick-access-title"]').contains('a', area.title).should('have.attr', 'href', `/${area.slug}`);
    }
  });

  it('abre uma área pelo acesso rápido', () => {
    cy.get('section[aria-labelledby="quick-access-title"]').contains('a', 'Documentação').click();
    cy.location('pathname').should('eq', '/documentacao');
    cy.contains('h1', 'Documentação').should('be.visible');
  });

  it('mostra as notícias principais e leva para todas as notícias', () => {
    cy.get('section[aria-labelledby="featured-news-title"] article').should('have.length', 2);
    cy.get('section[aria-labelledby="featured-news-title"]').contains('a', 'Todas').click();
    cy.location('pathname').should('eq', '/noticias');
  });

  it('leva para Sobre o portal', () => {
    cy.contains('a', 'Sobre o portal').click();
    cy.location('pathname').should('eq', '/sobre-o-portal');
    cy.contains('h1', 'Sobre o portal').should('be.visible');
  });
});
