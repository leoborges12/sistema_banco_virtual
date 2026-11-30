# Relatório de defeitos: Portal de Saúde de Itaqui

Documento da atividade **"Preparar testes automatizados e registrar defeitos encontrados"**.

- **Sistema testado:** frontend do Portal de Saúde (`frontend/`)
- **Data:** 23/11/2026
- **Ambiente:** local (`npm run dev`), Windows, Cypress 15 (Electron 138), axe-core 4.14
- **Como os defeitos foram encontrados:**
  - testes automatizados unitários e E2E (ver `casos-de-teste.md`);
  - verificação automática de acessibilidade com o axe nas regras WCAG 2.x A/AA (`frontend/tests/e2e/acessibilidade.cy.ts`), em 9 páginas e na página 404, no computador, e na página inicial com o menu móvel aberto, no celular;
  - inspeção do código dos componentes.

## Escala de prioridade

| Prioridade | Critério |
|---|---|
| **Crítica** | Impede o uso do portal ou de uma funcionalidade principal |
| **Alta** | Afeta todas as páginas, ou impede o acesso de pessoas que usam tecnologia assistiva (teclado, leitor de tela, controle por voz) |
| **Média** | Prejudica o uso de uma parte do portal, mas existe alternativa |
| **Baixa** | Problema pontual ou de baixo impacto |

## Resumo

| ID | Defeito | Onde | Prioridade | Status |
|---|---|---|---|---|
| DEF-01 | O nome acessível do logotipo não contém o texto visível | Cabeçalho (todas as páginas) | **Alta** | ✅ Corrigido |
| DEF-02 | Os botões ◀ ▶ do carrossel não têm nome descritivo | Notícias | **Média** | Aberto |
| DEF-03 | O carrossel troca sozinho, sem opção de pausar | Notícias | **Média** | Aberto |
| DEF-04 | O indicador da notícia atual é mostrado só pela cor | Notícias | **Baixa** | Aberto |

**Nenhum defeito crítico foi encontrado.** Na verificação automática, o axe **não encontrou problemas de contraste** nas páginas analisadas. O contraste ainda será conferido manualmente (CT-42).

---

## DEF-01: O nome acessível do logotipo não contém o texto visível

| Campo | Descrição |
|---|---|
| **Prioridade** | Alta |
| **Onde** | Cabeçalho, em todas as páginas que o exibem: `components/layout/portal-header.tsx`, linha 17 |
| **Critério WCAG** | 2.5.3 Rótulo no nome (nível A) |
| **Encontrado por** | Verificação automática (axe, regra `label-content-name-mismatch`, impacto *serious*) em 10 testes de `acessibilidade.cy.ts` |
| **Caso de teste** | CT-47 |

**Passos para reproduzir**
1. Acessar qualquer página do portal (ex.: `/`).
2. Inspecionar o link do logotipo, no canto superior esquerdo.

**Resultado esperado:** o nome acessível do link contém o texto que aparece na tela.

**Resultado obtido:** na tela aparece **"Portal de Saúde / Informação e acesso"**, mas o nome acessível, definido por `aria-label`, é **"Portal de Saúde — página inicial"**. A parte "Informação e acesso" não está no nome.

**Impacto:** quem usa **controle por voz** costuma falar o texto que vê ("clicar em Informação e acesso"), e o comando não funciona. Leitores de tela anunciam um texto diferente do que está na tela.

**Sugestão de correção:** incluir o texto visível no nome, por exemplo `aria-label="Portal de Saúde, Informação e acesso: página inicial"`. Outra opção é remover o `aria-label` e acrescentar um texto só para leitores de tela (`<span className="sr-only">(página inicial)</span>`). Depois da correção, atualizar os testes que procuram o logotipo pelo nome (`navegacao.cy.ts` e `layout.test.tsx`).

**Correção (23/11/2026):** o `aria-label` foi removido e um texto só para leitores de tela, "(página inicial)", foi acrescentado. O nome acessível agora é "Portal de Saúde Informação e acesso (página inicial)" e contém o texto visível. O visual não mudou. Os testes `navegacao.cy.ts` e `layout.test.tsx` foram ajustados. O teste unitário também passou a garantir que o logotipo não volte a usar `aria-label`.

**Verificação:** `acessibilidade.cy.ts` passou em 11 de 11 testes, `navegacao.cy.ts` em 19 de 19 e os testes unitários em 56 de 56.

---

## DEF-02: Os botões ◀ ▶ do carrossel não têm nome descritivo

| Campo | Descrição |
|---|---|
| **Prioridade** | Média |
| **Onde** | `/noticias`: `components/ui/news-carousel.tsx`, linhas 53 e 56 |
| **Critério WCAG** | 2.4.6 Cabeçalhos e rótulos (AA) e 4.1.2 Nome, função, valor (A) |
| **Encontrado por** | Inspeção do código. O axe não aponta, porque o botão tem *algum* texto |
| **Caso de teste** | CT-40 |

**Resultado obtido:** o nome dos botões é apenas o símbolo "◀" ou "▶". Leitores de tela anunciam algo como "triângulo preto apontando para a esquerda, botão", sem dizer o que o botão faz.

**Resultado esperado:** os botões são anunciados como "Notícia anterior" e "Próxima notícia".

**Sugestão de correção:** `aria-label="Notícia anterior"` e `aria-label="Próxima notícia"` nos botões, com o símbolo marcado como `aria-hidden="true"`.

---

## DEF-03: O carrossel troca sozinho, sem opção de pausar

| Campo | Descrição |
|---|---|
| **Prioridade** | Média |
| **Onde** | `/noticias`: `components/ui/news-carousel.tsx`, linhas 17 a 21 |
| **Critério WCAG** | 2.2.2 Pausar, parar, ocultar (nível A) |
| **Encontrado por** | Inspeção do código, confirmada pelo caso CT-28 (troca a cada 4 s) |
| **Caso de teste** | CT-41 |

**Resultado obtido:** as notícias mudam a cada 4 segundos, sem parar, e não há botão de pausa. A troca também não pausa quando o mouse ou o foco do teclado está sobre o carrossel.

**Resultado esperado:** conteúdo que se move sozinho por mais de 5 segundos precisa ter um meio de pausar.

**Impacto:** pessoas que leem mais devagar, usuários de leitor de tela e pessoas com déficit de atenção podem perder o conteúdo antes de terminar de ler.

**Sugestão de correção:** adicionar um botão "Pausar/Retomar", pausar a troca enquanto o mouse ou o foco estiver no carrossel e não trocar automaticamente quando o usuário tiver ativado a opção de reduzir movimento (`prefers-reduced-motion`).

---

## DEF-04: O indicador da notícia atual é mostrado só pela cor

| Campo | Descrição |
|---|---|
| **Prioridade** | Baixa |
| **Onde** | `/noticias`: `components/ui/news-carousel.tsx`, linhas 61 a 68 |
| **Critério WCAG** | 1.4.1 Uso de cor (A) e 4.1.2 Nome, função, valor (A) |
| **Encontrado por** | Inspeção do código |

**Resultado obtido:** o indicador da notícia atual muda apenas de cor (fica turquesa). Para o leitor de tela, todos os indicadores são iguais ("Ir para notícia 1, 2, 3"), sem informar qual está ativo.

**Resultado esperado:** o indicador ativo é identificado de outra forma além da cor.

**Sugestão de correção:** adicionar `aria-current="true"` no indicador ativo e, se possível, uma diferença visual além da cor (tamanho ou contorno).

---

## Observações (não registradas como defeito)

- **Falhas conhecidas no carrossel (CT-24, CT-26 e CT-27).** Os testes E2E de notícias falham porque o componente ainda está em desenvolvimento. Os casos serão executados de novo quando ele estabilizar, e só viram defeito se a falha continuar. Os defeitos DEF-02 a DEF-04 são diferentes: são de acessibilidade e continuarão valendo se o componente for mantido como está.
- **Erro do React na página 404, só em desenvolvimento.** Ao abrir uma rota inexistente com o `npm run dev`, o React registra o erro interno `'AreaPage' cannot have a negative time stamp`. A página funciona normalmente e o erro não aparece para o usuário. O teste de acessibilidade ignora esse erro específico.
- **Nome do botão do menu no celular, a confirmar.** No botão que abre o menu móvel, o texto "Menu principal" fica escondido em telas pequenas, e o `aria-label` está em um `<span>` sem função definida. O axe não apontou problema, mas vale confirmar com o leitor de tela NVDA (CT-44) se o botão é anunciado corretamente no celular.

## Como reproduzir as verificações

Dentro da pasta `frontend`, com o site rodando (`npm run dev`) em outro terminal:

```
npm run test:e2e -- --spec tests/e2e/acessibilidade.cy.ts
```

As violações encontradas aparecem em uma tabela no terminal (regra, impacto, descrição e elemento).
