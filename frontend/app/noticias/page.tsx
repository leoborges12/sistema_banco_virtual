import NewsCarousel from '@/components/ui/news-carousel';
import { PageHero } from '@/components/layout/page-hero';
import { PortalHeader } from '@/components/layout/portal-header';
import { PortalFooter } from '@/components/layout/portal-footer';
import Link from 'next/link';
import { publicNews } from '@/data/public-news';

export default function NoticiasPage() {
  return <div className="flex min-h-screen flex-col"><PortalHeader /><main className="flex-1"><PageHero eyebrow="Fique por dentro" title="Notícias e comunicados" description="Acompanhe atualizações, campanhas e avisos sobre saúde pública." /><div className="mx-auto max-w-7xl px-5 py-16 lg:px-8"><section aria-label="Notícias em destaque"><NewsCarousel items={publicNews} /></section><section className="mt-14"><div><p className="eyebrow text-teal">Todas as publicações</p><h2 className="mt-2 text-3xl font-bold">Informação atualizada</h2></div><div className="mt-8 grid gap-5 md:grid-cols-3">{publicNews.map((item, index) => <Link key={item.id} href={`/noticias/${item.slug}`} className="card-lift group overflow-hidden"><div className={`h-1.5 ${index === 0 ? 'bg-coral' : index === 1 ? 'bg-teal' : 'bg-amber'}`} /><article className="p-6"><div className="flex items-center justify-between gap-3 text-xs font-semibold"><span className="rounded-full bg-teal-soft px-3 py-1 text-teal">{item.category}</span><time className="text-muted-foreground">{item.date}</time></div><h3 className="mt-5 text-xl font-bold group-hover:text-teal">{item.title}</h3><p className="mt-3 text-sm leading-6 text-muted-foreground">{item.excerpt}</p><span className="mt-5 inline-flex text-sm font-bold text-teal">Ler notícia</span></article></Link>)}</div></section></div></main><PortalFooter /></div>;
}
