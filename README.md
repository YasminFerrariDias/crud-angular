# Crud-Angular

Front-end em Angular de um CRUD de cursos, baseado no curso CRUD Angular + Spring da Loiane Groner. Projeto de estudo em desenvolvimento.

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

## Funcionalidades

- Listar, criar, editar e remover cursos

## Próximos passos

- Validação do formulário
- Testes dos componentes
- Componentes standalone
