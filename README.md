# aws-amplify-react-test

Next.js (App Router) + AWS Amplify Gen 2, laid out the way Amplify Hosting expects:
one project root containing both the Next.js app and the `amplify/` backend.

```
amplify/            # backend (auth, data) defined in TypeScript
  backend.ts
app/                # Next.js App Router
  ConfigureAmplify.tsx   # client-side Amplify.configure
  TodoList.tsx           # demo client component using Amplify Data
utils/amplify-utils.ts   # server-side Amplify helpers (server components / actions)
amplify.yml         # Amplify Hosting build spec (backend + frontend)
amplify_outputs.json     # generated, git-ignored
```

## Local development

```sh
nvm use
npm install
npm run sandbox   # deploys a personal cloud sandbox and writes amplify_outputs.json
npm run dev       # in another terminal.
```

`amplify_outputs.json` must exist before `next dev` / `next build` — the sandbox creates it locally,
and `ampx pipeline-deploy` creates it in the Amplify Hosting build.

## Deploy

The hosted build doesn't deploy the backend, so production's backend config is committed at
`config/amplify.production.json`. `npm run build` copies it to `amplify_outputs.json` when that file
is missing. After changing anything in `amplify/`, update production with:

```sh
npm run backend:production   # deploys the "production" backend stack, rewrites config/amplify.production.json
git add config/amplify.production.json && git commit -m "update production backend config"
```

Push to GitHub, then in the Amplify console: **Create new app → GitHub → pick this repo/branch**.
Amplify detects Next.js (SSR) and uses `amplify.yml`. Each connected branch gets its own backend.
