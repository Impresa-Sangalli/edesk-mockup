# eDesk – mockup nuova gestione segnalazioni

Prototipo statico (HTML/CSS/JS, nessuna dipendenza) delle schermate proposte per il modulo Segnalazioni di eDesk.

## Tab

| Pagina | Tab | Stato |
| --- | --- | --- |
| `index.html` | Da assegnare | Nuovo |
| `in-carico.html` | In carico | In corso |
| `da-chiudere.html` | Da chiudere | Eseguito |
| `chiuse.html` | Chiuse / Annullate | Chiuso, Annullato |

## Viste per ruolo

Il selettore **Vista** nel menu laterale (o `?ruolo=` nell'indirizzo) cambia cosa si vede:

| Vista | Tab visibili | Cosa vede |
| --- | --- | --- |
| Operatore (call center) | Da assegnare, Chiuse/Annullate | Assegna le segnalazioni ai coordinatori |
| Coordinatore | In carico, Da chiudere, Chiuse/Annullate | Solo le attività assegnate a lui |
| Responsabile | Tutti | Tutte le attività, raggruppate per coordinatore |

Dati di esempio, nessun collegamento al sistema reale. Le azioni (assegna, segna eseguita, chiudi) simulano solo il passaggio tra tab.
