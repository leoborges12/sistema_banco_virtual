import { Baby, Heart, HeartPulse, Salad, Stethoscope, Syringe, Smile, Venus, type LucideIcon } from 'lucide-react';

export type HealthArea = {
  id: string;
  title: string;
  description: string;
  icon: LucideIcon;
  tone: 'coral' | 'teal' | 'amber' | 'sky' | 'ink';
  topics: string[];
};

export const healthAreas: HealthArea[] = [
  { id: 'mulher', title: 'Saúde da mulher', description: 'Cuidado integral em todas as fases', icon: Venus, tone: 'coral', topics: ['Atenção integral à saúde da mulher', 'Rastreamento e prevenção', 'Acolhimento e acompanhamento'] },
  { id: 'reprodutiva', title: 'Saúde reprodutiva', description: 'Planejamento e cuidado reprodutivo', icon: Heart, tone: 'teal', topics: ['Planejamento reprodutivo', 'Contracepção', 'Prevenção de infecções sexualmente transmissíveis'] },
  { id: 'pre-natal', title: 'Pré-natal', description: 'Acompanhamento da gestação', icon: HeartPulse, tone: 'sky', topics: ['Acompanhamento da gestação', 'Exames e encaminhamentos', 'Puerpério e amamentação'] },
  { id: 'nutricao', title: 'Nutrição', description: 'Alimentação e acompanhamento', icon: Salad, tone: 'amber', topics: ['Avaliação nutricional', 'Alimentação por fase da vida', 'Acompanhamento nutricional'] },
  { id: 'odontologia', title: 'Odontologia', description: 'Saúde bucal em todas as idades', icon: Smile, tone: 'teal', topics: ['Prevenção e saúde bucal', 'Atendimento odontológico', 'Saúde bucal na gestação e na infância'] },
  { id: 'medico', title: 'Atendimento médico', description: 'Consultas e continuidade do cuidado', icon: Stethoscope, tone: 'ink', topics: ['Atenção primária', 'Acompanhamento de condições crônicas', 'Encaminhamentos e continuidade do cuidado'] },
  { id: 'vacinacao', title: 'Vacinação', description: 'Proteção para todos os públicos', icon: Syringe, tone: 'sky', topics: ['Crianças e adolescentes', 'Adultos e idosos', 'Gestantes', 'Públicos especiais'] },
  { id: 'crianca', title: 'Saúde da criança', description: 'Crescimento e desenvolvimento', icon: Baby, tone: 'coral', topics: ['Crescimento e desenvolvimento', 'Puericultura', 'Alimentação e saúde na infância'] },
];
