export type HealthUnitValidationStatus = 'pending';

export interface HealthUnit {
  id: string;
  slug: string;
  legacySlug: string;
  name: string;
  type: string;
  detailsAvailable: boolean;
  address: string | null;
  neighborhood: string | null;
  serviceDays: string | null;
  openingHours: string | null;
  services: string[];
  documents: string[];
  schedulingInstructions: string | null;
  contact: string | null;
  location: string | null;
  specialNotes: string[];
  validationStatus: HealthUnitValidationStatus;
}

const ESF_SERVICE_DAYS = 'Segunda a sexta-feira';
const ESF_OPENING_HOURS = 'Das 7h às 12h e das 13h às 17h';
const ESF_DOCUMENTS = ['Cartão do SUS', 'Cartão da Família'];
const ESF_SCHEDULING =
  'As consultas são marcadas na própria unidade, conforme a distribuição diária de fichas.';
const COMMON_ESF_SERVICES = [
  'Clínica geral',
  'Enfermagem',
  'Odontologia básica',
  'Pré-natal',
  'Vacinação',
  'Encaminhamentos',
];

function createEsf(
  unit: Pick<HealthUnit, 'id' | 'slug' | 'legacySlug' | 'name' | 'address' | 'neighborhood'> &
    Partial<Pick<HealthUnit, 'services' | 'specialNotes'>>,
): HealthUnit {
  return {
    ...unit,
    type: 'Estratégia Saúde da Família (ESF)',
    detailsAvailable: true,
    serviceDays: ESF_SERVICE_DAYS,
    openingHours: ESF_OPENING_HOURS,
    services: unit.services ?? COMMON_ESF_SERVICES,
    documents: ESF_DOCUMENTS,
    schedulingInstructions: ESF_SCHEDULING,
    contact: null,
    location: unit.address,
    specialNotes: unit.specialNotes ?? [],
    validationStatus: 'pending',
  };
}

// Dados iniciais extraídos do documento de referência do projeto. Endereços,
// horários, serviços e nomenclaturas ainda dependem de validação institucional.
export const healthUnits: HealthUnit[] = [
  createEsf({
    id: 'esf-enio-sayago',
    slug: 'esf-enio-sayago',
    legacySlug: 'usf-1',
    name: 'ESF Ênio Sayago',
    address: 'Rua Rodrigues Lima, 1301 — Ênio Sayago, Itaqui/RS',
    neighborhood: 'Ênio Sayago',
  }),
  createEsf({
    id: 'esf-jose-da-luz',
    slug: 'esf-jose-da-luz',
    legacySlug: 'usf-2',
    name: 'ESF José da Luz',
    address: 'Rua José Antão de Farias, 510 — José Gonçalves da Luz, Itaqui/RS',
    neighborhood: 'José Gonçalves da Luz',
  }),
  createEsf({
    id: 'esf-promorar',
    slug: 'esf-promorar',
    legacySlug: 'usf-3',
    name: 'ESF Promorar',
    address: 'Avenida América, 100 — Promorar, Itaqui/RS',
    neighborhood: 'Promorar',
  }),
  createEsf({
    id: 'esf-rio-uruguai',
    slug: 'esf-rio-uruguai',
    legacySlug: 'usf-4',
    name: 'ESF Rio Uruguai',
    address: 'Rua Rafael Pinto Bandeira, 379 — Cerrinho Dois Umbus, Itaqui/RS',
    neighborhood: 'Cerrinho Dois Umbus',
  }),
  createEsf({
    id: 'esf-vila-nova',
    slug: 'esf-vila-nova',
    legacySlug: 'usf-5',
    name: 'ESF Vila Nova',
    address: 'Rua Thomas Sanchotene, 49 — Vila Sanchotene, Itaqui/RS',
    neighborhood: 'Vila Sanchotene',
  }),
  createEsf({
    id: 'esf-dr-ayub-cohab',
    slug: 'esf-dr-ayub-cohab',
    legacySlug: 'usf-6',
    name: 'ESF Dr. Ayub / Cohab',
    address: 'Rua Cel. Assunção, 1092 — Dr. Ayub, Itaqui/RS',
    neighborhood: 'Dr. Ayub',
    services: [
      'Serviços básicos da Estratégia Saúde da Família',
      'Agendamento de próteses dentárias pelo programa Brasil Sorridente',
    ],
    specialNotes: [
      'O agendamento de próteses dentárias ocorre de segunda a sexta-feira, das 8h às 12h e das 13h às 17h, mediante encaminhamento da unidade do bairro.',
    ],
  }),
  {
    id: 'centro-de-saude',
    slug: 'centro-de-saude',
    legacySlug: 'usf-7',
    name: 'Centro de Saúde',
    type: 'Unidade de atendimento da rede de Atenção Primária',
    detailsAvailable: true,
    address: 'Rua Independência, 769 — Itaqui/RS',
    neighborhood: null,
    serviceDays: null,
    openingHours: null,
    services: [],
    documents: [],
    schedulingInstructions: null,
    contact: null,
    location: 'Rua Independência, 769 — Itaqui/RS',
    specialNotes: [
      'O documento também menciona outro estabelecimento denominado Centro de Saúde na Rua Independência, 806, com telefone (55) 3432-1141. Os dois registros não foram unificados e a divergência aguarda validação institucional.',
    ],
    validationStatus: 'pending',
  },
];

export function findHealthUnitBySlug(slug: string) {
  return healthUnits.find(
    (unit) => unit.slug === slug || unit.legacySlug === slug,
  );
}
