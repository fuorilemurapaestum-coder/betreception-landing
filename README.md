# BET — Receptionist Digitale

Landing page completa per **BET**, il receptionist digitale per ristoranti, lidi e stabilimenti balneari.

## Pagine incluse

| Pagina | Route | Descrizione |
|--------|-------|-------------|
| Homepage | `/` | Landing page principale con hero, funzionalità, confronto costi, FAQ, form contatto |
| Chi siamo | `/chi-siamo` | Presentazione del team e dei servizi |
| Blog | `/blog` | Indice articoli SEO |
| Articolo Blog | `/blog/:slug` | 6 articoli SEO ottimizzati per il settore |
| Lidi | `/lidi` | Pagina dedicata a stabilimenti balneari |
| Privacy | `/privacy` | Privacy policy |

## Stack tecnologico

- **React 19** con TypeScript
- **Tailwind CSS 4** per lo styling
- **shadcn/ui** per i componenti UI
- **Wouter** per il routing client-side
- **Vite** come build tool

## Installazione locale

```bash
# Clona il repository
git clone https://github.com/<tuo-username>/betreception-landing.git
cd betreception-landing

# Installa le dipendenze
pnpm install

# Avvia il server di sviluppo
pnpm dev
```

Il sito sarà disponibile su `http://localhost:3000`.

## Build per produzione

```bash
pnpm build
```

I file statici verranno generati nella cartella `dist/public/`. Puoi servire questa cartella con qualsiasi web server statico.

## Deploy

### Vercel (consigliato per siti statici)

1. Collega il repository GitHub a [Vercel](https://vercel.com)
2. Configura:
   - **Framework Preset**: Vite
   - **Build Command**: `pnpm build`
   - **Output Directory**: `dist/public`
3. Deploy automatico ad ogni push

### Netlify

1. Collega il repository GitHub a [Netlify](https://netlify.com)
2. Configura:
   - **Build Command**: `pnpm build`
   - **Publish Directory**: `dist/public`
3. Aggiungi un file `_redirects` in `client/public/` con:
   ```
   /*    /index.html   200
   ```

### Server tradizionale (Apache/Nginx)

1. Esegui `pnpm build`
2. Carica il contenuto di `dist/public/` sul tuo server
3. Configura il server per reindirizzare tutte le route a `index.html` (SPA routing)

**Esempio Nginx:**
```nginx
server {
    listen 80;
    server_name betreception.com;
    root /var/www/betreception/dist/public;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }
}
```

## Struttura del progetto

```
client/
  src/
    pages/          ← Pagine (Home, Blog, ChiSiamo, Lidi, Privacy)
    components/     ← Componenti UI riutilizzabili (shadcn/ui)
    contexts/       ← React contexts (tema)
    hooks/          ← Custom hooks
    lib/            ← Utility
    App.tsx         ← Routes e layout
    main.tsx        ← Entry point
    index.css       ← Stili globali e design tokens
```

## Personalizzazione

- **Colori e font**: modifica `client/src/index.css`
- **Contenuti pagine**: modifica i file in `client/src/pages/`
- **Numero WhatsApp demo**: cerca `393484700565` nei file delle pagine e sostituisci con il tuo
- **Form contatto**: il form nella homepage invia i dati via `fetch` — configura l'endpoint nel componente `Home.tsx`

## Licenza

MIT
