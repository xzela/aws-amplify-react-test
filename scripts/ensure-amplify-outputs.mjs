// Makes sure amplify_outputs.json exists before `next build`.
// - Local dev: `npm run sandbox` writes it, so it's already there.
// - Hosted builds: the backend phase may not run, so fall back to the
//   committed production config (public identifiers only: endpoint URLs,
//   pool/client IDs — all of which ship to the browser anyway).
import { copyFileSync, existsSync } from "node:fs";

const target = "amplify_outputs.json";
const production = "config/amplify.production.json";

if (existsSync(target)) {
  console.log(`[amplify] using existing ${target}`);
} else if (existsSync(production)) {
  copyFileSync(production, target);
  console.log(`[amplify] ${target} not found; copied ${production}`);
} else {
  console.error(
    `[amplify] ${target} is missing and ${production} doesn't exist.\n` +
      `Run \`npm run backend:production\` and commit ${production}.`,
  );
  process.exit(1);
}
