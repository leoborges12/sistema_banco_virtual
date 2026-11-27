import { CalendarDays, Tag } from 'lucide-react';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { PageHero } from '@/components/layout/page-hero';
import { PortalFooter } from '@/components/layout/portal-footer';
import { PortalHeader } from '@/components/layout/portal-header';
import { findPublicNewsBySlug, publicNews } from '@/data/public-news';

export function generateStaticParams() {
  return publicNews.map(({ slug }) => ({ slug }));
}

export default async function PublicNewsPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const news = findPublicNewsBySlug(slug);

  if (!news) notFound();

  return (
    <div className="flex min-h-screen flex-col">
      <PortalHeader />
      <main className="flex-1">
        <PageHero
          eyebrow={news.category}
          title={news.title}
          description={news.excerpt}
          backHref="/noticias"
          backLabel="Voltar às notícias"
        />

        <article className="mx-auto max-w-4xl px-5 py-12 lg:px-8 lg:py-16">
          <div className="flex flex-wrap gap-4 text-sm font-semibold text-muted-foreground">
            <span className="inline-flex items-center gap-2">
              <CalendarDays className="h-4 w-4 text-teal" />
              <time dateTime={news.date.split('/').reverse().join('-')}>{news.date}</time>
            </span>
            <span className="inline-flex items-center gap-2">
              <Tag className="h-4 w-4 text-coral" />
              {news.category}
            </span>
          </div>

          <div className="relative mt-8 aspect-[16/9] overflow-hidden rounded-3xl shadow-lift">
            <Image
              src={news.image}
              alt=""
              fill
              priority
              sizes="(max-width: 896px) 100vw, 896px"
              className="object-cover"
            />
          </div>

          <div className="mt-10 space-y-6 text-lg leading-8 text-muted-foreground">
            {news.content.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </article>
      </main>
      <PortalFooter />
    </div>
  );
}
