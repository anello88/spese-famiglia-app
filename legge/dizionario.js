/* Dizionario: come parla Giuseppe  ->  come scrive la legge.
   "se": basta che la domanda contenga una di queste frasi (si riconoscono anche le forme simili:
         convoca/convocata/convocazione...).
   "aggiungi": parole della legge da cercare in piu'.
   "articoli": articoli da mettere in evidenza (codici dell'archivio, es. "cc-1136" = art. 1136 c.c.,
               "dispatt-66" = art. 66 disp. att. c.c.).
   Il dizionario aiuta solo a TROVARE i commi: il testo mostrato e' sempre quello della legge. */
var DIZIONARIO_LEGGE = [
  // --- assemblea ---
  { se: ["convocare", "convocazione", "convoca", "avviso di convocazione", "convocare assemblea"],
    aggiungi: "avviso di convocazione ordine del giorno giorni prima adunanza prima convocazione",
    articoli: ["dispatt-66"] },
  { se: ["entro quando", "quanti giorni", "termine", "preavviso", "giorni prima"],
    aggiungi: "giorni termine entro" },
  { se: ["seconda convocazione", "prima convocazione"], aggiungi: "seconda convocazione prima convocazione giorno successivo", articoli: ["cc-1136", "dispatt-66"] },
  { se: ["maggioranza", "maggioranze", "quorum", "quanti voti", "voti", "approvare", "approvazione", "delibera", "deliberare"],
    aggiungi: "maggioranza intervenuti valore edificio deliberazioni approvate voti", articoli: ["cc-1136"] },
  // "quanti millesimi servono" = maggioranza dell'assemblea (art. 1136), non le tabelle
  { se: ["quanti millesimi", "millesimi servono", "millesimi ci vogliono", "millesimi spettano", "millesimi occorrono", "con quanti millesimi", "che maggioranza", "quale maggioranza", "quorum"],
    aggiungi: "maggioranza intervenuti valore edificio deliberazioni approvate", articoli: ["cc-1136"] },
  { se: ["tabelle millesimali", "tabella millesimale", "rifare i millesimi", "correggere i millesimi", "rivedere i millesimi", "calcolo dei millesimi", "revisione millesimi"],
    aggiungi: "tabella millesimale valori proporzionali rettificati modificati", articoli: ["dispatt-68", "dispatt-69"] },
  { se: ["delega", "deleghe", "delegato", "farsi rappresentare"], aggiungi: "rappresentante delega scritta deleghe", articoli: ["dispatt-67"] },
  { se: ["verbale", "verbali"], aggiungi: "processo verbale registro dei verbali", articoli: ["cc-1136", "cc-1130"] },
  { se: ["videoconferenza", "assemblea online", "assemblea on line", "assemblea a distanza", "zoom"], aggiungi: "videoconferenza piattaforma elettronica", articoli: ["dispatt-66"] },
  { se: ["presidente", "segretario"], aggiungi: "presidente segretario verbale" },
  { se: ["assemblea straordinaria", "chiedere assemblea", "richiesta assemblea", "convocare i condomini"], aggiungi: "via straordinaria richiesta due condomini sesto valore", articoli: ["dispatt-66"] },
  { se: ["impugnare", "impugnazione", "contestare delibera", "annullare delibera", "annullamento", "delibera nulla", "delibera annullabile", "ricorso contro delibera"],
    aggiungi: "impugnazione annullamento autorita giudiziaria trenta giorni dissenziente astenuto assente annullabile", articoli: ["cc-1137"] },
  { se: ["ordine del giorno"], aggiungi: "ordine del giorno specifica indicazione", articoli: ["dispatt-66"] },

  // --- lavori ---
  { se: ["lavori straordinari", "lavori", "manutenzione straordinaria", "rifacimento", "ristrutturazione", "opere straordinarie"],
    aggiungi: "riparazioni straordinarie notevole entita manutenzione straordinaria opere innovazioni fondo speciale recupero",
    articoli: ["cc-1136", "cc-1135"] },
  { se: ["innovazione", "innovazioni", "migliorie", "nuove opere"], aggiungi: "innovazioni miglioramento uso piu comodo", articoli: ["cc-1120", "cc-1121", "cc-1136"] },
  { se: ["2/3", "2 3", "due terzi", "1/3", "1 3", "un terzo", "meta", "500 millesimi", "666 millesimi"], aggiungi: "due terzi un terzo meta valore edificio maggioranza", articoli: ["cc-1136"] },
  { se: ["urgenti", "urgenza", "lavori urgenti"], aggiungi: "urgente carattere urgente riferirne nella prima assemblea", articoli: ["cc-1135", "cc-1134"] },
  { se: ["fondo", "fondo lavori", "fondo cassa", "fondo speciale"], aggiungi: "fondo speciale di importo pari all ammontare dei lavori", articoli: ["cc-1135"] },
  { se: ["anticipato spese", "spese anticipate", "ho pagato io", "rimborso", "pagato di tasca"], aggiungi: "rimborso spese fatte gestione iniziativa individuale urgente", articoli: ["cc-1134"] },
  { se: ["barriere architettoniche", "disabili", "disabile", "handicap", "montascale", "servoscala", "ascensore per disabili", "rampa"],
    aggiungi: "barriere architettoniche portatori handicap servoscala", articoli: ["l13-2", "cc-1120"] },
  { se: ["risparmio energetico", "efficienza energetica", "cappotto", "isolamento termico", "fonti rinnovabili", "energia"],
    aggiungi: "contenimento consumo energetico fonti rinnovabili energia", articoli: ["l10-26", "cc-1120"] },
  { se: ["fotovoltaico", "fotovoltaici", "pannelli fotovoltaici", "pannelli solari", "impianto solare", "solare termico", "pannelli"],
    aggiungi: "produzione energia fonti solari rinnovabili utilizzazione fonti di energia contenimento consumo energetico lastrico solare",
    articoli: ["cc-1120", "cc-1122bis", "l10-26"] },
  { se: ["antenna", "parabola", "satellitare"],
    aggiungi: "impianti non centralizzati ricezione radiotelevisiva", articoli: ["cc-1122bis", "cc-1120"] },
  { se: ["videosorveglianza", "telecamere", "telecamera"], aggiungi: "videosorveglianza parti comuni", articoli: ["cc-1122ter"] },
  { se: ["sopraelevazione", "sopraelevare", "costruire sopra", "ultimo piano"], aggiungi: "sopraelevazione elevare nuovi piani ultimo piano", articoli: ["cc-1127"] },
  { se: ["lavori in casa", "lavori nell appartamento", "opere nell appartamento", "ristrutturare appartamento"], aggiungi: "opere unita immobiliare proprieta individuale preventiva notizia amministratore", articoli: ["cc-1122"] },
  { se: ["crollo", "distruzione", "perimento", "edificio crollato"], aggiungi: "perimento ricostruzione", articoli: ["cc-1128"] },

  // --- spese ---
  { se: ["spese", "chi paga", "ripartizione", "riparto", "dividere le spese", "quote"], aggiungi: "ripartizione spese proporzione valore contribuire", articoli: ["cc-1123"] },
  { se: ["ascensore", "scale", "scala"], aggiungi: "scale ascensori altezza piano", articoli: ["cc-1124"] },
  { se: ["solaio", "solai", "soffitto", "soffitti", "volte"], aggiungi: "soffitti volte solai", articoli: ["cc-1125"] },
  { se: ["lastrico solare", "terrazzo", "terrazza", "tetto", "copertura"], aggiungi: "lastrici solari tetti uso esclusivo", articoli: ["cc-1126", "cc-1117"] },
  { se: ["riscaldamento", "riscaldamento centralizzato", "distacco", "staccarsi", "staccarmi", "staccare", "rinunciare al riscaldamento", "condizionamento"],
    aggiungi: "impianto centralizzato riscaldamento condizionamento distaccarsi rinunziare", articoli: ["cc-1118"] },
  { se: ["moroso", "morosi", "morosita", "non paga", "non pagano", "debiti condominiali", "recupero crediti", "decreto ingiuntivo", "insoluti"],
    aggiungi: "riscossione contributi decreto di ingiunzione immediatamente esecutivo mora pagamento obbligazioni creditori",
    articoli: ["dispatt-63", "cc-1129"] },
  { se: ["sospendere servizi", "sospensione servizi", "staccare acqua", "sospendere"], aggiungi: "sospendere condomino moroso servizi comuni godimento separato mora semestre", articoli: ["dispatt-63"] },
  { se: ["vendita", "vende", "venduto", "compravendita", "nuovo proprietario", "vecchio proprietario", "compra", "comprato", "acquista", "subentra", "acquirente", "arretrati"],
    aggiungi: "subentra diritti obbligato solidalmente anno in corso precedente cede copia autentica titolo", articoli: ["dispatt-63"] },
  { se: ["creditori", "fornitore non pagato", "fornitore", "terzi creditori"], aggiungi: "creditori terzi escussione condomini morosi", articoli: ["dispatt-63"] },
  { se: ["ritenuta", "ritenuta d acconto", "4 per cento", "4%", "sostituto d imposta", "f24", "ditta", "ditte", "impresa", "fatture"], aggiungi: "ritenuta sostituto imposta appaltatore corrispettivi", articoli: ["dpr600-25ter", "dlgs33-40"] },

  // --- amministratore ---
  { se: ["amministratore", "amministratrice"], aggiungi: "amministratore" },
  { se: ["nomina", "nominare", "eleggere", "obbligatorio amministratore", "serve amministratore", "quando serve"], aggiungi: "nomina amministratore piu di otto", articoli: ["cc-1129", "cc-1136"] },
  { se: ["revoca", "revocare", "mandare via", "cacciare", "licenziare"], aggiungi: "revoca amministratore gravi irregolarita autorita giudiziaria", articoli: ["cc-1129", "dispatt-64"] },
  { se: ["durata", "quanto dura", "rinnovo", "scadenza incarico", "riconferma"], aggiungi: "durata un anno rinnovato eguale durata", articoli: ["cc-1129"] },
  { se: ["compenso", "parcella", "onorario", "quanto prende"], aggiungi: "compenso specificare analiticamente importo dovuto", articoli: ["cc-1129"] },
  { se: ["requisiti", "chi puo fare", "titolo di studio", "diploma", "corso", "formazione", "aggiornamento"],
    aggiungi: "requisiti diploma scuola secondaria formazione aggiornamento periodico corso", articoli: ["dispatt-71bis", "dm140-5"] },
  { se: ["dimissioni", "dimettersi", "dimissionario", "fine incarico", "passaggio di consegne", "consegne", "prorogatio"],
    aggiungi: "cessazione incarico consegna documentazione attivita urgenti ulteriori compensi dimissionario", articoli: ["cc-1129"] },
  { se: ["compiti", "doveri", "obblighi", "cosa deve fare", "attribuzioni"], aggiungi: "attribuzioni amministratore deve", articoli: ["cc-1130"] },
  { se: ["conto corrente", "conto", "banca", "iban"], aggiungi: "conto corrente postale bancario intestato condominio somme", articoli: ["cc-1129"] },
  { se: ["polizza", "assicurazione"], aggiungi: "polizza assicurazione responsabilita civile massimali", articoli: ["cc-1129"] },
  { se: ["rendiconto", "bilancio", "consuntivo", "conti"], aggiungi: "rendiconto condominiale voci entrata uscita registro contabilita riepilogo finanziario nota sintetica",
    articoli: ["cc-1130bis", "cc-1130"] },
  { se: ["preventivo", "bilancio preventivo"], aggiungi: "preventivo spese occorrenti durante anno", articoli: ["cc-1135"] },
  { se: ["registro", "registri", "anagrafe", "anagrafe condominiale"], aggiungi: "registro anagrafe condominiale verbali nomina revoca contabilita", articoli: ["cc-1130"] },
  { se: ["documenti", "visionare documenti", "copia documenti", "accesso atti", "giustificativi"], aggiungi: "prendere visione estrarre copia documenti giustificativi", articoli: ["cc-1129", "cc-1130bis"] },
  { se: ["rappresentanza", "rappresenta", "citare in giudizio", "fare causa", "lite", "liti", "causa"], aggiungi: "rappresentanza agire in giudizio convenuto liti", articoli: ["cc-1131", "cc-1132"] },
  { se: ["revisore", "revisione dei conti", "revisione contabile"], aggiungi: "revisore verifica contabilita", articoli: ["cc-1130bis"] },
  { se: ["consiglio di condominio", "consiglieri"], aggiungi: "consiglio di condominio consultive controllo", articoli: ["cc-1130bis"] },
  { se: ["targa", "cartello amministratore", "affissione dati"], aggiungi: "affissa indicazione generalita domicilio recapiti", articoli: ["cc-1129"] },
  { se: ["sito internet", "sito web", "area riservata"], aggiungi: "sito internet", articoli: ["dispatt-71ter"] },

  // --- regolamento e parti comuni ---
  { se: ["regolamento", "regolamento condominiale"], aggiungi: "regolamento di condominio", articoli: ["cc-1138"] },
  { se: ["animali", "cani", "gatti", "animale domestico"], aggiungi: "animali domestici possedere detenere", articoli: ["cc-1138"] },
  { se: ["multa", "multe", "sanzione", "sanzioni", "infrazione"], aggiungi: "sanzione infrazioni regolamento somma", articoli: ["dispatt-70"] },
  { se: ["parti comuni", "beni comuni", "cosa comune", "cortile", "portone", "facciata", "androne", "sottotetto", "parcheggio", "posti auto"],
    aggiungi: "parti comuni proprieta comune uso cosa comune", articoli: ["cc-1117", "cc-1102"] },
  { se: ["uso parti comuni", "usare il cortile", "occupare"], aggiungi: "servirsi cosa comune alterare destinazione", articoli: ["cc-1102"] },
  { se: ["destinazione d uso", "cambio destinazione"], aggiungi: "destinazioni d uso modificazioni tutela", articoli: ["cc-1117ter", "cc-1117quater"] },
  { se: ["supercondominio", "supercondomonio", "super condominio", "piu edifici", "complesso residenziale"], aggiungi: "piu edifici condomini parti comuni sessanta", articoli: ["cc-1117bis", "dispatt-67"] },
  { se: ["rappresentante di scala", "rappresentante della scala", "rappresentante del condominio", "eleggere un rappresentante", "nominare un rappresentante", "designare rappresentante"],
    aggiungi: "designare proprio rappresentante assemblea parti comuni piu condominii sessanta maggioranza quinto comma", articoli: ["dispatt-67", "cc-1136"] },
  { se: ["dividere parti comuni", "divisione"], aggiungi: "divisione indivisibilita", articoli: ["cc-1119"] },

  // --- persone ---
  { se: ["inquilino", "inquilini", "affittuario", "conduttore", "locatario", "in affitto"], aggiungi: "conduttore locazione oneri accessori voto", articoli: ["l392-9", "l392-10"] },
  { se: ["usufrutto", "usufruttuario", "nudo proprietario"], aggiungi: "usufruttuario nudo proprietario", articoli: ["dispatt-67"] },
  { se: ["comproprietari", "cointestato", "due proprietari", "coniugi"], aggiungi: "proprieta indivisa piu persone solo rappresentante", articoli: ["dispatt-67"] },

  // --- liti ---
  { se: ["mediazione", "conciliazione", "mediatore", "lite condominiale", "liti condominiali", "controversia", "controversie"], aggiungi: "mediazione condizione procedibilita controversie condominio", articoli: ["dispatt-71quater", "dlgs28-5ter", "dlgs28-5"] },
  { se: ["tribunale", "giudice competente", "foro", "competenza"], aggiungi: "giudice luogo beni comuni cause tra condomini", articoli: ["cpc-23"] },
  { se: ["dissenso", "non voglio partecipare alla causa", "dissociarsi"], aggiungi: "dissenso lite separare responsabilita", articoli: ["cc-1132"] },
];
if (typeof module !== "undefined" && module.exports) module.exports = DIZIONARIO_LEGGE;
