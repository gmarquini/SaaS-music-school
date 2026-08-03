## Requisitos Funcionais

### Usuário

[X] - Cadastrar usuário
[ ] - Atualizar usuário
[ ] - Deletar usuário
[ ] - Quando um usuário faz cadastro, ele deve ser registrado como um regular user.

### Sessão

[X] - Criar sessão

### Escola

[X] - Criar escola
[ ] - Atualizar escola
[ ] - Deletar escola

### Membership

[X] - Criar Membership
[ ] - atualizar membership
[ ] - deletar membership

## Regras de negócio

[ ] - Membership é a relação que o usuário tem com uma escola específica, podendo se relacionar com escolas diferentes:

- deve ter o seu id
- userId
- schoolId
- role
- user User @relation(...)
- school School @relation(...)

[ ] - Usuários plano free podem navegar pelo site, ser aluno de uma escola, ser professor de uma escola.
[ ] - Usuários plano premium podem criar escolas, e ter acesso à recursos avançados.
