# Attimia

Timer per meditare. Il sole sorge, attraversa il cielo e tramonta mentre il tempo passa.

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

## Prima di pubblicare online

Compila l’hosting in `src/utils/site.js`: serve all’informativa privacy.

## Cambiare una guida

In `public/data/techniques.json` sostituisci `id` (la parte dopo `watch?v=` nel link YouTube), `channel` e `seconds` (durata del video).

I video appartengono ai loro autori e si vedono nel player ufficiale di YouTube.

## Tecnologie

React (Hooks e Context API), React Router, Axios, Vite.

Piano e prototipo: [docs/PIANO.md](docs/PIANO.md). Presentazione: [docs/presentazione.pdf](docs/presentazione.pdf).
