import {
  Building2,
  Clock3,
  FileCheck2,
  Info,
  MapPin,
  MapPinned,
  Phone,
  Stethoscope,
} from 'lucide-react';
import { notFound } from 'next/navigation';
import { PageHero } from '@/components/layout/page-hero';
import { PortalFooter } from '@/components/layout/portal-footer';
import { PortalHeader } from '@/components/layout/portal-header';
import { findHealthUnitBySlug, healthUnits, type HealthUnit } from '@/data/health-units';

const unavailable = 'Informação ainda não cadastrada.';

export function generateStaticParams() {
  return healthUnits.flatMap(({ slug, legacySlug }) => [
    { slug },
    { slug: legacySlug },
  ]);
}

export default async function HealthUnitPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const unit = findHealthUnitBySlug(slug);

  if (!unit) notFound();

  return unit.detailsAvailable ? <HealthUnitDetails unit={unit} /> : <HealthUnitPreparation unit={unit} />;
}

function HealthUnitDetails({ unit }: { unit: HealthUnit }) {
  const isEsf = unit.type.startsWith('Estratégia Saúde da Família');

  return (
    <PageShell
      unit={unit}
      description="Consulte as informações de atendimento apresentadas no documento de referência do projeto."
    >
      <aside className="mb-8 flex gap-4 rounded-2xl bg-teal-soft p-5 text-sm leading-6 text-muted-foreground">
        <Info className="mt-0.5 h-5 w-5 shrink-0 text-teal" />
        <p>
          Estes dados são uma referência inicial e permanecem sujeitos à validação institucional.
        </p>
      </aside>

      <div className="grid gap-5 lg:grid-cols-2">
        <InfoCard title="Identificação" icon={<Building2 className="h-6 w-6" />}>
          <dl className="space-y-4">
            <InfoRow label="Nome da unidade" value={unit.name} />
            <InfoRow label="Tipo de estabelecimento" value={unit.type} />
          </dl>
        </InfoCard>

        <InfoCard title="Endereço" icon={<MapPin className="h-6 w-6" />}>
          <dl className="space-y-4">
            <InfoRow label="Endereço informado" value={unit.address ?? unavailable} />
            <InfoRow label="Bairro ou referência" value={unit.neighborhood ?? unavailable} />
          </dl>
        </InfoCard>

        <InfoCard title="Horário de funcionamento" icon={<Clock3 className="h-6 w-6" />}>
          <dl className="space-y-4">
            <InfoRow label="Dias de atendimento" value={unit.serviceDays ?? unavailable} />
            <InfoRow label="Horário geral" value={unit.openingHours ?? unavailable} />
          </dl>
          {unit.id === 'esf-dr-ayub-cohab' && unit.specialNotes[0] && (
            <div className="mt-5 rounded-2xl bg-amber-soft p-4">
              <p className="text-sm font-bold">Agendamento de próteses dentárias</p>
              <p className="mt-1 text-sm leading-6 text-muted-foreground">{unit.specialNotes[0]}</p>
            </div>
          )}
        </InfoCard>

        <InfoCard title="Atendimentos" icon={<Stethoscope className="h-6 w-6" />}>
          <ListOrFallback
            items={unit.services}
            fallback="Atendimentos específicos ainda não informados para esta unidade."
          />
        </InfoCard>

        <InfoCard title="Orientações" icon={<FileCheck2 className="h-6 w-6" />}>
          <p className="text-sm font-bold">Documentos mencionados</p>
          <ListOrFallback
            items={unit.documents}
            fallback="Documentos necessários ainda não informados para esta unidade."
          />
          <p className="mt-5 text-sm font-bold">Agendamento</p>
          <p className="mt-2 leading-7 text-muted-foreground">
            {unit.schedulingInstructions ?? 'Orientações de agendamento ainda não informadas para esta unidade.'}
          </p>
          {isEsf && (
            <p className="mt-4 rounded-2xl bg-muted p-4 text-sm leading-6 text-muted-foreground">
              Serviços especializados são organizados por encaminhamento na rede municipal.
            </p>
          )}
        </InfoCard>

        <InfoCard title="Contato" icon={<Phone className="h-6 w-6" />}>
          <p className="leading-7 text-muted-foreground">
            {unit.contact ?? 'Contato ainda não informado.'}
          </p>
        </InfoCard>

        <div className="lg:col-span-2">
          <InfoCard title="Localização" icon={<MapPinned className="h-6 w-6" />}>
            <p className="leading-7 text-muted-foreground">
              {unit.location ?? 'Localização ainda não informada.'}
            </p>
            <p className="mt-3 text-sm leading-6 text-muted-foreground">
              O portal não exibe um ponto no mapa enquanto as coordenadas não forem validadas.
            </p>
            {unit.id === 'centro-de-saude' && unit.specialNotes[0] && (
              <div className="mt-5 rounded-2xl bg-amber-soft p-4">
                <p className="text-sm font-bold">Pendência de validação</p>
                <p className="mt-1 text-sm leading-6 text-muted-foreground">{unit.specialNotes[0]}</p>
              </div>
            )}
          </InfoCard>
        </div>
      </div>
    </PageShell>
  );
}

function HealthUnitPreparation({ unit }: { unit: HealthUnit }) {
  return (
    <PageShell unit={unit} description="Espaço reservado para uma futura unidade de saúde.">
      <div className="card-lift flex max-w-3xl gap-5 p-6 sm:p-8">
        <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-teal-soft text-teal">
          <Building2 className="h-7 w-7" />
        </span>
        <div>
          <h2 className="text-2xl font-bold">Informações em preparação</h2>
          <p className="mt-3 leading-7 text-muted-foreground">
            Este bloco permanece reservado e não representa uma unidade oficial já cadastrada.
          </p>
        </div>
      </div>
    </PageShell>
  );
}

function PageShell({ unit, description, children }: { unit: HealthUnit; description: string; children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col">
      <PortalHeader />
      <main className="flex-1">
        <PageHero
          eyebrow={unit.detailsAvailable ? unit.type : 'Unidade futura'}
          title={unit.name}
          description={description}
          backHref="/unidades-de-saude/informacoes"
          backLabel="Voltar à lista de unidades"
        />
        <section className="mx-auto max-w-7xl px-5 py-16 lg:px-8">{children}</section>
      </main>
      <PortalFooter />
    </div>
  );
}

function InfoCard({ title, icon, children }: { title: string; icon: React.ReactNode; children: React.ReactNode }) {
  return (
    <section className="card-lift h-full p-6 sm:p-7">
      <div className="flex items-center gap-4">
        <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-teal-soft text-teal">{icon}</span>
        <h2 className="text-xl font-bold">{title}</h2>
      </div>
      <div className="mt-6">{children}</div>
    </section>
  );
}

function InfoRow({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="text-sm font-bold">{label}</dt>
      <dd className="mt-1 leading-7 text-muted-foreground">{value}</dd>
    </div>
  );
}

function ListOrFallback({ items, fallback }: { items: string[]; fallback: string }) {
  if (items.length === 0) return <p className="mt-2 leading-7 text-muted-foreground">{fallback}</p>;

  return (
    <ul className="mt-2 list-disc space-y-2 pl-5 text-muted-foreground">
      {items.map((item) => <li key={item}>{item}</li>)}
    </ul>
  );
}
