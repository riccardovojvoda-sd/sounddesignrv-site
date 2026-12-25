// Rimandi dentro le schede progetto e le pagine video (dal 21/10/2026): chi arriva da un video deve trovare
// servizi, guide, contatti e altri lavori senza tornare al menu.
// Per genere: la domanda del riquadro contatto e il "profilo" con cui lib/correlati.js sceglie le guide.
module.exports = {
  generi: {
    spot: {
      guide: { argomento: ["consegna-materiali", "musica-diritti"], per_chi: ["agenzia"], categoria: "Brief" },
      it: "Sonorizziamo il tuo spot", en: "Let's give your commercial its sound", fr: "Donnons du son à votre spot"
    },
    branded: {
      guide: { argomento: ["effetti-sonori", "consegna-materiali"], per_chi: ["agenzia", "regista-produzione"], categoria: "Sound design" },
      it: "Sonorizziamo il tuo branded content", en: "Let's give your branded content its sound", fr: "Donnons du son à votre branded content"
    },
    corporate: {
      guide: { argomento: ["musica-diritti", "voce"], per_chi: ["regista-produzione"], categoria: "Musica e diritti" },
      it: "Sonorizziamo il tuo video aziendale", en: "Let's give your corporate video its sound", fr: "Donnons du son à votre vidéo d'entreprise"
    },
    film: {
      guide: { argomento: ["presa-diretta", "consegna-materiali"], per_chi: ["regista-produzione", "montatore"], categoria: "Presa diretta" },
      it: "Chiudiamo insieme l'audio del tuo film", en: "Let's finish your film's sound together", fr: "Finalisons ensemble le son de votre film"
    }
  },
  // Ogni collegamento porta alla pagina di servizio dettagliata, col suo nome (25/12/2026). Qui sotto: nome della pagina (slug IT).
  servizi: {
    "presa-diretta": "fonico-di-presa-diretta",
    "installazioni": "audio-immersivo-per-installazioni-musei-e-planetari",
    "voce": "voice-over-e-doppiaggio",
    "musica": "musica-originale-per-spot-e-video-aziendali"
  },
  // il primo collegamento ("post-produzione", sempre presente) dipende dal tipo di lavoro
  postPerGenere: {
    spot: "sound-design-per-spot", branded: "post-produzione-audio",
    corporate: "sound-design-per-video-aziendali", film: "post-produzione-audio-per-film"
  },
  // eccezioni per singolo lavoro: i documentari, e Arcadia che ha già la pagina delle installazioni
  postPerProgetto: {
    "arcadia-earth": "post-produzione-audio",
    "autarcie-tigers-ii": "audio-per-documentari",
    "cda-50-il-viaggio": "audio-per-documentari",
    "fca-heritage": "audio-per-documentari",
    "hotel-turismo": "audio-per-documentari",
    "iso-rivolta-chronicles": "audio-per-documentari",
    "marine-drive": "audio-per-documentari",
    "murano-sottovuoto": "audio-per-documentari",
    "popenguine": "audio-per-documentari",
    "the-missing-head": "audio-per-documentari",
    "tintoretto": "audio-per-documentari"
  },
  // ruolo del portfolio -> riquadro di Servizi (la post-produzione c'è sempre)
  ruoloServizio: { "presa-diretta": "presa-diretta", voce: "voce", composizione: "musica", selezione: "musica" },
  // progetti che aggiungono un servizio fuori dai ruoli
  progettoServizio: { "arcadia-earth": "installazioni" }
};
