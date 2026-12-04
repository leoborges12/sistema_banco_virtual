---
name: desenvolver-biblioteca
description: Planeja, implementa e revisa issues da Biblioteca Virtual de Saúde de Itaqui. Use ao trabalhar nos requisitos do portal, conferir critérios de aceite ou preparar a entrega técnica de uma tarefa.
---

# Desenvolver a Biblioteca Virtual

Leia o `AGENTS.md` na raiz do repositório. Comece pela issue indicada ou pelo requisito informado. Se a issue estiver inacessível, use seu conteúdo fornecido pela pessoa solicitante e registre as informações que ficaram pendentes.

## Conferir a tarefa

Identifique o código do SRS, os critérios de aceite, a dependência indicada e a parte já implementada. No Trello, a prioridade MoSCoW indica a importância no ciclo. A triagem define como avançar.

| Triagem | Como avançar |
| --- | --- |
| `ready-for-agent` | Implemente a parte especificada e apresente evidências para revisão. |
| `ready-for-human` | Prepare a pauta, o rascunho ou a evidência técnica. Registre qual decisão, validação ou acesso requer uma pessoa. |
| `needs-info` | Identifique a informação que falta e quem pode fornecê-la. Se for útil, prepare a parte independente com dados sintéticos identificados. |
| `needs-triage` | Registre o ponto de escopo ou a dependência a resolver. Proponha uma divisão em tarefas verificáveis quando ajudar. |

## Implementar e conferir

1. Localize a rota, o componente e a fonte de dados no código. A home fica em `frontend/app/page.tsx`. As áreas públicas configuráveis usam `frontend/data/portal-areas.ts` e `frontend/app/[slug]/page.tsx`. Confira rotas dedicadas e redirecionamentos antes de alterar a navegação.
2. Faça a menor alteração que cubra o cenário da issue. Reaproveite os componentes existentes e preserve os fluxos vizinhos. Trate lacunas de dados ou de autorização explicitamente. Use o ambiente local ou de homologação autorizado para executar verificações.
3. Valide os critérios com os comandos e os cenários aplicáveis do `AGENTS.md`. Em consulta pública, verifique o caso normal e o estado sem dados. Em acesso restrito, confira os perfis autorizados e a recusa aos demais com contas sintéticas. Se a verificação depender de um ambiente ou dado indisponível, indique o que falta.
4. Entregue um resumo do que mudou, uma checagem por critério relevante e as pendências. Para uma mudança visual, inclua a rota e evidência nos tamanhos de tela que foram conferidos. Registre decisões novas no PR ou na issue quando fizer parte da tarefa.

## Exemplo de divisão

No RF03, os locais de exames ficam dentro de Unidades de Saúde. A IA pode preparar a seção, exercitar os estados com dados sintéticos e conferir o redirecionamento antigo. A publicação dos dados depende da lista de exames e estabelecimentos validada pela Secretaria.
