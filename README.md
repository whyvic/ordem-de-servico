# Sistema de Gerenciamento de Ordens de Serviço

Projeto fullstack que desenvolvi para o desafio técnico de cadastro de incidentes de manutenção. O sistema permite o registro de ocorrências e a visualização em tempo real dos últimos incidentes utilizando uma arquitetura moderna baseada em GraphQL.

## Tecnologias Utilizadas

- **Front-end:** Next.js 15 (App Router), Tailwind CSS, shadcn/ui.
- **Back-end:** Apollo Server (GraphQL) integrado às API Routes do Next.js.
- **ORM:** Prisma.
- **Banco de Dados:** MongoDB Atlas (Cloud).
- **Notificações:** Sonner (Toasts).

## Requisitos Atendidos

### Back-end
- [x] Model `Incident` com campos: `id`, `description`, `machineName`, `severity`, `createdAt`, `status` e `typeOfOccurrence`.
- [x] Mutation `createIncident` para salvar dados no MongoDB via Prisma.
- [x] Query `lastIncidents(limit: Int)` para retornar os registros mais recentes.

### Front-end
- [x] Formulário de cadastro com validação de campos obrigatórios.
- [x] Integração completa com API GraphQL (Queries e Mutations).
- [x] Exibição de Toasts para feedback de sucesso ou erro ao usuário.
- [x] Listagem automática dos **últimos 5 incidentes** abaixo do formulário.
- [x] Interface responsiva e seguindo os padrões de severidade (Badges coloridas).

## 🔧 Como Executar o Projeto

1. **Clonar o repositório:**
   ```
   git clone <link-do-seu-repositorio>
   cd ordem-de-servico
   ```
2. **Instalar dependências:**
    ```npm install``` 
3. **Configurar variáveis de ambiente:**
    ```DATABASE_URL="sua_string_de_conexao_do_mongodb"```
4. **SIncronizar o banco de dados:**
    ```
    npx prisma db push
    npx prisma generate
    ```
5. **Iniciar o servidor:**
    ```
    npm run dev
    ```
    O projeto ficara disponivel em https://localhost:3000