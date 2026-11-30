# Casos de teste: Portal de Saúde de Itaqui

Documento da atividade **"Criar casos de teste para as principais funcionalidades"**.
Ele faz parte do plano de testes do projeto.

- **Sistema testado:** frontend do Portal de Saúde (`frontend/`)
- **Última execução:** 23/11/2026, ambiente local (`npm run dev`, Windows, Chrome via Cypress)
- **Resultado geral:** 113 testes automatizados, sendo 56 unitários (56 passando) e 57 E2E (54 passando, 3 falhas conhecidas em Notícias)
- **Defeitos:** ver `relatorio-de-defeitos.md`

## Como ler este documento

Cada caso de teste tem:

| Campo | Significado |
|---|---|
| **ID** | Identificador do caso (`CT-XX`), usado para citar o caso no relatório de defeitos |
| **Prioridade** | **Alta**: funcionalidade central, cuja falha impede o uso do portal. **Média**: funcionalidade importante que tem alternativa. **Baixa**: detalhe ou conteúdo secundário |
| **Tipo** | **E2E**: automatizado no navegador (Cypress). **Unit.**: automatizado em componente isolado (Vitest). **Manual**: executado por uma pessoa |
| **Status** | ✅ Passou · ❌ Falhou · ⏳ Não executado |
| **Arquivo** | Onde está o teste automatizado correspondente |

Um mesmo caso pode ser verificado por mais de um teste automatizado. Por exemplo, o CT-13 vira um teste para cada item do menu. Por isso, os 37 casos automatizados abaixo correspondem aos 113 testes automatizados.

---

## 1. Página inicial

| ID | Caso de teste | Passos | Resultado esperado | Prior. | Tipo | Status |
|---|---|---|---|---|---|---|
| CT-01 | Exibir a estrutura da página inicial | Acessar `/` | Cabeçalho, título "Portal de Saúde", cidade "Itaqui, Rio Grande do Sul" e rodapé visíveis. A aba do navegador tem título | Alta | E2E + Unit. | ✅ |
| CT-02 | Carregar as imagens da página inicial | Acessar `/` | A foto do cabeçalho (Theatro Prezewodowski) e as imagens das notícias carregam sem ficar quebradas | Média | E2E | ✅ |
| CT-03 | Exibir os atalhos de acesso rápido | Acessar `/` e observar a seção "Acessos rápidos" | 5 atalhos, um por área do portal, cada um apontando para a rota da área | Alta | E2E + Unit. | ✅ |
| CT-04 | Abrir uma área pelo acesso rápido | Na página inicial, clicar no atalho "Documentação" | Abre `/documentacao` com o título "Documentação" | Alta | E2E | ✅ |
| CT-05 | Exibir as notícias em destaque | Acessar `/` e clicar em "Todas" na seção de notícias | 2 notícias em destaque, com imagens que têm texto alternativo. O link "Todas" leva a `/noticias` | Média | E2E + Unit. | ✅ |
| CT-06 | Acessar "Sobre o portal" e "Unidades de Saúde" | Na página inicial, clicar em "Sobre o portal" | Abre `/sobre-o-portal`. O link "Conheça as unidades" aponta para `/unidades-de-saude` | Baixa | E2E + Unit. | ✅ |

Arquivos: `tests/e2e/home.cy.ts`, `tests/unit/app/pages.test.tsx`

## 2. Navegação (menu, logotipo e rodapé)

| ID | Caso de teste | Passos | Resultado esperado | Prior. | Tipo | Status |
|---|---|---|---|---|---|---|
| CT-07 | Exibir o menu correto no computador | Acessar `/` em tela de 1366×768 | O menu principal aparece e o menu móvel fica escondido | Alta | E2E | ✅ |
| CT-08 | Navegar por todos os itens do menu | Clicar em cada item do menu: Início, Unidades de Saúde, Informações de saúde, Documentação, Notícias, Links Úteis e Acesso | Cada item abre a rota correspondente e exibe o conteúdo principal | Alta | E2E | ✅ |
| CT-09 | O menu contém todos os links do portal | Inspecionar o menu principal e o menu móvel | Os 7 itens aparecem nos dois menus, na mesma ordem e com os mesmos destinos | Alta | Unit. | ✅ |
| CT-10 | Voltar ao início pelo logotipo | Em `/links-uteis`, clicar no logotipo | Volta para `/`. O nome acessível do logotipo contém o texto visível e indica o destino ("Portal de Saúde Informação e acesso (página inicial)") | Média | E2E + Unit. | ✅ |
| CT-11 | Acessar a documentação pelo rodapé | Clicar em "Acessar documentação" no rodapé | Abre `/documentacao`. O rodapé mostra a identificação do portal | Baixa | E2E + Unit. | ✅ |
| CT-12 | Abrir e usar o menu no celular | Em tela de 375×812, tocar em "Menu principal" e depois em "Notícias" | O menu móvel começa fechado, abre ao toque e leva a `/noticias` | Alta | E2E + Unit. | ✅ |
| CT-13 | O menu móvel mostra todos os itens | Em tela de celular, abrir o menu | Os 7 itens aparecem visíveis e com o destino correto | Alta | E2E | ✅ |

Arquivos: `tests/e2e/navegacao.cy.ts`, `tests/unit/components/layout/layout.test.tsx`

## 3. Áreas do portal

| ID | Caso de teste | Passos | Resultado esperado | Prior. | Tipo | Status |
|---|---|---|---|---|---|---|
| CT-14 | Exibir o conteúdo de cada área | Acessar `/unidades-de-saude`, `/informacoes-de-saude`, `/documentacao` e `/links-uteis` | Cada página mostra seu título, a seção "Sobre esta área", seus tópicos numerados e o aviso "Conteúdo em preparação" | Alta | E2E + Unit. | ✅ |
| CT-15 | Voltar ao início a partir de uma área | Em `/documentacao`, clicar em "Página inicial" | Volta para `/` | Média | E2E + Unit. | ✅ |
| CT-16 | Abrir os links úteis em nova aba | Em `/links-uteis`, verificar os links do Ministério da Saúde, da Secretaria da Saúde do RS e da Prefeitura de Itaqui | Os links apontam para os sites oficiais (HTTPS), abrem em nova aba e usam `rel="noreferrer"` | Média | E2E + Unit. | ✅ |
| CT-17 | Tópicos sem página não são clicáveis | Em `/unidades-de-saude`, verificar "Locais de exames" e "Localizar a ESF pelo endereço" | "Locais de exames" aparece como texto simples. "Localizar a ESF" é um link para `/unidades-de-saude/esf` | Média | E2E + Unit. | ✅ |
| CT-18 | Exibir erro 404 para área inexistente | Acessar `/area-que-nao-existe` | O servidor responde 404 e a página mostra "404" | Média | E2E + Unit. | ✅ |

Arquivos: `tests/e2e/areas.cy.ts`, `tests/unit/app/pages.test.tsx`

## 4. Fluxo principal: localizar a ESF de referência

| ID | Caso de teste | Passos | Resultado esperado | Prior. | Tipo | Status |
|---|---|---|---|---|---|---|
| CT-19 | Percorrer o fluxo completo no computador | 1. Acessar `/`. 2. Clicar no atalho "Unidades de Saúde". 3. Clicar em "Localizar a ESF pelo endereço". 4. Clicar em "Voltar às unidades de saúde". 5. Clicar em "Página inicial" | Cada passo abre a página certa. A página da ESF mostra o título, a seção "Como funcionará", 3 passos numerados e o mapa de Itaqui | Alta | E2E | ✅ |
| CT-20 | Percorrer o fluxo completo no celular | Os mesmos passos do CT-19, em tela de 375×812 | O mesmo resultado do CT-19 | Alta | E2E | ✅ |
| CT-21 | Exibir os passos do serviço em ordem | Acessar `/unidades-de-saude/esf` | Os passos aparecem numerados na ordem correta. Com a lista vazia, a página não quebra | Média | Unit. | ✅ |
| CT-22 | Exibir o mapa de forma acessível | Acessar `/unidades-de-saude/esf` | O mapa é incorporado com título acessível ("Mapa Itaqui RS") e carregamento lento | Média | Unit. | ✅ |

Arquivos: `tests/e2e/fluxo_principal.cy.ts`, `tests/unit/components/sections/mapping-service-page.test.tsx`

## 5. Notícias e carrossel

| ID | Caso de teste | Passos | Resultado esperado | Prior. | Tipo | Status |
|---|---|---|---|---|---|---|
| CT-23 | Listar todas as notícias | Acessar `/noticias` | Título "Notícias" e um card para cada uma das 3 notícias | Média | E2E + Unit. | ✅ |
| CT-24 | Carregar as imagens das notícias | Acessar `/noticias` | Todas as imagens carregam sem ficar quebradas | Média | E2E | ❌ **E2E** (a imagem `vacina.jpg` não carregou) |
| CT-25 | O carrossel começa na primeira notícia | Acessar `/noticias` | A primeira notícia é a que aparece | Baixa | E2E + Unit. | ✅ |
| CT-26 | Avançar e voltar pelos botões | Clicar em ▶ e depois duas vezes em ◀ | Avança para a 2ª notícia. Ao voltar da 1ª, vai para a última | Média | E2E + Unit. | ❌ **E2E** (o botão ▶ fica coberto pelo título do slide) · ✅ Unit. |
| CT-27 | Ir direto para uma notícia pelo indicador | Clicar no 3º indicador | Mostra a 3ª notícia e o indicador fica destacado | Média | E2E + Unit. | ❌ **E2E** (o indicador fica coberto pelo texto do slide) · ✅ Unit. |
| CT-28 | Troca automática de notícia | Aguardar na página | A notícia muda sozinha a cada 4 segundos | Baixa | E2E + Unit. | ✅ |
| CT-29 | Comportamento interno do carrossel | Testes de componente | Sem notícias, não exibe nada. Sem imagem, mostra um fundo. O temporizador para ao sair da tela. Os slides escondidos não recebem clique | Baixa | Unit. | ✅ |

Arquivos: `tests/e2e/noticias.cy.ts`, `tests/unit/components/ui/news-carousel.test.tsx`

> **Observação:** as falhas de CT-24, CT-26 e CT-27 são **conhecidas** e acontecem porque o componente de notícias ainda está em desenvolvimento. A lógica do carrossel passa nos testes unitários, mas, no navegador, o conteúdo do slide fica por cima dos controles. Esses casos **não serão registrados como defeito** por enquanto. Eles serão reexecutados quando o componente estiver estável, e só viram defeito se a falha continuar.

## 6. Páginas institucionais e rotas antigas

| ID | Caso de teste | Passos | Resultado esperado | Prior. | Tipo | Status |
|---|---|---|---|---|---|---|
| CT-30 | Página de Acesso | Acessar `/acesso` e clicar em "Voltar ao início" | Informa que o portal ainda não requer login, não exibe campo de senha e volta para `/` | Baixa | E2E + Unit. | ✅ |
| CT-31 | Página Sobre o portal | Acessar `/sobre-o-portal` e clicar em "Conheça as unidades de saúde" | Abre `/unidades-de-saude` | Baixa | E2E + Unit. | ✅ |
| CT-32 | Redirecionar as rotas antigas | Acessar `/mapeamento`, `/locais-de-exames` e `/mapeamento/esf` | Redirecionam para `/unidades-de-saude`, `/unidades-de-saude` e `/unidades-de-saude/esf`, respectivamente | Média | E2E + Unit. | ✅ |

Arquivos: `tests/e2e/areas.cy.ts`, `tests/unit/app/pages.test.tsx`

## 7. Integridade dos dados do portal

| ID | Caso de teste | Verificação | Resultado esperado | Prior. | Tipo | Status |
|---|---|---|---|---|---|---|
| CT-33 | Consistência das áreas | Analisar o arquivo de dados `data/portal-areas.ts` | 5 áreas na ordem do menu, sem endereços (slugs) repetidos, com slugs válidos para URL (minúsculas, sem acento e sem espaço) e com título, descrição, introdução, ícone e ao menos um tópico | Alta | Unit. | ✅ |
| CT-34 | Nenhum link interno quebrado | Para cada tópico com link interno, verificar se a página existe | Todos os links internos apontam para rotas existentes | Alta | Unit. | ✅ |
| CT-35 | Links externos seguros | Para cada link externo | Todos usam HTTPS e estão marcados como externos | Média | Unit. | ✅ |
| CT-36 | Busca de área pelo endereço | Buscar áreas por slug válido, inexistente, com maiúsculas, com espaços e vazio | Encontra só o slug exato. Nos outros casos, não retorna nada | Média | Unit. | ✅ |

Arquivos: `tests/unit/data/portal-areas.test.ts`, `tests/unit/lib/utils.test.ts` (função auxiliar de classes CSS)

## 8. Acessibilidade automatizada

| ID | Caso de teste | Passos | Resultado esperado | Prior. | Tipo | Status |
|---|---|---|---|---|---|---|
| CT-47 | Verificação automática WCAG AA (axe) | Rodar o axe (regras WCAG 2.x A/AA) em 9 páginas e na 404 no computador, e na página inicial com o menu móvel aberto no celular | Nenhuma violação | Alta | E2E | ✅ 11 de 11. Antes da correção do **DEF-01** (nome acessível do logotipo), 10 de 11 falhavam |

Arquivo: `tests/e2e/acessibilidade.cy.ts`. O axe pega só parte dos problemas. Os casos manuais da seção 9 complementam essa verificação.

---

## 9. Casos manuais (a executar)

Estes casos não podem ser automatizados por completo e serão executados nas atividades de **responsividade e acessibilidade**, junto com a Simony.

| ID | Caso de teste | Passos | Resultado esperado | Prior. | Tipo | Status |
|---|---|---|---|---|---|---|
| CT-37 | Layout em tablet | Abrir cada página em 768px de largura (DevTools, Ctrl+Shift+M) | Nenhum conteúdo cortado ou sobreposto e sem rolagem horizontal | Média | Manual | ⏳ |
| CT-38 | Layout em tela grande | Abrir cada página em 1920px | O conteúdo fica centralizado e legível, sem espaços quebrados | Baixa | Manual | ⏳ |
| CT-39 | Navegação só por teclado | Percorrer cada página usando apenas Tab, Shift+Tab, Enter e Esc | Todos os links e botões são alcançáveis, o foco fica sempre visível e segue uma ordem lógica, sem ficar preso | Alta | Manual | ⏳ |
| CT-40 | Usar o carrossel pelo teclado | Em `/noticias`, chegar nos botões ◀ ▶ e nos indicadores com Tab e acioná-los com Enter | Os controles funcionam e têm nome compreensível para leitores de tela | Média | Manual | ⏳ |
| CT-41 | Pausar a troca automática | Em `/noticias`, tentar pausar o carrossel | Há como pausar a troca automática (requisito WCAG 2.2.2) | Média | Manual | ⏳ |
| CT-42 | Contraste de cores | Verificar textos, botões e links com o DevTools ou o WebAIM Contrast Checker | Contraste mínimo de 4,5:1 para texto normal e de 3:1 para texto grande e ícones (WCAG AA) | Alta | Manual | ⏳ |
| CT-43 | Análise automática de acessibilidade | Rodar o Lighthouse (categoria Accessibility) e o axe DevTools em cada página | Nenhuma violação crítica ou séria. Nota do Lighthouse ≥ 90 | Alta | Manual | ⏳ |
| CT-44 | Leitura com leitor de tela | Navegar pela página inicial e pelo fluxo da ESF com o NVDA | Títulos, links, imagens e mapa são anunciados de forma compreensível | Média | Manual | ⏳ |
| CT-45 | Mensagens de erro | Acessar uma rota inexistente | A página 404 explica o problema e oferece um caminho de volta | Média | Manual | ⏳ |
| CT-46 | Formulários | Procurar formulários no portal | **Não se aplica:** o portal ainda não tem formulários (o login não foi implementado). Reavaliar quando houver | — | Manual | — |

---

## Resumo

| Funcionalidade | Casos | ✅ Passou | ❌ Falhou | ⏳ Não executado |
|---|---|---|---|---|
| Página inicial | 6 | 6 | 0 | 0 |
| Navegação | 7 | 7 | 0 | 0 |
| Áreas do portal | 5 | 5 | 0 | 0 |
| Fluxo principal (ESF) | 4 | 4 | 0 | 0 |
| Notícias e carrossel | 7 | 4 | 3 | 0 |
| Páginas institucionais e rotas | 3 | 3 | 0 | 0 |
| Integridade dos dados | 4 | 4 | 0 | 0 |
| Acessibilidade automatizada | 1 | 1 | 0 | 0 |
| Manuais (responsividade e acessibilidade) | 10 | 0 | 0 | 9 (+1 não se aplica) |
| **Total** | **47** | **34** | **3** | **9** |

## Como executar os testes automatizados

Dentro da pasta `frontend`, em um terminal do Windows (PowerShell ou cmd):

```
npm test                  # testes unitários
npm run dev               # em outro terminal: sobe o site (necessário para o E2E)
npm run test:e2e          # testes E2E (inclui a verificação de acessibilidade)
npm run test:regression   # todos os testes de uma vez (sobe o site sozinho)
```
