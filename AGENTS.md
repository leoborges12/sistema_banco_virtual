# Biblioteca Virtual de Saúde de Itaqui

Portal público de informações e serviços de saúde, com área técnica e painel administrativo em evolução. O repositório se chama `sistema_banco_virtual`. O código atual fica em `frontend/`, com Next.js App Router, React, TypeScript e Tailwind CSS. As telas de acesso e administração são protótipos. Confirme no código o que existe antes de assumir que há autenticação, API ou persistência.

## Escopo e fontes

- Use a issue do [GitHub](https://github.com/leoborges12/sistema_banco_virtual/issues) para identificar requisitos, escopo, dependências e critérios de aceite. O Trello `Banco virtual` acompanha sprint, prioridade, checklist e andamento. O SRS compartilhado pela equipe é a referência dos requisitos.
- Leia a implementação e as rotas atuais antes de propor mudanças. O [README](README.md) ajuda a localizar os comandos. A [análise inicial de arquitetura](docs/analise-prompt-mestre.md) registra decisões da primeira entrega e propostas futuras.
- Use a skill [desenvolver-biblioteca](.agents/skills/desenvolver-biblioteca/SKILL.md) para implementar ou revisar uma tarefa com IA.

## Convenções

- Reutilize os componentes existentes em `frontend/components/` e os dados compartilhados em `frontend/data/`. Mantenha apresentação, regras e fonte de dados separadas. Em novas rotas, confira quem usa os endereços existentes e preserve redirecionamentos necessários.
- Use tipos explícitos nas fronteiras de dados e nomes que expressem a responsabilidade. Preserve os padrões visuais, o português da interface, a navegação por teclado, o foco visível e os estados de vazio, carregamento e erro quando se aplicarem.
- Identifique dados demonstrativos. Para divulgar horários, serviços, locais de exames, materiais de saúde ou identidade institucional, use conteúdo validado pela Secretaria. Use registros sintéticos nos testes e nos chats com IA. Mantenha credenciais, dados pessoais e arquivos restritos fora do repositório, dos prompts e das evidências.
- Em funcionalidades restritas, valide sessão e permissões no servidor para cada operação protegida, inclusive a entrega direta de arquivos. Preserve a distinção entre cidadão, profissional e administrador.

## Verificação e entrega

- Use Node.js 22.13 ou superior e rode os comandos do projeto em `frontend/`. Em um clone novo, instale com `npm ci`. Use `npm run dev` para abrir o portal localmente, `npm run lint` para alterações de código e `npm run build` quando a mudança afetar rotas, dependências ou a entrega do frontend.
- Para mudanças de interface, percorra o fluxo alterado. Use as larguras de 360, 768 e 1280 px do SRS quando a mudança afetar responsividade. Cubra estados e perfis relevantes à tarefa.
- Preserve alterações de outras pessoas. Em um PR, referencie a issue e registre a mudança, as verificações executadas e qualquer dependência pendente. Faça commit, push ou alterações no GitHub e no Trello conforme o pedido da pessoa responsável.
