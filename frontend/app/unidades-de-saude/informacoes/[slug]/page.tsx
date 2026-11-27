import { Building2, Clock3, MapPinned, Pill, Stethoscope } from 'lucide-react';
import { notFound } from 'next/navigation';
import { PageHero } from '@/components/layout/page-hero';
import { PortalFooter } from '@/components/layout/portal-footer';
import { PortalHeader } from '@/components/layout/portal-header';
import { findHealthUnitBySlug, healthUnits, type HealthUnit } from '@/data/health-units';

const unavailable = 'Informação ainda não cadastrada.';
const unavailablePlural = 'Informações ainda não cadastradas.';

export function generateStaticParams() {
  return healthUnits.map(({ slug }) => ({ slug }));
}

export default async function HealthUnitPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const unit = findHealthUnitBySlug(slug);

  if (!unit) notFound();

  return unit.detailsAvailable ? <HealthUnitDetails unit={unit} /> : <HealthUnitPreparation unit={unit} />;
}

function HealthUnitDetails({ unit }: { unit: HealthUnit }) {
  return (
    <PageShell
      unit={unit}
      description="Informações sobre esta Unidade de Saúde da Família."
    >
      <div className="grid gap-5 lg:grid-cols-2">
        <InfoCard title="Informações gerais" icon={<Building2 className="h-6 w-6" />}>
          <dl className="space-y-4">
            <InfoRow label="Nome da unidade" value={`${unit.name} (identificador provisório)`} />
            <InfoRow label="Endereço" value={unit.address ?? unavailable} />
            <InfoRow label="Contato" value={unit.contact ?? unavailable} />
          </dl>
        </InfoCard>

        <InfoCard title="Horário de funcionamento" icon={<Clock3 className="h-6 w-6" />}>
          <dl className="space-y-4">
            <InfoRow label="Dias de atendimento" value={unit.serviceDays ?? unavailable} />
            <InfoRow label="Horários" value={unit.openingHours ?? unavailable} />
          </dl>
        </InfoCard>

        <InfoCard title="Medicamentos" icon={<Pill className="h-6 w-6" />}>
          <ListOrFallback items={unit.medications} />
        </InfoCard>

        <InfoCard title="Serviços e exames" icon={<Stethoscope className="h-6 w-6" />}>
          <p className="text-sm font-bold">Serviços</p>
          <ListOrFallback items={unit.services} />
          <p className="mt-5 text-sm font-bold">Exames</p>
          <ListOrFallback items={unit.exams} />
        </InfoCard>

        <div className="lg:col-span-2">
          <InfoCard title="Localização" icon={<MapPinned className="h-6 w-6" />}>
            <p className="leading-7 text-muted-foreground">
              {unit.location ? `${unit.location.latitude}, ${unit.location.longitude}` : unavailable}
            </p>
          </InfoCard>
        </div>
      </div>
    </PageShell>
  );
}

function HealthUnitPreparation({ unit }: { unit: HealthUnit }) {
  return (
    <PageShell unit={unit} description="As informações desta Unidade de Saúde da Família estão em preparação.">
      <div className="card-lift flex max-w-3xl gap-5 p-6 sm:p-8">
        <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-teal-soft text-teal">
          <Building2 className="h-7 w-7" />
        </span>
        <div>
          <h2 className="text-2xl font-bold">Informações em preparação</h2>
          <p className="mt-3 leading-7 text-muted-foreground">
            A página de {unit.name} será detalhada após o recebimento e a validação dos dados oficiais da instituição responsável.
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
          eyebrow="Unidade de Saúde da Família"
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

function ListOrFallback({ items }: { items: string[] }) {
  if (items.length === 0) return <p className="leading-7 text-muted-foreground">{unavailablePlural}</p>;

  return (
    <ul className="mt-2 list-disc space-y-2 pl-5 text-muted-foreground">
      {items.map((item) => <li key={item}>{item}</li>)}
    </ul>
  );
}
