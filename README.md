# Crud-Angular

Front-end em Angular de um CRUD de cursos, baseado no curso CRUD Angular + Spring da Loiane Groner. Permite listar, criar, editar e remover cursos. Projeto de estudo em desenvolvimento.

## Tecnologias

- Angular 19
- Angular Material
- TypeScript
- RxJS

## Como rodar

Requer Node.js (versão LTS) e a API [Crud-Spring](https://github.com/YasminFerrariDias/crud-spring) rodando na porta 8081.

```bash
git clone https://github.com/YasminFerrariDias/crud-angular.git
cd crud-angular
npm install
npm start
```

Acesse `http://localhost:4200`. O proxy encaminha as chamadas de `/api` para `http://localhost:8081`.

## Rotas

| Rota | Descrição |
|------|-----------|
| `/courses` | Lista os cursos |
| `/courses/new` | Cria um curso |
| `/courses/edit/:id` | Edita um curso |

## Deploy

[AngularCrud](https://crud-angular-1bplmgide-yassfdias-8108s-projects.vercel.app/courses) na Vercel.

> A API está no plano gratuito do Render e pode demorar cerca de 1 minuto para responder na primeira requisição.

## Próximos passos

- Validação do formulário
- Testes dos componentes
- Componentes standalone
