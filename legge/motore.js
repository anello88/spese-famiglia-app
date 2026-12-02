/* Motore di ricerca negli articoli di legge (BM25 sui commi + dizionario parole comuni).
   Funziona nella pagina (window.MotoreLegge) e in Node (require) per le prove.
   Non inventa niente: restituisce solo commi e note presenti nell'archivio, con un punteggio. */
(function (radice) {
  "use strict";

  var STOP = new Set(("a ad al alla alle allo ai agli all sui sugli sullo sull dell nell quel mio mia miei mie dice dicono dire detto mettere mette metto messo sapere vorrei volere cosa art articolo articoli comma commi disp att c anche avere c che chi ci come con contro cosa cui da dal dalla dalle dallo dai dagli de del della delle dello dei degli di e ed essere fa fra gli ha hanno i il in io la le lo loro ma me mi ne nei negli nel nella nelle nello noi non o per perche piu po puo quale quali quando quanto quanti quante quella quelle quello quelli questa queste questo questi se sei si sia sono su sua sue sul sulla sulle suo suoi tra tu un una uno vi viene vengono va vanno qual cosi dove sempre ogni ogn devo deve devono posso puo possono serve servono bisogna fare fatto essere stato stata").split(" "));

  // suffissi tolti per riconoscere parole della stessa famiglia (convocare / convocata / convocazione)
  var SUFFISSI = ["azioni", "azione", "izioni", "izione", "amenti", "amento", "imenti", "imento", "mente",
    "abili", "abile", "ibili", "ibile", "anze", "anza", "enze", "enza", "ando", "endo",
    "ati", "ate", "ata", "ato", "iti", "ite", "ita", "ito", "uti", "ute", "uta", "uto",
    "are", "ere", "ire", "ano", "ono", "ici", "ica", "ico", "ive", "iva", "ivi", "ivo",
    "i", "e", "a", "o"];

  function senzaAccenti(s) {
    return s.normalize("NFD").replace(/[̀-ͯ]/g, "");
  }

  // toglie i segni editoriali di Normattiva: ((testo modificato)) e ((283)) / (50)(51) = rimandi alle note
  function pulisciSegni(s) {
    return s.replace(/\(\(\s*\d+\s*\)\)/g, " ").replace(/(\(\d+\))+/g, " ").replace(/\(\(|\)\)/g, " ");
  }

  function radiceParola(w) {
    if (/^\d/.test(w)) return w;
    if (w.length === 4 && /[aeio]$/.test(w)) return w.slice(0, 3); // voto/voti -> vot
    if (w.length <= 4) return w;
    // famiglie di parole molto frequenti: condominio/condomini/condominiale, amministratore/amministrazione
    if (w.indexOf("condomin") === 0) return "condomin";
    if (w.indexOf("amministr") === 0) return "amministr";
    // verbi corti: votare/votato -> vot (come "voto"), pagare -> pag
    var m = w.match(/^([a-z]{3})(are|ato|ata|ati|ate|ere|ire)$/);
    if (m) return m[1];
    for (var i = 0; i < SUFFISSI.length; i++) {
      var s = SUFFISSI[i];
      if (w.length - s.length >= 4 && w.endsWith(s)) return w.slice(0, w.length - s.length);
    }
    return w;
  }

  function parole(testo) {
    var t = senzaAccenti(pulisciSegni(String(testo)).toLowerCase()).replace(/[’`]/g, "'");
    t = t.replace(/\b(\d+)\s*-?\s*(bis|ter|quater|quinquies|sexies)\b/g, "$1$2");
    var out = [];
    t.split(/[^a-z0-9]+/).forEach(function (w) {
      if (!w || STOP.has(w)) return;
      if (w.length < 2 && !/\d/.test(w)) return;
      out.push(radiceParola(w));
    });
    return out;
  }

  function oggiISO() {
    var d = new Date();
    return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  }

  // ---- costruzione dell'indice ----
  function crea(norme, dizionario, oggi) {
    oggi = oggi || oggiISO();
    var unita = [];   // ogni comma, nota o versione futura e' una "unita'" che si puo' citare
    var perId = {};
    var articoli = {};
    var domandePerId = {};
    norme.articoli.forEach(function (a) { a.commi.forEach(function (c) { if (c.domande) domandePerId[c.id] = c.domande; }); });
    norme.articoli.forEach(function (a) {
      articoli[a.id] = a;
      var atto = norme.atti[a.atto];
      var titolo = a.etichetta + " " + atto.sigla;
      // quale versione vale oggi: se la versione futura e' gia' in vigore, diventa quella principale
      var futuraAttiva = a.versione_futura && a.versione_futura.vigore_dal <= oggi;
      function aggiungi(tipo, x, extra) {
        var u = Object.assign({ id: x.id, tipo: tipo, articolo: a.id, titolo: titolo, rubrica: a.rubrica || "",
          testo: x.testo, n: x.n, rimandi: x.rimandi || [] }, extra || {});
        u.parole = parole((a.rubrica || "") + " " + (a.rubrica || "") + " " + x.testo);
        // domande tipiche (come le farebbe un amministratore): ognuna e' un piccolo testo a parte
        var dom = x.domande || (domandePerId[x.id.replace("-futuro", "")] || []);
        u.domande = dom.map(function (d) {
          var p = parole(d), tf = {};
          p.forEach(function (w) { tf[w] = (tf[w] || 0) + 1; });
          return { tf: tf, len: p.length };
        });
        unita.push(u);
        perId[u.id] = u;
      }
      a.commi.forEach(function (c) {
        aggiungi("comma", c, { stato: futuraAttiva ? "vecchio" : (a.vigore_dal > oggi ? "non_ancora" : "vigente"), vigore_dal: a.vigore_dal });
      });
      a.note.forEach(function (nt) { aggiungi("nota", nt, { stato: "nota", nota: nt.titolo }); });
      if (a.versione_futura) {
        a.versione_futura.commi.forEach(function (c) {
          aggiungi("comma", c, { stato: futuraAttiva ? "vigente" : "futuro", vigore_dal: a.versione_futura.vigore_dal });
        });
      }
    });
    // statistiche BM25
    var df = {}, totLung = 0;
    unita.forEach(function (u) {
      totLung += u.parole.length;
      u.tf = {};
      u.parole.forEach(function (w) { u.tf[w] = (u.tf[w] || 0) + 1; });
      Object.keys(u.tf).forEach(function (w) { df[w] = (df[w] || 0) + 1; });
    });
    var N = unita.length, media = totLung / N;
    // statistiche delle domande tipiche
    var dfD = {}, ND = 0, totD = 0;
    unita.forEach(function (u) {
      u.domande.forEach(function (d) {
        ND++; totD += d.len;
        Object.keys(d.tf).forEach(function (w) { dfD[w] = (dfD[w] || 0) + 1; });
      });
    });
    var mediaD = ND ? totD / ND : 1;
    function idfD(w) { var n = dfD[w] || 0; return Math.log(1 + (ND - n + 0.5) / (n + 0.5)); }
    var PESO_DOMANDE = 1.5;
    var diz = (dizionario || []).map(function (d) {
      return { se: d.se.map(function (f) { return parole(f).join(" "); }), aggiungi: parole(d.aggiungi), articoli: d.articoli || [] };
    });

    function idf(w) { var n = df[w] || 0; return Math.log(1 + (N - n + 0.5) / (n + 0.5)); }

    // riconosce "art. 1136", "articolo 66 disp att", "1117 bis"
    // Solo "art. N" / "articolo N", oppure un numero da 1100 a 1139 (articoli del c.c. sul condominio).
    // Un numero qualsiasi ("4%", "10 giorni", "piu' di 8") NON conta come articolo.
    function articoliCitati(domanda) {
      var t = senzaAccenti(domanda.toLowerCase());
      var eDispAtt = /disp|attuaz/.test(t);
      var trovati = [];
      var re = /\b(art(?:icolo|icoli)?\.?\s*)?(\d{1,4})\s*-?\s*(bis|ter|quater|quinquies|sexies)?\b/g, m;
      while ((m = re.exec(t))) {
        var n = parseInt(m[2], 10);
        var conArt = !!m[1];
        var codiceCivile = n >= 1100 && n <= 1139;
        if (!conArt && !codiceCivile) continue;
        var num = m[2] + (m[3] || "");
        var cand = Object.keys(articoli).filter(function (id) {
          var a = articoli[id];
          if (a.id.split("-").slice(1).join("") !== num) return false;
          if (codiceCivile) return a.atto === "cc";
          return eDispAtt ? a.atto === "dispatt" : a.atto !== "cc";
        });
        // un solo articolo possibile: spinta forte; piu' leggi con lo stesso numero: spinta piccola
        cand.forEach(function (id) { trovati.push({ id: id, peso: cand.length === 1 ? 3 : 1 }); });
      }
      return trovati;
    }

    function cerca(domanda, opzioni) {
      opzioni = opzioni || {};
      var q = parole(domanda);
      var frase = " " + q.join(" ") + " ";
      var pesi = {};
      q.forEach(function (w) { pesi[w] = Math.max(pesi[w] || 0, 1); });
      var spinte = {}; // articoli suggeriti dal dizionario
      var usati = [];
      var tradotte = {}; // parole della domanda "capite" dal dizionario
      diz.forEach(function (d) {
        var prese = d.se.filter(function (f) { return f && frase.indexOf(" " + f + " ") >= 0; });
        var colpi = prese.length;
        prese.forEach(function (f) { f.split(" ").forEach(function (w) { tradotte[w] = true; }); });
        if (!colpi) return;
        usati.push(d);
        d.aggiungi.forEach(function (w) { if (!pesi[w]) pesi[w] = 0.6; });
        // piu' frasi dello stesso argomento nella domanda = argomento piu' sicuro
        d.articoli.forEach(function (id) { spinte[id] = (spinte[id] || 0) + Math.min(colpi, 2); });
      });
      articoliCitati(domanda).forEach(function (x) { spinte[x.id] = (spinte[x.id] || 0) + x.peso; });
      var k1 = 1.2, b = 0.6;
      var proprieQ = q.filter(function (w, i) { return q.indexOf(w) === i; });
      var ris = [];
      unita.forEach(function (u) {
        if (u.stato === "vecchio" && !opzioni.ancheVecchi) return;
        var s = 0, coperte = 0;
        Object.keys(pesi).forEach(function (w) {
          var f = u.tf[w];
          if (!f) return;
          coperte += pesi[w];
          s += pesi[w] * idf(w) * (f * (k1 + 1)) / (f + k1 * (1 - b + b * u.parole.length / media));
        });
        s *= 1 + 0.15 * coperte;                     // premia chi contiene piu' parole della domanda
        // somiglianza con la domanda tipica piu' vicina (solo parole scritte da Giuseppe, non quelle del dizionario)
        var sD = 0;
        u.domande.forEach(function (d) {
          var x = 0, prese = 0;
          proprieQ.forEach(function (w) {
            var f = d.tf[w];
            if (!f) return;
            prese++;
            x += idfD(w) * (f * (k1 + 1)) / (f + k1 * (1 - b + b * d.len / mediaD));
          });
          x *= 1 + 0.25 * prese;
          if (x > sD) sD = x;
        });
        s += PESO_DOMANDE * sD;
        if (s <= 0 && !spinte[u.articolo]) return;
        if (spinte[u.articolo]) s += 2.5 * spinte[u.articolo] + 0.3 * s * Math.min(spinte[u.articolo], 2);
        if (u.tipo === "nota") s *= 0.8;
        ris.push({ u: u, punti: s });
      });
      ris.sort(function (x, y) { return y.punti - x.punti; });
      // risultato debole? quante parole della domanda (non quelle aggiunte dal dizionario) stanno nel primo comma
      var proprie = q.filter(function (w, i) { return q.indexOf(w) === i; });
      var primo = ris[0];
      var prese = primo ? proprie.filter(function (w) {
        return primo.u.tf[w] || tradotte[w] || primo.u.domande.some(function (d) { return d.tf[w]; });
      }) : [];
      // parole della domanda che non compaiono in NESSUNA norma caricata (es. IMU, TARI, Palermo),
      // restituite come le ha scritte Giuseppe
      var originali = {};
      senzaAccenti(pulisciSegni(String(domanda)).toLowerCase()).split(/[^a-z0-9]+/).forEach(function (w) {
        var r = parole(w)[0];
        if (r && !originali[r]) originali[r] = w;
      });
      var assenti = proprie.filter(function (w) { return !df[w] && !dfD[w] && !tradotte[w] && !/^\d+$/.test(w); })
        .map(function (w) { return originali[w] || w; });
      // "debole" forte: il primo comma copre meno di meta' della domanda E ci sono parole che la legge non usa mai
      var debole = !primo || (prese.length < proprie.length / 2 && assenti.length > 0);
      return { risultati: ris.slice(0, opzioni.quanti || 30), parole: Object.keys(pesi), dizionario: usati.length,
               debole: debole, paroleTrovate: prese.map(function (w) { return originali[w] || w; }), paroleAssenti: assenti };
    }

    return { cerca: cerca, unita: unita, perId: perId, articoli: articoli, parole: parole, oggi: oggi };
  }

  var api = { crea: crea, parole: parole, pulisciSegni: pulisciSegni, oggiISO: oggiISO };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else radice.MotoreLegge = api;
})(typeof window !== "undefined" ? window : this);
