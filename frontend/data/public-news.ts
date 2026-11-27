export interface PublicNewsItem {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string[];
  date: string;
  image: string;
  category: string;
}

export const publicNews: PublicNewsItem[] = [
  {
    id: 'n1',
    slug: 'campanha-de-vacinacao-contra-a-gripe',
    title: 'Campanha de vacinação contra a gripe',
    excerpt: 'Vacinação em todas as ESFs entre 10 e 20 de abril. Procure a sua unidade de referência.',
    content: [
      'A campanha de vacinação contra a gripe estará disponível nas unidades de referência entre os dias 10 e 20 de abril.',
      'Para receber a vacina, procure a sua unidade de referência e leve um documento de identificação. Informações complementares sobre horários e públicos atendidos devem ser confirmadas diretamente com a rede municipal de saúde.',
    ],
    date: '10/04/2026',
    image: '/images/news/vacina.jpg',
    category: 'Vacinação',
  },
  {
    id: 'n2',
    slug: 'nova-rotina-de-entrega-de-medicamentos',
    title: 'Nova rotina de entrega de medicamentos',
    excerpt: 'A partir da próxima semana, medicamentos de uso contínuo terão retirada agendada.',
    content: [
      'A retirada de medicamentos de uso contínuo passará a utilizar uma rotina de agendamento a partir da próxima semana.',
      'As orientações completas sobre locais, horários e documentação necessária serão informadas pelos serviços responsáveis. Antes de se deslocar, confirme as informações com a unidade de atendimento.',
    ],
    date: '05/04/2026',
    image: '/images/news/medicamento.jpg',
    category: 'Medicamentos',
  },
  {
    id: 'n3',
    slug: 'cuidados-importantes-nos-dias-mais-quentes',
    title: 'Cuidados importantes nos dias mais quentes',
    excerpt: 'Confira orientações para proteger crianças e idosos durante períodos de calor intenso.',
    content: [
      'Períodos de calor intenso exigem atenção especial com crianças, pessoas idosas e outros grupos mais sensíveis às altas temperaturas.',
      'Manter a hidratação, evitar exposição prolongada ao sol e procurar ambientes ventilados são cuidados importantes. Em caso de mal-estar ou sinais de agravamento, procure orientação de um serviço de saúde.',
    ],
    date: '01/04/2026',
    image: '/images/news/calor.jpg',
    category: 'Prevenção',
  },
];

export function findPublicNewsBySlug(slug: string) {
  return publicNews.find((item) => item.slug === slug);
}
