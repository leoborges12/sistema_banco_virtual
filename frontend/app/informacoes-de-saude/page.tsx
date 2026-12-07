import { ArrowLeft, FileText } from 'lucide-react';
import Link from 'next/link';
import { PortalFooter } from '@/components/layout/portal-footer';
import { PortalHeader } from '@/components/layout/portal-header';
import { healthAreas } from '@/data/health-areas';

const areaTones = {
  coral: 'bg-coral-soft text-coral',
  teal: 'bg-teal-soft text-teal',
  amber: 'bg-amber-soft text-ink',
  sky: 'bg-sky-soft text-sky',
  ink: 'bg-muted text-ink',
};

export default async function HealthInformationPage({ searchParams }: { searchParams: Promise<{ area?: string }> }) {
  const { area: areaId } = await searchParams;
  const area = healthAreas.find((item) => item.id === areaId) ?? healthAreas[0];

  return <div className="flex min-h-screen flex-col"><PortalHeader /><main className="mx-auto w-full max-w-7xl flex-1 px-5 py-10 lg:px-8">
    <Link href="/" className="inline-flex items-center gap-2 rounded-full px-3 py-2 text-sm font-semibold text-muted-foreground hover:bg-muted"><ArrowLeft className="h-4 w-4" /> Início</Link>
    <p className="eyebrow mt-8 text-teal">Informações de saúde</p><h1 className="mt-2 text-3xl font-bold sm:text-4xl">Áreas de cuidado</h1>
    <div className="mt-8 grid gap-8 lg:grid-cols-[17rem_1fr]">
      <nav aria-label="Áreas de cuidado" className="grid content-start gap-2 sm:grid-cols-2 lg:grid-cols-1">{healthAreas.map((item) => <Link key={item.id} href={`/informacoes-de-saude?area=${item.id}`} aria-current={item.id === area.id ? 'page' : undefined} className={`flex min-h-12 items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold ${item.id === area.id ? areaTones[item.tone] : 'text-muted-foreground hover:bg-muted'}`}><span className={`grid h-9 w-9 shrink-0 place-items-center rounded-lg ${areaTones[item.tone]}`}><item.icon className="h-5 w-5" /></span>{item.title}</Link>)}</nav>
      <section className="min-w-0 border-t border-border pt-6 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0"><span className={`grid h-14 w-14 place-items-center rounded-2xl ${areaTones[area.tone]}`}><area.icon className="h-7 w-7" /></span><h2 className="mt-4 text-2xl font-bold">{area.title}</h2><p className="mt-2 text-muted-foreground">{area.description}</p><h3 className="mt-8 text-lg font-semibold">Protocolos e linhas de cuidado</h3><ul className="mt-4 divide-y divide-border border-y border-border">{area.topics.map((topic) => <li key={topic} className="flex items-center gap-3 py-5"><FileText className="h-5 w-5 shrink-0 text-muted-foreground" /><span className="font-semibold">{topic}</span></li>)}</ul><p className="mt-5 text-sm text-muted-foreground">Protocolos oficiais aguardando disponibilização pelo município.</p></section>
    </div>
  </main><PortalFooter /></div>;
}
