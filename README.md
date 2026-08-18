# SaaS Escola de Música - API

Este é o backend da aplicação SaaS para gestão de uma escola de música. O projeto permite o gerenciamento de usuários (professores, gestores e alunos), cursos, escolas e relacionamentos entre eles.

## MVP

### Funcionalidades Implementadas

#### Autenticação

- [x] Cadastro de usuários
- [x] Login

### Escolas

- [x] Criar escola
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

- [x] Adicionar escola a uma gestor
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
   DATABASE_URL="postgresql://postgres:postgres@localhost:5432/music_school"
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

4. Crie as tabelas

   ```bash
   cd api
   npx prisma migrate dev
   ```

5. Inicie o projeto completo pela raíz:

   ```bash
   npm run dev
   ```

6. A API estará disponível em:
   http://localhost:3333

## Estrutura do Projeto

```text
.
├── api/
│   ├── prisma/
│   │   ├── schema.prisma                  # Schema do banco de dados Prisma
│   │   ├── migrations/                   # Migrações do banco
│   │   └── migration_lock.toml
│   ├── src/
│   │   ├── app.ts                        # Configuração da aplicação Express
│   │   ├── server.ts                     # Inicialização do servidor
│   │   ├── controllers/                  # Controladores da API
│   │   │   ├── authenticatorController.ts
│   │   │   ├── lessonsController.ts
│   │   │   ├── schoolController.ts
│   │   │   ├── sessionsController.ts
│   │   │   ├── sessionsController.spec.ts
│   │   │   ├── userController.ts
│   │   │   └── userController.spec.ts
│   │   ├── database/
│   │   │   └── prisma.ts                 # Cliente Prisma
│   │   ├── entities/                     # Entidades do domínio
│   │   │   ├── Lesson.ts
│   │   │   ├── Membership.ts
│   │   │   ├── School.ts
│   │   │   └── User.ts
│   │   ├── mappers/                      # Mappers de conversão de dados
│   │   │   ├── school-mapper.ts
│   │   │   └── user-mapper.ts
│   │   ├── middlewares/
│   │   │   ├── authMiddleware.ts
│   │   │   └── errorHandling.ts
│   │   ├── repositories/                 # Camada de persistência
│   │   │   ├── Prisma/
│   │   │   ├── in-memory-repository/
│   │   │   ├── school-repository.ts
│   │   │   └── user-repository.ts
│   │   ├── routes/                       # Definição das rotas da API
│   │   │   ├── authenticatorRoute.ts
│   │   │   ├── index.ts
│   │   │   ├── lessonsRoutes.ts
│   │   │   ├── schoolRoutes.ts
│   │   │   ├── sessionRoutes.ts
│   │   │   └── userRoutes.ts
│   │   ├── types/                        # Tipos e DTOs TypeScript
│   │   │   ├── AuthUserDTO.ts
│   │   │   ├── CreateSchoolDTO.ts
│   │   │   ├── UpdateUserDTO.ts
│   │   │   └── express.ts
│   │   ├── use-cases/                   # Casos de uso da aplicação
│   │   │   ├── schoole-use-cases/
│   │   │   └── user-use-cases/
│   │   ├── utils/
│   │   │   └── AppError.ts
│   │   └── tests/                       # (quando necessário, arquivos de teste extras)
│   ├── package.json
│   ├── tsconfig.json
│   ├── vitest.config.ts
│   ├── Dockerfile
│   ├── client.http
│   ├── README.md
│   └── test.js
├── web/
│   ├── public/
│   ├── src/
│   │   ├── App.css
│   │   ├── App.tsx
│   │   ├── index.css
│   │   ├── main.tsx
│   │   ├── assets/
│   │   ├── components/
│   │   │   ├── HeaderComponent.tsx
│   │   │   ├── OptionsComponent.tsx
│   │   │   ├── PlansComponent.tsx
│   │   │   └── SimpleButton.tsx
│   │   ├── context/
│   │   │   ├── AuthContext.ts
│   │   │   ├── AuthProvider.tsx
│   │   │   └── RequireAuth.tsx
│   │   ├── pages/
│   │   ├── routes/
│   │   ├── services/
│   │   └── styles/
│   ├── package.json
│   ├── vite.config.ts
│   ├── eslint.config.js
│   ├── index.html
│   ├── tsconfig.json
│   ├── tsconfig.app.json
│   ├── tsconfig.node.json
│   └── README.md
├── docker-compose.yml
├── package.json
├── README.md
├── .gitignore
└── .env.example (se existir localmente)
```

## API Endpoints

### Autenticação

- `POST /session` - Realiza login e retorna token de autenticação
- `GET /me` - Rota para verificação de atualização de token. Retorna os dados do usuário autenticado

### Usuários

- `POST /user` - Cadastro de usuário

### Escolas

- `POST /school` - Cria uma escola vinculada ao usuário autenticado

### Cursos / Aulas

- `POST /course` - Cria um curso/aula
- `GET /course` - Lista cursos/aulas
- `GET /course/:id` - Detalhes de um curso/aula
- `PATCH /course/:id` - Atualiza um curso/aula
- `DELETE /course/:id` - Remove um curso/aula
- `POST /course/:courseId/:studentId` - Adiciona um aluno a um curso/aula
- `DELETE /course/:courseId/:studentId` - Remove um aluno de um curso/aula

> Observação: as rotas de `/me`, `/school` e `/course` exigem autenticação via middleware.

## Licença

Este projeto está sob a licença ISC.

## Autor

Gabriel V. Marquini
