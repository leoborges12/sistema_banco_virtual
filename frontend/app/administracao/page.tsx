'use client';

import {
  AlertTriangle,
  Archive,
  ArrowLeft,
  CheckCircle2,
  FilePenLine,
  LayoutDashboard,
  LogOut,
  Newspaper,
  Plus,
  Save,
  ShieldCheck,
  Star,
  Trash2,
  UserRound,
  X,
} from 'lucide-react';
import Link from 'next/link';
import { useEffect, useMemo, useState } from 'react';
import {
  adaptLegacyAdminNews,
  createNewsSlug,
  type LegacyAdminNews,
} from '@/features/news/adapters';
import {
  ADMIN_NEWS_STORAGE_KEY,
  deserializeAdminNews,
  serializeAdminNews,
} from '@/features/news/admin-storage';
import { NEWS_STATUS_LABELS, validateNews } from '@/features/news/schema';
import {
  countNewsByStatus,
  setNewsFeatured,
  transitionNewsStatus,
} from '@/features/news/service';
import type { News, NewsStatus } from '@/features/news/types';

type AdminNewsForm = {
  title: string;
  summary: string;
  content: string;
  category: string;
  status: NewsStatus;
  featured: boolean;
  responsible: string;
  publishDate: string;
};

type FormErrors = Partial<Record<'title' | 'summary' | 'content' | 'category' | 'responsible' | 'publishDate', string>>;
type FormSubmitEvent = Parameters<NonNullable<React.ComponentProps<'form'>['onSubmit']>>[0];

const initialLegacyNews: LegacyAdminNews[] = [
  {
    id: 'noticia-001',
    title: 'Campanha municipal de vacinação contra a gripe',
    summary: 'Unidades de saúde ampliam os horários de vacinação durante o mês de abril.',
    content: 'A campanha municipal de vacinação estará disponível nas unidades de referência. Consulte os horários e leve um documento de identificação.',
    category: 'Campanhas',
    status: 'Publicado',
    responsible: 'Marina Souza — Comunicação em Saúde',
    publishDate: '2026-04-10',
    updatedAt: '10/04/2026 às 09:30',
  },
  {
    id: 'noticia-002',
    title: 'Orientações para prevenção de doenças respiratórias',
    summary: 'Material reúne cuidados simples para os períodos de maior circulação viral.',
    content: 'O conteúdo apresenta orientações de higiene, ventilação dos ambientes e procura oportuna pelos serviços de saúde.',
    category: 'Prevenção',
    status: 'Em revisão',
    responsible: 'Rafael Lima — Vigilância em Saúde',
    publishDate: '2026-05-02',
    updatedAt: '28/04/2026 às 14:15',
  },
  {
    id: 'noticia-003',
    title: 'Novo horário de atendimento em unidades selecionadas',
    summary: 'Comunicado está sendo preparado para orientar usuários sobre a mudança.',
    content: 'A relação completa de unidades e os novos horários serão incluídos após validação da coordenação responsável.',
    category: 'Comunicados',
    status: 'Rascunho',
    responsible: 'Paula Mendes — Atenção Primária',
    publishDate: '',
    updatedAt: '25/04/2026 às 11:40',
  },
];

const initialNews: News[] = initialLegacyNews.map(adaptLegacyAdminNews);

const emptyForm: AdminNewsForm = {
  title: '',
  summary: '',
  content: '',
  category: '',
  status: 'draft',
  featured: false,
  responsible: '',
  publishDate: '',
};

function nowLabel() {
  return new Date().toISOString();
}

function formatDateTime(value: string) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;

  return new Intl.DateTimeFormat('pt-BR', {
    dateStyle: 'short',
    timeStyle: 'short',
  }).format(date).replace(',', ' às');
}

function toDateInput(value: string | null) {
  if (!value) return '';
  return value.slice(0, 10);
}

function toPublishedAt(value: string) {
  if (!value) return null;
  return new Date(`${value}T12:00:00-03:00`).toISOString();
}

function statusClasses(status: NewsStatus) {
  if (status === 'published') return 'bg-emerald-50 text-emerald-700 ring-emerald-200';
  if (status === 'archived') return 'bg-amber-50 text-amber-800 ring-amber-200';
  return 'bg-slate-100 text-slate-700 ring-slate-200';
}

export default function AdministrationPage() {
  const [authenticated, setAuthenticated] = useState(false);
  const [loginError, setLoginError] = useState('');
  const [news, setNews] = useState<News[]>(initialNews);
  const [hydrated, setHydrated] = useState(false);
  const [storageWritable, setStorageWritable] = useState(true);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState(emptyForm);
  const [errors, setErrors] = useState<FormErrors>({});
  const [feedback, setFeedback] = useState('');

  useEffect(() => {
    const loadSavedData = window.setTimeout(() => {
      const saved = window.localStorage.getItem(ADMIN_NEWS_STORAGE_KEY);
      if (saved) {
        const snapshot = deserializeAdminNews(saved);
        if (snapshot) {
          setNews(snapshot.news);
        } else {
          setStorageWritable(false);
        }
      }
      setHydrated(true);
    }, 0);
    return () => window.clearTimeout(loadSavedData);
  }, []);

  useEffect(() => {
    if (hydrated && storageWritable) {
      window.localStorage.setItem(ADMIN_NEWS_STORAGE_KEY, serializeAdminNews(news));
    }
  }, [hydrated, news, storageWritable]);

  const totals = useMemo(() => countNewsByStatus(news), [news]);

  function signIn(event: FormSubmitEvent) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const emailValue = data.get('email');
    const passwordValue = data.get('password');
    const email = typeof emailValue === 'string' ? emailValue.trim() : '';
    const password = typeof passwordValue === 'string' ? passwordValue : '';
    if (!/^\S+@\S+\.\S+$/.test(email) || password.length < 6) {
      setLoginError('Informe um e-mail válido e uma senha demonstrativa com pelo menos 6 caracteres.');
      return;
    }
    setLoginError('');
    setAuthenticated(true);
  }

  function startCreate() {
    setEditingId(null);
    setForm(emptyForm);
    setErrors({});
    setFeedback('');
    setShowForm(true);
  }

  function startEdit(item: News) {
    setEditingId(item.id);
    setForm({
      title: item.title,
      summary: item.summary,
      content: item.content,
      category: item.category,
      status: item.status,
      featured: item.featured,
      responsible: item.author,
      publishDate: toDateInput(item.publishedAt),
    });
    setErrors({});
    setFeedback('');
    setShowForm(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function validate() {
    const nextErrors: FormErrors = {};
    if (form.title.trim().length < 8) nextErrors.title = 'Informe um título com pelo menos 8 caracteres.';
    if (form.summary.trim().length < 20) nextErrors.summary = 'O resumo deve ter pelo menos 20 caracteres.';
    if (form.content.trim().length < 40) nextErrors.content = 'O conteúdo deve ter pelo menos 40 caracteres.';
    if (!form.category) nextErrors.category = 'Selecione uma categoria.';
    if (form.responsible.trim().length < 5) nextErrors.responsible = 'Identifique o responsável pelo conteúdo.';
    if (form.status === 'published' && !form.publishDate) nextErrors.publishDate = 'A data é obrigatória para publicar.';
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  }

  function saveNews(event: FormSubmitEvent) {
    event.preventDefault();
    if (!validate()) return;
    const timestamp = nowLabel();

    try {
      const existing = editingId
        ? news.find((item) => item.id === editingId)
        : undefined;
      const id = existing?.id ?? `noticia-${Date.now()}`;
      const baseStatus = existing?.status ?? form.status;
      let candidate: News = {
        id,
        slug: existing?.slug ?? createNewsSlug(form.title, id),
        title: form.title.trim(),
        summary: form.summary.trim(),
        content: form.content.trim(),
        category: form.category,
        author: form.responsible.trim(),
        image: existing?.image ?? null,
        status: baseStatus,
        featured: existing?.featured ?? false,
        createdAt: existing?.createdAt ?? timestamp,
        updatedAt: timestamp,
        publishedAt: form.publishDate
          ? toPublishedAt(form.publishDate)
          : (existing?.publishedAt ?? null),
      };

      if (candidate.status !== form.status) {
        candidate = transitionNewsStatus(candidate, form.status, timestamp);
      }
      candidate = setNewsFeatured(candidate, form.featured, timestamp);

      const domainIssues = validateNews(candidate);
      if (domainIssues.length > 0) {
        setFeedback('Revise os campos obrigatórios antes de salvar a notícia.');
        return;
      }

      if (existing) {
        setNews((items) => items.map((item) => item.id === existing.id ? candidate : item));
        setFeedback('Notícia atualizada e alteração registrada no histórico simulado.');
      } else {
        setNews((items) => [candidate, ...items]);
        setFeedback('Notícia cadastrada e autoria registrada com sucesso.');
      }
      setShowForm(false);
    } catch {
      setFeedback('A mudança de estado solicitada não é permitida pelo fluxo editorial atual.');
    }
  }

  function deleteNews(item: News) {
    if (!window.confirm(`Excluir a notícia “${item.title}”? Esta ação afeta somente os dados simulados deste navegador.`)) return;
    setNews((items) => items.filter((newsItem) => newsItem.id !== item.id));
    setFeedback('Notícia excluída dos dados simulados.');
  }

  if (!authenticated) {
    return (
      <main className="min-h-screen bg-surface px-5 py-10 text-ink md:py-16">
        <div className="mx-auto grid max-w-5xl overflow-hidden rounded-3xl border border-border bg-white shadow-lift md:grid-cols-[1.05fr_0.95fr]">
          <section className="bg-gradient-ink p-8 text-white md:p-12">
            <div className="flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.16em] text-white/80">
              <ShieldCheck className="h-6 w-6" /> Área administrativa
            </div>
            <h1 className="mt-14 max-w-md text-4xl font-semibold leading-tight md:text-5xl">Gestão de conteúdo do Portal de Saúde</h1>
            <p className="mt-6 max-w-md leading-7 text-white/80">Protótipo funcional para validar o gerenciamento editorial antes da integração com autenticação institucional e banco de dados.</p>
            <div className="mt-10 rounded-2xl border-l-4 border-amber bg-white/10 p-4 text-sm leading-6 backdrop-blur">
              <strong className="block text-white">Ambiente de demonstração</strong>
              Nenhum dado ou credencial real é utilizado. As alterações ficam somente neste navegador.
            </div>
          </section>
          <section className="p-8 md:p-12">
            <Link href="/" className="inline-flex items-center gap-2 text-sm font-semibold text-institutional hover:underline"><ArrowLeft className="h-4 w-4" /> Voltar ao portal</Link>
            <div className="mt-14">
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-coral-soft text-coral"><UserRound className="h-6 w-6" /></span>
              <h2 className="mt-5 text-2xl font-semibold">Acesso demonstrativo</h2>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">Use qualquer e-mail em formato válido e uma senha fictícia de 6 caracteres ou mais.</p>
            </div>
            <form className="mt-8 space-y-5" onSubmit={signIn} noValidate>
              <div>
                <label htmlFor="email" className="text-sm font-semibold">E-mail institucional simulado</label>
                <input id="email" name="email" type="email" placeholder="administrador@exemplo.saude" className="mt-2 w-full border border-input px-3 py-3 outline-none focus:border-turquoise focus:ring-2 focus:ring-turquoise/20" />
              </div>
              <div>
                <label htmlFor="password" className="text-sm font-semibold">Senha demonstrativa</label>
                <input id="password" name="password" type="password" placeholder="Mínimo de 6 caracteres" className="mt-2 w-full border border-input px-3 py-3 outline-none focus:border-turquoise focus:ring-2 focus:ring-turquoise/20" />
              </div>
              {loginError && <p role="alert" className="flex gap-2 bg-red-50 p-3 text-sm text-red-700"><AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />{loginError}</p>}
              <button type="submit" className="w-full rounded-full bg-coral px-5 py-3 font-bold text-white shadow-[var(--shadow-coral)] transition-transform hover:-translate-y-0.5">Entrar no protótipo</button>
            </form>
          </section>
        </div>
      </main>
    );
  }

  return (
    <div className="min-h-screen bg-surface text-ink">
      <header className="sticky top-0 z-30 border-b border-border bg-white/90 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 md:px-8">
          <div>
            <p className="eyebrow text-teal">Portal de Saúde</p>
            <p className="mt-1 font-heading font-bold">Painel administrativo <span className="ml-2 rounded-full bg-amber-soft px-2.5 py-1 text-xs text-ink">Protótipo</span></p>
          </div>
          <button onClick={() => setAuthenticated(false)} className="inline-flex items-center gap-2 text-sm font-semibold text-muted-foreground hover:text-navy"><LogOut className="h-4 w-4" /> Sair</button>
        </div>
      </header>

      <div className="mx-auto grid max-w-7xl md:grid-cols-[230px_1fr]">
        <aside className="border-r border-border bg-white px-5 py-7 md:min-h-[calc(100vh-73px)]">
          <nav aria-label="Navegação administrativa" className="space-y-2">
            <span className="flex items-center gap-3 rounded-xl bg-teal-soft px-3 py-3 font-semibold text-teal"><LayoutDashboard className="h-5 w-5" /> Visão geral</span>
            <span className="flex items-center gap-3 rounded-xl border-l-4 border-coral bg-coral-soft px-3 py-3 font-semibold"><Newspaper className="h-5 w-5" /> Notícias</span>
          </nav>
        </aside>

        <main className="min-w-0 px-5 py-8 md:px-8 lg:px-10">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.14em] text-institutional">Gerenciamento editorial</p>
              <h1 className="mt-2 text-3xl font-semibold tracking-tight">Notícias e comunicados</h1>
              <p className="mt-2 text-muted-foreground">Cadastre, revise e publique conteúdos com identificação do responsável.</p>
            </div>
            <button onClick={startCreate} className="inline-flex items-center justify-center gap-2 rounded-full bg-coral px-5 py-3 font-bold text-white shadow-[var(--shadow-coral)] hover:-translate-y-0.5"><Plus className="h-5 w-5" /> Nova notícia</button>
          </div>

          <section className="mt-8 grid gap-4 sm:grid-cols-3" aria-label="Resumo das notícias">
            <div className="rounded-2xl border border-border bg-white p-5 shadow-soft"><CheckCircle2 className="h-5 w-5 text-teal" /><p className="mt-5 text-3xl font-semibold">{totals.published}</p><p className="mt-1 text-sm text-muted-foreground">Publicadas</p></div>
            <div className="rounded-2xl border border-border bg-white p-5 shadow-soft"><FilePenLine className="h-5 w-5 text-sky" /><p className="mt-5 text-3xl font-semibold">{totals.draft}</p><p className="mt-1 text-sm text-muted-foreground">Rascunhos</p></div>
            <div className="rounded-2xl border border-border bg-white p-5 shadow-soft"><Archive className="h-5 w-5 text-amber" /><p className="mt-5 text-3xl font-semibold">{totals.archived}</p><p className="mt-1 text-sm text-muted-foreground">Arquivadas</p></div>
          </section>

          {showForm && (
            <section className="mt-8 overflow-hidden rounded-3xl border border-border bg-white shadow-soft" aria-labelledby="news-form-title">
              <div className="flex items-center justify-between border-b border-border px-5 py-4 md:px-7">
                <div><p className="text-xs font-bold uppercase tracking-[0.14em] text-institutional">Formulário editorial</p><h2 id="news-form-title" className="mt-1 text-xl font-semibold">{editingId ? 'Editar notícia' : 'Cadastrar notícia'}</h2></div>
                <button onClick={() => setShowForm(false)} aria-label="Fechar formulário" className="p-2 text-muted-foreground hover:text-navy"><X className="h-5 w-5" /></button>
              </div>
              <form onSubmit={saveNews} noValidate className="grid gap-6 p-5 md:grid-cols-2 md:p-7">
                <Field label="Título" error={errors.title} className="md:col-span-2">
                  <input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} className="admin-input" aria-invalid={Boolean(errors.title)} />
                </Field>
                <Field label="Resumo" error={errors.summary} className="md:col-span-2">
                  <textarea value={form.summary} onChange={(e) => setForm({ ...form, summary: e.target.value })} rows={3} className="admin-input resize-y" aria-invalid={Boolean(errors.summary)} />
                </Field>
                <Field label="Conteúdo" error={errors.content} className="md:col-span-2">
                  <textarea value={form.content} onChange={(e) => setForm({ ...form, content: e.target.value })} rows={6} className="admin-input resize-y" aria-invalid={Boolean(errors.content)} />
                </Field>
                <Field label="Categoria" error={errors.category}>
                  <select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} className="admin-input" aria-invalid={Boolean(errors.category)}><option value="">Selecione</option><option>Campanhas</option><option>Comunicados</option><option>Prevenção</option><option>Serviços</option></select>
                </Field>
                <Field label="Responsável pelo conteúdo" error={errors.responsible}>
                  <input value={form.responsible} onChange={(e) => setForm({ ...form, responsible: e.target.value })} placeholder="Nome — setor" className="admin-input" aria-invalid={Boolean(errors.responsible)} />
                </Field>
                <Field label="Etapa de publicação">
                  <select
                    value={form.status}
                    onChange={(e) => {
                      const status = e.target.value as NewsStatus;
                      setForm({
                        ...form,
                        status,
                        featured: status === 'published' && form.featured,
                      });
                    }}
                    className="admin-input"
                  >
                    <option value="draft">Rascunho</option>
                    <option value="published">Publicada</option>
                    <option value="archived">Arquivada</option>
                  </select>
                </Field>
                <Field label="Data de publicação" error={errors.publishDate}>
                  <input type="date" value={form.publishDate} onChange={(e) => setForm({ ...form, publishDate: e.target.value })} className="admin-input" aria-invalid={Boolean(errors.publishDate)} />
                </Field>
                <div className="flex items-start gap-3 border border-border bg-muted p-4 md:col-span-2">
                  <input
                    id="featured-news"
                    type="checkbox"
                    checked={form.featured}
                    disabled={form.status !== 'published'}
                    onChange={(e) => setForm({ ...form, featured: e.target.checked })}
                    className="mt-1 h-4 w-4 accent-teal disabled:cursor-not-allowed"
                  />
                  <span>
                    <label htmlFor="featured-news" className="flex items-center gap-2 text-sm font-semibold">
                      <Star className="h-4 w-4 text-amber" /> Destacar esta notícia
                    </label>
                    <span className="mt-1 block text-xs font-normal leading-5 text-muted-foreground">
                      Disponível somente para notícias publicadas. A marcação permanece apenas neste painel demonstrativo.
                    </span>
                  </span>
                </div>
                <div className="flex flex-wrap justify-end gap-3 border-t border-border pt-5 md:col-span-2">
                  <button type="button" onClick={() => setShowForm(false)} className="border border-input px-5 py-2.5 font-semibold hover:bg-slate-50">Cancelar</button>
                  <button type="submit" className="inline-flex items-center gap-2 rounded-full bg-coral px-5 py-2.5 font-semibold text-white"><Save className="h-4 w-4" /> Salvar conteúdo</button>
                </div>
              </form>
            </section>
          )}

          {feedback && <output className="mt-6 flex items-center gap-2 border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-800"><CheckCircle2 className="h-5 w-5" />{feedback}</output>}

          <section className="mt-8 overflow-hidden rounded-3xl border border-border bg-white shadow-soft" aria-labelledby="content-list-title">
            <div className="border-b border-border px-5 py-4 md:px-7"><h2 id="content-list-title" className="text-xl font-semibold">Conteúdos cadastrados</h2><p className="mt-1 text-sm text-muted-foreground">Dados simulados salvos localmente neste navegador.</p></div>
            <div className="divide-y divide-border">
              {news.map((item) => (
                <article key={item.id} className="grid gap-4 px-5 py-5 md:grid-cols-[1fr_auto] md:items-center md:px-7">
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2"><span className={`rounded-full px-2.5 py-1 text-xs font-semibold ring-1 ${statusClasses(item.status)}`}>{NEWS_STATUS_LABELS[item.status]}</span>{item.featured && <span className="inline-flex items-center gap-1 rounded-full bg-amber-soft px-2.5 py-1 text-xs font-semibold"><Star className="h-3.5 w-3.5" /> Destaque</span>}<span className="text-xs text-muted-foreground">{item.category}</span></div>
                    <h3 className="mt-3 text-lg font-semibold">{item.title}</h3>
                    <p className="mt-1 line-clamp-2 text-sm leading-6 text-muted-foreground">{item.summary}</p>
                    <p className="mt-3 text-xs text-muted-foreground"><strong className="text-navy">Responsável:</strong> {item.author} · Atualizado em {formatDateTime(item.updatedAt)}</p>
                  </div>
                  <div className="flex gap-2">
                    <button onClick={() => startEdit(item)} className="inline-flex items-center gap-2 border border-input px-3 py-2 text-sm font-semibold hover:bg-ice"><FilePenLine className="h-4 w-4" /> Editar</button>
                    <button onClick={() => deleteNews(item)} className="inline-flex items-center gap-2 border border-red-200 px-3 py-2 text-sm font-semibold text-red-700 hover:bg-red-50"><Trash2 className="h-4 w-4" /> Excluir</button>
                  </div>
                </article>
              ))}
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}

function Field({ label, error, className = '', children }: { label: string; error?: string; className?: string; children: React.ReactNode }) {
  return (
    <label className={`block text-sm font-semibold ${className}`}>
      {label}
      <span className="mt-2 block">{children}</span>
      {error && <span className="mt-2 flex items-center gap-1 text-xs font-normal text-red-700"><AlertTriangle className="h-3.5 w-3.5" />{error}</span>}
    </label>
  );
}
