/// <reference types="cypress" />

import type { Result } from 'axe-core';

import { desktop, mobile } from './support/helpers';

// Verificação automática de acessibilidade com o axe (regras WCAG 2.x, níveis A e AA).
// Pega cerca de 30–40% dos problemas; teclado, leitor de tela e clareza das
// mensagens continuam sendo verificados manualmente (ver docs/testes).
const pages = [
  '/',
  '/unidades-de-saude',
  '/unidades-de-saude/esf',
  '/informacoes-de-saude',
  '/documentacao',
  '/noticias',
  '/links-uteis',
  '/acesso',
  '/sobre-o-portal',
];

const wcagAA = { runOnly: { type: 'tag' as const, values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'] } };

function logViolations(violations: Result[]) {
  cy.task(
    'a11yLog',
    violations.map((violation) => ({
      regra: violation.id,
      impacto: violation.impact ?? '-',
      descricao: violation.help,
      elementos: violation.nodes.length,
      exemplo: violation.nodes[0]?.target.join(' ') ?? '-',
    })),
  );
}

// A configuração do Cypress fica em tests/, então o caminho padrão do cypress-axe
// (../node_modules) não funciona; o caminho abaixo é relativo à pasta frontend.
const injectAxe = () => cy.injectAxe({ axeCorePath: 'node_modules/axe-core/axe.min.js' });

function checkPage(path: string) {
  cy.visit(path, { failOnStatusCode: false });
  cy.get('h1').should('be.visible');
  injectAxe();
  cy.checkA11y(undefined, wcagAA, logViolations);
}

describe('Acessibilidade (axe, WCAG AA)', () => {
  beforeEach(() => {
    // Erro interno do React em modo de desenvolvimento (medição de desempenho)
    // ao renderizar a página 404; não aparece para o usuário nem em produção.
    cy.on('uncaught:exception', (error) => !error.message.includes('negative time stamp'));
  });

  describe('computador', () => {
    beforeEach(desktop);

    for (const path of pages) {
      it(`${path} não tem violações`, () => checkPage(path));
    }

    it('página 404 não tem violações', () => checkPage('/area-que-nao-existe'));
  });

  describe('celular', () => {
    beforeEach(mobile);

    it('/ com o menu móvel aberto não tem violações', () => {
      cy.visit('/');
      cy.get('header summary').click();
      injectAxe();
      cy.checkA11y(undefined, wcagAA, logViolations);
    });
  });
});
