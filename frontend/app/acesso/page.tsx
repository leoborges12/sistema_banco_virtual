'use client';

import { ArrowLeft, BellRing, CalendarCheck, Eye, EyeOff, FileLock2, LogIn } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { useState, type ComponentProps } from 'react';
import { PortalLogo } from '@/components/layout/portal-logo';

const benefits = [
  { icon: FileLock2, title: 'Documentos privados', text: 'Consulte e baixe seus documentos.', tone: 'bg-teal text-white' },
  { icon: CalendarCheck, title: 'Agendamentos', text: 'Retirada de medicamentos e consultas.', tone: 'bg-coral text-white' },
  { icon: BellRing, title: 'Avisos de campanhas', text: 'Saiba primeiro sobre vacinações.', tone: 'bg-amber text-ink' },
];

type FormSubmitEvent = Parameters<NonNullable<ComponentProps<'form'>['onSubmit']>>[0];

export default function AccessPage() {
  const [showPassword, setShowPassword] = useState(false);

  function handleSubmit(event: FormSubmitEvent) {
    event.preventDefault();
  }

  return <div className="grid min-h-screen lg:grid-cols-[1.05fr_1fr]">
    <aside className="relative hidden overflow-hidden bg-ink text-white lg:block">
      <Image src="/images/cabecalho.jpg" alt="Fachada do Theatro Prezewodowski, em Itaqui" fill priority className="object-cover object-[center_30%] opacity-50 mix-blend-luminosity" />
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/80 to-ink/30" />
      <div className="relative flex h-full flex-col justify-between p-12">
        <PortalLogo light />
        <div className="max-w-md animate-rise">
          <p className="eyebrow text-amber">Área do cidadão</p>
          <h1 className="mt-3 text-4xl font-extrabold leading-tight">Sua saúde, <span className="text-teal">organizada</span> em um só acesso.</h1>
          <ul className="mt-10 space-y-4">{benefits.map((benefit) => <li key={benefit.title} className="flex items-center gap-4 rounded-2xl bg-white/5 p-3 ring-1 ring-white/10 backdrop-blur">
            <span className={`grid h-11 w-11 shrink-0 place-items-center rounded-xl ${benefit.tone}`}><benefit.icon className="h-5 w-5" /></span>
            <div><p className="text-sm font-bold">{benefit.title}</p><p className="text-sm text-ink-muted">{benefit.text}</p></div>
          </li>)}</ul>
        </div>
        <p className="text-xs text-ink-muted">© 2026 Portal de Saúde de Itaqui · Protótipo</p>
      </div>
    </aside>
    <main className="flex flex-col bg-background">
      <div className="flex items-center justify-between p-6 lg:justify-end"><div className="lg:hidden"><PortalLogo /></div><Link href="/" className="inline-flex items-center gap-2 rounded-full px-3 py-2 text-sm font-semibold text-muted-foreground hover:bg-muted"><ArrowLeft className="h-4 w-4" /> Voltar ao início</Link></div>
      <div className="flex flex-1 items-center justify-center px-6 pb-12"><div className="w-full max-w-md animate-rise">
        <h2 className="text-3xl font-bold">Entrar</h2><p className="mt-2 text-muted-foreground">Acesse sua conta para continuar.</p>
        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="space-y-2"><label htmlFor="email" className="font-semibold">E-mail</label><input id="email" name="email" type="email" required placeholder="nome@exemplo.com" className="admin-input h-12" /></div>
          <div className="space-y-2"><div className="flex items-center justify-between"><label htmlFor="password" className="font-semibold">Senha</label><button type="button" className="text-sm font-semibold text-coral hover:underline">Esqueci minha senha</button></div><div className="relative"><input id="password" name="password" type={showPassword ? 'text' : 'password'} required placeholder="••••••••" className="admin-input h-12 pr-12" /><button type="button" onClick={() => setShowPassword((value) => !value)} aria-label={showPassword ? 'Ocultar senha' : 'Mostrar senha'} className="absolute right-3 top-1/2 -translate-y-1/2 rounded-lg p-1.5 text-muted-foreground hover:bg-muted">{showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}</button></div></div>
          <label className="flex items-center gap-2.5 text-sm text-muted-foreground"><input type="checkbox" name="remember" className="h-4 w-4 rounded border-input" /> Manter conectado neste dispositivo</label>
          <button type="submit" className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-coral font-bold text-white shadow-[var(--shadow-coral)]"><LogIn className="h-4 w-4" /> Entrar</button>
        </form>
        <div className="mt-8 rounded-2xl bg-teal-soft p-4 text-sm"><p className="font-semibold">Ainda não tem acesso?</p><p className="mt-1 text-muted-foreground">A criação de contas será liberada em breve. <button type="button" className="font-bold text-teal hover:underline">Quero ser avisado</button></p></div>
      </div></div>
    </main>
  </div>;
}
