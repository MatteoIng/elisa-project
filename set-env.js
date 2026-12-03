// Genera src/environments/environment.ts dalle variabili d'ambiente.
// Su Vercel: variabili impostate nel progetto. In locale: file .env (ignorato da git).
const fs = require('fs');
const path = require('path');

// Carica .env locale solo per le variabili non gi\u00e0 definite
const envFile = path.join(__dirname, '.env');
if (fs.existsSync(envFile)) {
  for (const line of fs.readFileSync(envFile, 'utf8').split(/\r?\n/)) {
    const m = line.match(/^\s*([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.*?)\s*$/);
    if (m && process.env[m[1]] === undefined) {
      process.env[m[1]] = m[2].replace(/^(['"])(.*)\1$/, '$2');
    }
  }
}

const { SUPABASE_URL, SUPABASE_KEY, HCAPTCHA_SITE_KEY } = process.env;
if (!SUPABASE_URL || !SUPABASE_KEY || !HCAPTCHA_SITE_KEY) {
  console.error('Errore: SUPABASE_URL, SUPABASE_KEY e HCAPTCHA_SITE_KEY non sono definite (usa .env in locale o le Environment Variables su Vercel).');
  process.exit(1);
}
if (/service_role|secret/i.test(SUPABASE_KEY) || SUPABASE_KEY.startsWith('sb_secret_')) {
  console.error('Errore: nel frontend va usata solo la chiave pubblica (anon/publishable), mai la secret/service_role.');
  process.exit(1);
}

const dir = path.join(__dirname, 'src', 'environments');
fs.mkdirSync(dir, { recursive: true });
fs.writeFileSync(
  path.join(dir, 'environment.ts'),
  `// FILE GENERATO da set-env.js \u2014 non modificare e non committare.
export const environment = {
  supabaseUrl: ${JSON.stringify(SUPABASE_URL)},
  supabaseKey: ${JSON.stringify(SUPABASE_KEY)},
  hcaptchaSiteKey: ${JSON.stringify(HCAPTCHA_SITE_KEY)}
};
`
);
console.log('environment.ts generato');
