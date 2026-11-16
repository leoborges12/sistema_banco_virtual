/// <reference types="cypress" />

// Dados esperados na interface. Mantidos aqui (e não importados de
// data/portal-areas.ts) para que o E2E perceba mudanças acidentais no conteúdo.

export type Area = {
  slug: string;
  title: string;
  topics: string[];
};

export const areas: Area[] = [
  { slug: 'unidades-de-saude', title: 'Unidades de Saúde', topics: ['Localizar a ESF pelo endereço', 'Locais de exames'] },
  { slug: 'informacoes-de-saude', title: 'Informações sobre doenças', topics: ['Informações sobre doenças', 'Exames preventivos', 'Materiais educativos'] },
  { slug: 'documentacao', title: 'Documentação', topics: ['Documentos', 'Guias e manuais', 'Formulários'] },
  { slug: 'links-uteis', title: 'Links Úteis', topics: ['Ministério da Saúde', 'Secretaria da Saúde do Rio Grande do Sul', 'Prefeitura de Itaqui'] },
];

export const navigation = [
  { label: 'Início', path: '/' },
  { label: 'Unidades de Saúde', path: '/unidades-de-saude' },
  { label: 'Informações de saúde', path: '/informacoes-de-saude' },
  { label: 'Documentação', path: '/documentacao' },
  { label: 'Notícias', path: '/noticias' },
  { label: 'Links Úteis', path: '/links-uteis' },
  { label: 'Acesso', path: '/acesso' },
];

export const externalLinks = [
  { label: 'Ministério da Saúde', href: 'https://www.gov.br/saude' },
  { label: 'Secretaria da Saúde do Rio Grande do Sul', href: 'https://saude.rs.gov.br' },
  { label: 'Prefeitura de Itaqui', href: 'https://www.itaqui.rs.gov.br' },
];

export const news = ['Campanha de vacinação contra a gripe', 'Nova rotina de entrega de medicamentos', 'Atenção: cuidados com o calor'];

export const desktop = () => cy.viewport(1366, 768);
export const mobile = () => cy.viewport(375, 812);

/** Verifica que todas as imagens visíveis da página carregaram. */
export function expectImagesLoaded() {
  cy.get('img').each(($img) => {
    cy.wrap($img).should(($el) => {
      const img = $el[0] as HTMLImageElement;
      expect(img.complete, `${img.src} terminou de carregar`).to.equal(true);
      expect(img.naturalWidth, `${img.src} não está quebrada`).to.be.greaterThan(0);
    });
  });
}
