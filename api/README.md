## Regras de negócio

[ ] - Quando um usuário faz cadastro, ele deve ser registrado como um regular user.
[ ] - Deve ser possível atualizar os dados de um usuário.
[ ] - Um manager deve ser dono de uma escola.
[ ] - Todo professor e aluno deve ser associado a uma escola.
[ ] - As entidades devem ser: Usuário, Escola, Curso, Aula e Membership.
[ ] - Membership é a relação que o usuário tem com uma escola específica, podendo se relacionar com escolas diferentes:

- deve ter o seu id
- userId
- schoolId
- role
- user User @relation(...)
- school School @relation(...)

[ ] - Usuários plano free podem navegar pelo site, ser aluno de uma escola, ser professor de uma escola.
[ ] - Usuários plano premium podem navegar pelo site, ser aluno, professor, criar escolas, e ter acesso à recursos avançados.
