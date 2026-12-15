# Kiregha Corp — Elements of Progress

A premium Next.js website and PostgreSQL-backed content-management application for Kiregha Corp.

## Local setup

Requirements: Node.js 20+ and npm.

```powershell
npm install
Copy-Item .env.example .env
npm run prisma:generate
npm run prisma:migrate
npm run prisma:seed
npm run dev
```

Open `http://localhost:3000`.

## Environment variables

- `DATABASE_URL`: PostgreSQL connection URL.
- `AUTH_SECRET`: secret used to encrypt Auth.js sessions.
- `AUTH_GITHUB_ID` and `AUTH_GITHUB_SECRET`: GitHub OAuth credentials.
- `ADMIN_EMAILS`: comma-separated GitHub-account emails allowed to enter `/admin`.
- `BLOB_READ_WRITE_TOKEN`: Vercel Blob token.
- `RESEND_API_KEY`: optional email-provider key.
- `TURNSTILE_SECRET_KEY` and `NEXT_PUBLIC_TURNSTILE_SITE_KEY`: optional Turnstile keys.
- `NEXT_PUBLIC_SITE_URL`: deployed public origin.

Do not expose private values through `NEXT_PUBLIC_*`.

## Database

Create and migrate a development database:

```powershell
npm run prisma:migrate
npm run prisma:seed
npm run prisma:generate
```

For production migrations:

```powershell
npm run prisma:deploy
```

Never run a migration or destructive database operation as an uncontrolled build step.

## Initial administrator

1. Create a GitHub OAuth app.
2. Set the callback URL to `https://your-domain/api/auth/callback/github`.
3. Set `AUTH_GITHUB_ID`, `AUTH_GITHUB_SECRET`, `AUTH_SECRET`, `DATABASE_URL`, and `ADMIN_EMAILS`.
4. Apply migrations and seed.
5. Sign in at `/admin/login`.

Only GitHub accounts matching `ADMIN_EMAILS` can create an administrator session.

## Validation

```powershell
npm run lint
npm test
npm run build
```

## Vercel deployment

1. Import the repository.
2. Add all required environment variables to Preview and Production.
3. Configure a managed PostgreSQL database such as Neon or Supabase.
4. Configure Vercel Blob for media uploads.
5. Run `npm run prisma:deploy` during a controlled release process.
6. Run `npm run prisma:seed` only to initialize or refresh approved seed content.
7. Deploy with `npm run build`.

Back up the production database before each migration and verify migrations in Preview first.
