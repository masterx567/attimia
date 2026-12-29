# Attimia

Timer per meditare. Il sole sorge, attraversa il cielo e tramonta mentre il tempo passa.

**Sito online:** https://masterx567.github.io/attimia/

![Sessione in corso: il sole attraversa il cielo mentre il timer scorre](docs/img/desktop-sessione.png)

<p>
  <img src="docs/img/mobile-dettaglio.png" width="260" alt="Pagina di una tecnica su telefono">
  <img src="docs/img/mobile-sessione.png" width="260" alt="Sessione in corso su telefono">
</p>

## Avvio

```
npm install
npm run dev
```

Altri comandi: `npm test`, `npm run lint`, `npm run build`.

## Cosa fa

- Timer da 1 a 180 minuti, con pausa, ripresa e campana finale
- Suoni di sottofondo generati dal browser: pioggia, mare, vento
- Quattro tecniche illustrate, ognuna con una meditazione guidata su YouTube sincronizzata con il timer
- La sessione continua mentre si naviga tra le pagine; con una guida video va in pausa

## Pubblicazione

A ogni push su `main`, GitHub Actions esegue lint, test e build, poi pubblica il sito su GitHub Pages.
Titolare, contatto e hosting indicati nella pagina Privacy sono in `src/utils/site.js`.

## Cambiare una guida

In `public/data/techniques.json` sostituisci `id` (la parte dopo `watch?v=` nel link YouTube), `channel` e `seconds` (durata del video).

I video appartengono ai loro autori e si vedono nel player ufficiale di YouTube.

## Tecnologie

React (Hooks e Context API), React Router, Axios, Vite.

Piano e prototipo: [docs/PIANO.md](docs/PIANO.md). Presentazione: [docs/presentazione.pdf](docs/presentazione.pdf).
