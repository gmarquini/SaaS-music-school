# SaaS Escola de Música - API

Este é o backend da aplicação SaaS para gestão de uma escola de música. O projeto permite o gerenciamento de usuários (professores, gestores e alunos), cursos e relacionamentos entre eles.

## MVP

### Funcionalidades Implementadas

#### Autenticação
- Cadastro de usuários
- Login

#### Cursos
- Criar curso
- Listar cursos
- Ver detalhes de um curso
- Editar curso
- Deletar curso

#### Relacionamentos
- Adicionar aluno a um curso (em desenvolvimento)
- Remover aluno de um curso (em desenvolvimento)

#### Regras de Permissão
- Gestores podem criar cursos
- Professores podem ver cursos em que dão aula
- Alunos podem ver cursos em que estão matriculados

## Tecnologias Utilizadas

- **Node.js** com **TypeScript**
- **Express.js** para o servidor web
- **Prisma** como ORM para interação com o banco de dados
- **PostgreSQL** como banco de dados
- **Docker** para containerização do banco de dados
- **JWT** para autenticação
- **bcrypt** para hash de senhas
- **Zod** para validação de dados
- **CORS** para controle de acesso

## Pré-requisitos

Antes de começar, certifique-se de ter instalado:

- [Node.js](https://nodejs.org/) (versão 18 ou superior)
- [Docker](https://www.docker.com/) e [Docker Compose](https://docs.docker.com/compose/)
- [Git](https://git-scm.com/)

## Instalação

1. Clone o repositório:
   ```bash
   git clone <url-do-repositorio>
   cd api
   ```

2. Instale as dependências:
   ```bash
   npm install
   ```

3. Configure o banco de dados com Docker:
   Crie um arquivo `docker-compose.yml` na raiz do projeto com o seguinte conteúdo:
   ```yaml
   version: '3.8'
   services:
     db:
       image: postgres:15
       container_name: saas-musica-db
       environment:
         POSTGRES_DB: saas_musica
         POSTGRES_USER: user
         POSTGRES_PASSWORD: password
       ports:
         - "5432:5432"
       volumes:
         - postgres_data:/var/lib/postgresql/data
   volumes:
     postgres_data:
   ```

4. Inicie o banco de dados:
   ```bash
   docker-compose up -d
   ```

5. Configure as variáveis de ambiente:
   Crie um arquivo `.env` na raiz do projeto com as seguintes variáveis:
   ```
   DATABASE_URL="postgresql://user:password@localhost:5432/saas_musica?schema=public"
   JWT_SECRET="your-secret-key"
   ```

6. Execute as migrações do Prisma:
   ```bash
   npx prisma migrate dev --name init
   ```

7. Gere o cliente Prisma:
   ```bash
   npx prisma generate
   ```

## Como Rodar

Para rodar a aplicação em modo de desenvolvimento:

```bash
npm run dev
```

O servidor será iniciado na porta 3333 (ou a porta configurada no código).

## Estrutura do Projeto

```
api/
├── prisma/
│   ├── schema.prisma          # Esquema do banco de dados
│   └── migrations/            # Migrações do banco
├── src/
│   ├── app.ts                 # Configuração do Express
│   ├── server.ts              # Inicialização do servidor
│   ├── controllers/           # Controladores da API
│   │   ├── coursesController.ts
│   │   ├── sessionsController.ts
│   │   └── userController.ts
│   ├── database/
│   │   └── prisma.ts          # Cliente Prisma
│   ├── middlewares/           # Middlewares
│   │   ├── authMiddleware.ts
│   │   └── errorHandling.ts
│   ├── routes/                # Definição das rotas
│   │   ├── coursesRoutes.ts
│   │   ├── sessionRoutes.ts
│   │   ├── userRoutes.ts
│   │   └── index.ts
│   ├── types/                 # Tipos TypeScript
│   │   └── express.ts
│   └── utils/                 # Utilitários
│       └── AppError.ts
├── .env                       # Variáveis de ambiente (não versionado)
├── .gitignore
├── package.json
├── tsconfig.json
└── README.md
```

## API Endpoints

### Autenticação
- `POST /sessions` - Login
- `POST /users` - Cadastro de usuário

### Usuários
- `GET /users` - Listar usuários (depende de permissões)
- `GET /users/:id` - Detalhes de um usuário

### Cursos
- `POST /courses` - Criar curso (apenas gestores)
- `GET /courses` - Listar cursos
- `GET /courses/:id` - Detalhes de um curso
- `PUT /courses/:id` - Editar curso
- `DELETE /courses/:id` - Deletar curso

## Testes

Para executar os testes (quando implementados):

```bash
npm test
```

## Contribuição

1. Faça um fork do projeto
2. Crie uma branch para sua feature (`git checkout -b feature/nova-feature`)
3. Commit suas mudanças (`git commit -am 'Adiciona nova feature'`)
4. Push para a branch (`git push origin feature/nova-feature`)
5. Abra um Pull Request

## Licença

Este projeto está sob a licença ISC.

## Autor

Gabriel Marquini