# Piano di progetto: Attimia

Sito per meditare. Il sole sorge, attraversa il cielo e tramonta mentre il tempo passa: il paesaggio è il timer.

## Funzionalità

| Funzionalità | Motivo |
|---|---|
| Timer da 1 a 180 minuti, con durate rapide | Requisito principale |
| Avvia, pausa, riprendi, ricomincia | Requisito |
| Campana a fine sessione | Chi medita ha gli occhi chiusi |
| Suoni di sottofondo: pioggia, mare, vento | Presenti nelle app simili (Insight Timer, Medito, Calm) |
| Pagine sulle tecniche, con immagini e testo | Requisito: riferimenti alla meditazione |
| Ogni tecnica ha una guida vocale: un video YouTube incorporato e sincronizzato con il timer | Leggere una tecnica e poi restare soli con un timer non basta |
| Privacy, cookie e consenso prima dei video | Base di ogni sito: YouTube si carica solo se l’utente accetta |
| Layout responsive | Requisito |

Fuori dal progetto: account, statistiche.

## Prototipo

![Prototipo](prototipo.svg)

## Struttura

```
src/
  components/  pezzi di interfaccia riutilizzabili
  pages/       una pagina per ogni rotta
  store/       stato globale (reducer + Context)
  hooks/       hook personalizzati
  utils/       funzioni senza interfaccia (tempo, audio)
  style/       CSS
public/
  data/        testi delle tecniche, letti con Axios
  images/      illustrazioni SVG
```

## Rotte

| Rotta | Pagina |
|---|---|
| `/` | Timer |
| `/tecniche` | Elenco delle tecniche |
| `/tecniche/:id` | Dettaglio di una tecnica |
| `/privacy` | Informativa privacy |
| `/cookie` | Cookie e gestione del consenso |
| `*` | Pagina non trovata |

## Stati del timer

`idle` → avvia → `running` ⇄ `paused` → tempo scaduto → `finished`

"Ricomincia" riporta sempre a `idle`.
