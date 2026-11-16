/// <reference types="cypress" />

import { desktop, expectImagesLoaded, news } from './support/helpers';

function activeSlide(options: { timeout?: number } = {}) {
  return cy.get('h3', options).filter((_, el) => Boolean(el.closest('.absolute.opacity-100')));
}

function expectActive(title: string, timeout?: number) {
  activeSlide(timeout ? { timeout } : {}).should('have.length', 1).and('have.text', title);
}

describe('Notícias', () => {
  beforeEach(() => {
    desktop();
    cy.visit('/noticias');
    cy.contains('h1', 'Notícias').should('be.visible');
  });

  it('lista um card para cada notícia', () => {
    cy.get('main article').should('have.length', news.length);
    for (const title of news) {
      cy.get('main article').contains('h3', title).should('be.visible');
    }
  });

  it('carrega as imagens das notícias', () => {
    expectImagesLoaded();
  });

  it('carrossel começa na primeira notícia', () => {
    expectActive(news[0]);
  });

  it('avança e volta pelos botões', () => {
    cy.contains('button', '▶').click();
    expectActive(news[1]);
    cy.contains('button', '◀').click();
    cy.contains('button', '◀').click();
    expectActive(news[2]);
  });

  it('vai direto para a notícia escolhida no indicador', () => {
    cy.get('button[aria-label="Ir para notícia 3"]').click();
    expectActive(news[2]);
    cy.get('button[aria-label="Ir para notícia 3"]').should('have.class', 'bg-turquoise');
  });

  it('troca de notícia sozinho a cada 4 segundos', () => {
    // Usa o relógio real: o intervalo só começa depois da hidratação do React.
    expectActive(news[0]);
    expectActive(news[1], 9000);
    expectActive(news[2], 9000);
  });
});
