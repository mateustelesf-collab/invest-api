# Invest API

API REST completa em **Node.js + TypeScript + NestJS** para servir como projeto de portfólio para vagas backend júnior.

## O que o projeto entrega

- Autenticação com **JWT**
- **CRUD completo** de investimentos por usuário
- **PostgreSQL** com TypeORM
- **Validações** com `class-validator`
- Integração com **API externa** para consultar taxas como CDI e SELIC
- **Swagger** para documentação interativa
- **Testes básicos** com Jest
- Estrutura pronta para subir no **GitHub**

## Stack

- Node.js
- TypeScript
- NestJS
- TypeORM
- PostgreSQL
- JWT / Passport
- Swagger
- Jest

## Estrutura de pastas

```txt
src/
  auth/
  common/
  config/
  health/
  investments/
  market/
  users/
  types/
```

## Como rodar

### 1) Suba o banco

```bash
docker compose up -d
```

### 2) Configure as variáveis de ambiente

```bash
cp .env.example .env
```

### 3) Instale as dependências

```bash
npm install
```

### 4) Rode a aplicação

```bash
npm run start:dev
```

API: `http://localhost:3000/api`

Swagger: `http://localhost:3000/docs`

## Scripts

```bash
npm run start:dev
npm run build
npm run test
npm run test:e2e
npm run test:cov
```

## Principais endpoints

### Health

- `GET /api/health`

### Auth

- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/auth/profile`

### Users

- `GET /api/users/me`

### Investments

- `POST /api/investments`
- `GET /api/investments`
- `GET /api/investments/:id`
- `PATCH /api/investments/:id`
- `DELETE /api/investments/:id`

### Market

- `GET /api/market/rates`
- `GET /api/market/rates/:sigla`

## Exemplo de fluxo rápido

### Criar usuário

```bash
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Mateus Teles",
    "email": "mateus@email.com",
    "password": "Senha@123"
  }'
```

### Login

```bash
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "mateus@email.com",
    "password": "Senha@123"
  }'
```

### Criar investimento

```bash
curl -X POST http://localhost:3000/api/investments \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer SEU_TOKEN" \
  -d '{
    "name": "Tesouro Selic 2029",
    "symbol": "SELIC29",
    "category": "BOND",
    "quantity": 5,
    "averagePrice": 102.55,
    "targetPrice": 120.00,
    "notes": "Posição para médio prazo"
  }'
```

## Sugestões para evoluir o projeto

- adicionar refresh token
- paginação e filtros na listagem de investimentos
- fila para processamento assíncrono
- cache com Redis
- roles e autorização por perfil
- CI com GitHub Actions
- deploy em Render, Railway ou Fly.io

## Como publicar no GitHub

```bash
git init
git add .
git commit -m "feat: initial invest api"
git branch -M main
git remote add origin https://github.com/SEU_USUARIO/invest-api.git
git push -u origin main
```

## Observação

A aplicação usa `synchronize: true` fora de produção para facilitar o setup local. Em ambiente real, o ideal é migrar para **migrations**.
