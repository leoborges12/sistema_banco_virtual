import { ArrowRight, Building2 } from 'lucide-react';
import Link from 'next/link';
import { PageHero } from '@/components/layout/page-hero';
import { PortalFooter } from '@/components/layout/portal-footer';
import { PortalHeader } from '@/components/layout/portal-header';
import { healthUnits } from '@/data/health-units';

export default function HealthUnitInformationPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <PortalHeader />
      <main className="flex-1">
        <PageHero
          eyebrow="Rede municipal"
          title="Informações sobre Unidades de Saúde"
          description="Consulte as unidades de saúde do município de Itaqui e suas informações de atendimento."
          backHref="/unidades-de-saude"
          backLabel="Voltar às unidades de saúde"
        />

        <section className="mx-auto max-w-7xl px-5 py-16 lg:px-8" aria-labelledby="health-units-title">
          <p className="eyebrow text-teal">Unidades de Saúde</p>
          <h2 id="health-units-title" className="mt-3 text-3xl font-bold">Unidades da rede</h2>
          <p className="mt-4 max-w-3xl leading-7 text-muted-foreground">
            Selecione uma unidade para consultar as informações iniciais apresentadas no documento de referência do projeto.
          </p>

          {healthUnits.length > 0 ? (
            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {healthUnits.map((unit) => (
                <Link
                  key={unit.slug}
                  href={`/unidades-de-saude/informacoes/${unit.slug}`}
                  className="card-lift group flex items-center gap-5 p-5"
                >
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-teal-soft text-teal">
                    <Building2 className="h-6 w-6" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-lg font-bold">{unit.name}</span>
                    <span className="mt-1 block text-sm text-muted-foreground">
                      {unit.detailsAvailable ? 'Dados de referência disponíveis' : 'Informações em preparação'}
                    </span>
                  </span>
                  <ArrowRight className="h-5 w-5 shrink-0 text-teal transition-transform group-hover:translate-x-1" />
                </Link>
              ))}
            </div>
          ) : (
            <div className="card-lift mt-8 flex max-w-3xl gap-5 p-6 sm:p-8">
              <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-teal-soft text-teal">
                <Building2 className="h-7 w-7" />
              </span>
              <div>
                <h3 className="text-xl font-bold">Informações ainda não cadastradas</h3>
                <p className="mt-2 leading-7 text-muted-foreground">
                  As unidades serão adicionadas após o recebimento e a validação dos dados oficiais da instituição responsável.
                </p>
              </div>
            </div>
          )}
        </section>
      </main>
      <PortalFooter />
    </div>
  );
}
