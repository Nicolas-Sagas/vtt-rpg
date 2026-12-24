# VTT RPG

Fichas e, no futuro, mesa virtual 3D para um sistema de RPG próprio. Feito com Next.js, tRPC, Prisma e PostgreSQL.

## Rodar localmente

Precisa de Node 20 ou mais novo e de um PostgreSQL.

```bash
npm ci
cp .env.example .env    # ajuste DATABASE_URL e os demais valores
npm run db:migrate      # cria as tabelas
npx prisma db seed      # carrega efeitos e condições
npm run dev             # http://localhost:3000
```

O cadastro usa uma API separada, que lê as mesmas variáveis: `npx tsx src/index.ts` (porta 3333).

### Já tem um banco criado com `db push`?

As migrações antigas eram de SQLite e foram trocadas por uma base em PostgreSQL. Para manter os dados, marque essa base como já aplicada, uma única vez:

```bash
npx prisma db push
npx prisma migrate resolve --applied 20261224000000_base_postgresql
```

## Verificações

```bash
npm run typecheck
npm test                # usa o banco de DATABASE_URL e apaga só o que cria
npm run build
```
