---
tipo: progetto
stato: Sito pubblicato; pagina regalo BRIEF 29 pronta in locale, da controllare e pubblicare
percorso: ~/progetti/artree-site
aggiornato: 2026-12-16
avanzamento:
avanzamento-nota: "stima non assegnata: pagina regalo locale, pubblicazione e prove browser mancanti; criteri di pesatura assenti"
---
# AR Tree sito

Pagine statiche italiano/inglese: presentazione, assistenza e privacy. Stile derivato da tombola-site, palette blu dell’app e asset originali Addobbo. Le pagine originarie non hanno script o dipendenze.

Pubblicato su https://robchdev.github.io/artree-site/ dal branch main. Pagine Home, support/ e privacy/ e relative versioni en/ verificate HTTP 200 tramite gh; stato Pages built. Verificata esistenza di link e asset locali delle sei pagine. Nessuna verifica visiva browser eseguita.

Da fare: eventuali aggiornamenti contenuti dopo la revisione Apple.


## BRIEF 29 — pagina regalo — 2026-12-16

Aggiunta gift/ con HTML, CSS, controller JavaScript e decoder zlib/base64url in sei lingue, fallback inglese. Mittente da fragment con textContent, messaggio sempre nascosto; pulsanti app e App Store e istruzione per tornare al link dopo l’installazione. Gestiti fragment assente/rotto/versione sconosciuta. CSP vieta connessioni e asset esterni; nessuna analitica, cookie o persistenza web. Privacy IT/EN aggiornata: contenuto nel fragment, conservazione locale nell’app, condivisione del link non cifrato. Scelta e motivo: decompressione locale via API browser, senza dipendenze esterne o trasmissione del contenuto a GitHub Pages; limiti coerenti con l’app contro input ostili.

Verificati in Node i payload generati dallo Swift originale (emoji e ZWJ, 200 caratteri, limiti, versioni e dati rotti), controller reale nelle sei lingue/fallback con DOM simulato e stati validi/assenti/rotti. Sette coppie di colori CSS misurate, rapporti da 5,77:1 a 15,22:1: non verificano il rendering. Prove browser bloccate da sandbox e richieste esterne fallite con «approval request failed». Nessuna prova visiva, tastiera, VoiceOver o verifica responsive reale. Nessun commit, push o pubblicazione per istruzione del brief.

Da fare: controllo browser/iPhone e pubblicazione a cura dell’utente, poi WhatsApp → pagina → app (con/senza installazione), sei lingue/fallback, mittenti lunghi, fragment errati, assenza di richieste col payload, focus/tastiera/zoom e larghezze 280/320/414 px. Il nuovo URL pubblico non è stato verificato. Non è stato eseguito il giro completo. Avanzamento percentuale non assegnato: criteri di pesatura assenti. Report completo nel Docs/STATUS.md del progetto Addobbo.
