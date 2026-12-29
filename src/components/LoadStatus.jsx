export function LoadStatus({ status }) {
  return status === 'error'
    ? <p role="alert">Non riesco a caricare le tecniche.<br />Controlla la connessione e ricarica la pagina.</p>
    : <p role="status">Caricamento…</p>
}
