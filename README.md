# SaaS Escola de Música - API

Este é o backend da aplicação SaaS para gestão de uma escola de música. O projeto permite o gerenciamento de usuários (professores, gestores e alunos), cursos, escolas e relacionamentos entre eles.

## MVP

### Funcionalidades Implementadas

#### Autenticação

- [OK] Cadastro de usuários
- [OK] Login

### Escolas

- [OK] Criar escola
- [ ] Listar escola (em desenvolvimento)
- [ ] Ver detalhes de um escola (em desenvolvimento)
- [ ] Editar escola (em desenvolvimento)
- [ ] Deletar escola (em desenvolvimento)

#### Aulas

- [ ] Criar aula (em desenvolvimento)
- [ ] Listar aula (em desenvolvimento)
- [ ] Ver detalhes de uma aula (em desenvolvimento)
- [ ] Editar aula (em desenvolvimento)
- [ ] Deletar aula (em desenvolvimento)

#### Relacionamentos

- [OK] Adicionar escola a uma gestor (em desenvolvimento)
- [ ] Remover escola de um gestor (em desenvolvimento)

- [ ] Adicionar professor a uma escola (em desenvolvimento)
- [ ] Remover professor de uma escola (em desenvolvimento)

- [ ] Adicionar aluno a uma escola (em desenvolvimento)
- [ ] Remover aluno de uma escola (em desenvolvimento)

#### Regras de Permissão

- Gestores podem criar cursos
- Professores podem ver cursos em que dão aula
- Alunos podem ver cursos em que estão matriculados

## Tecnologias Utilizadas

- Backend:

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
   git clone https://github.com/gmarquini/SaaS-music-school
   cd SaaS-music-school
   ```

2. Configure o .env

   Crie um arquivo `.env` na pasta `api` com o seguinte conteúdo:

   ```bash
   DATABASE_URL=postgres://postgres:postgres@db:5432/music_school
   JWT_SECRET=supersecret
   ```

3. Instale as dependências:

   ```bash
   cd api
   npm install
   cd ../web
   npm install
   cd ..
   npm install
   ```

4. Inicie o projeto completo pela raíz:

   ```bash
   npm run dev
   ```

5. A API estará disponível em:
   http://localhost:3333

## Estrutura do Projeto

```
.
├── api/
│   ├── prisma/
│   │   ├── schema.prisma          # Esquema do banco de dados
│   │   └── migrations/            # Migrações do banco
│   ├── src/
│   │   ├── app.ts                 # Configuração do Express
│   │   ├── server.ts              # Inicialização do servidor
│   │   ├── controllers/           # Controladores da API
│   │   │   ├── coursesController.ts
│   │   │   ├── sessionsController.ts
│   │   │   └── userController.ts
│   │   ├── database/
│   │   │   └── prisma.ts          # Cliente Prisma
│   │   ├── middlewares/           # Middlewares
│   │   │   ├── authMiddleware.ts
│   │   │   └── errorHandling.ts
│   │   ├── routes/                # Definição das rotas
│   │   │   ├── coursesRoutes.ts
│   │   │   ├── sessionRoutes.ts
│   │   │   ├── userRoutes.ts
│   │   │   └── index.ts
│   │   ├── types/                 # Tipos TypeScript
│   │   │   └── express.ts
│   │   └── utils/                 # Utilitários
│   │       └── AppError.ts
│   ├── package.json
│   ├── tsconfig.json
│   └── README.md
├── web/
│   ├── public/
│   ├── src/
│   │   ├── App.tsx
│   │   ├── main.tsx
│   │   ├── components/
│   │   ├── pages/
│   │   ├── routes/
│   │   ├── services/
│   │   └── styles/
│   ├── package.json
│   ├── tsconfig.app.json
│   ├── tsconfig.json
│   ├── tsconfig.node.json
│   ├── vite.config.ts
│   └── eslint.config.js
├── docker-compose.yml
├── package.json
├── README.md
└── .gitignore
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

## Licença

Este projeto está sob a licença ISC.

## Autor

Gabriel Marquini
