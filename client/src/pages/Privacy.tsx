import { ArrowLeft } from "lucide-react";
import { Link } from "wouter";

/*
 * DESIGN: Mediterranean Tech-Craft — Privacy Policy
 * Consistent with main site styling
 */

export default function Privacy() {
  return (
    <div className="min-h-screen" style={{ background: "#FAFAF7" }}>
      <div className="container max-w-3xl py-20 lg:py-28">
        <Link href="/">
          <span
            className="inline-flex items-center gap-2 text-sm font-medium mb-10 cursor-pointer hover:opacity-80 transition-opacity"
            style={{ color: "#C4603C", fontFamily: "'Work Sans', sans-serif" }}
          >
            <ArrowLeft className="w-4 h-4" />
            Torna alla home
          </span>
        </Link>

        <h1
          className="text-3xl sm:text-4xl font-bold mb-4"
          style={{
            color: "#3D4F2F",
            fontFamily: "'Space Grotesk', sans-serif",
          }}
        >
          Informativa sulla Privacy
        </h1>
        <p
          className="text-sm mb-12"
          style={{
            color: "#7a8a6e",
            fontFamily: "'Work Sans', sans-serif",
          }}
        >
          Ultimo aggiornamento: Marzo 2026
        </p>

        <div
          className="space-y-8"
          style={{
            color: "#3D4F2F",
            fontFamily: "'Work Sans', sans-serif",
            lineHeight: 1.8,
            fontSize: "15px",
          }}
        >
          <section>
            <h2
              className="text-xl font-bold mb-3"
              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
            >
              1. Titolare del trattamento
            </h2>
            <p>
              Il titolare del trattamento dei dati personali è il gestore del
              servizio "BET", contattabile tramite il modulo
              presente sul sito o via WhatsApp al numero indicato nella sezione
              contatti.
            </p>
          </section>

          <section>
            <h2
              className="text-xl font-bold mb-3"
              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
            >
              2. Dati raccolti
            </h2>
            <p className="mb-3">
              Attraverso il modulo di contatto presente sul sito, raccogliamo i
              seguenti dati forniti volontariamente dall'utente:
            </p>
            <ul className="list-disc pl-6 space-y-1">
              <li>Nome e cognome</li>
              <li>Nome della struttura/attività</li>
              <li>Numero di telefono</li>
              <li>Messaggio (opzionale)</li>
            </ul>
          </section>

          <section>
            <h2
              className="text-xl font-bold mb-3"
              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
            >
              3. Finalità del trattamento
            </h2>
            <p>
              I dati raccolti vengono utilizzati esclusivamente per rispondere
              alle richieste di informazioni e preventivi inviate dall'utente, e
              per fornire il servizio di BET. I dati non
              vengono utilizzati per finalità di marketing non richieste.
            </p>
          </section>

          <section>
            <h2
              className="text-xl font-bold mb-3"
              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
            >
              4. Base giuridica
            </h2>
            <p>
              Il trattamento dei dati è basato sul consenso dell'utente,
              espresso mediante l'invio volontario del modulo di contatto, e
              sull'esecuzione di misure precontrattuali adottate su richiesta
              dell'interessato (art. 6, par. 1, lett. a) e b) del GDPR).
            </p>
          </section>

          <section>
            <h2
              className="text-xl font-bold mb-3"
              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
            >
              5. Conservazione dei dati
            </h2>
            <p>
              I dati personali vengono conservati per il tempo strettamente
              necessario a soddisfare le finalità per cui sono stati raccolti e
              comunque non oltre 12 mesi dalla raccolta, salvo obblighi di legge
              che ne richiedano una conservazione più lunga.
            </p>
          </section>

          <section>
            <h2
              className="text-xl font-bold mb-3"
              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
            >
              6. Condivisione dei dati
            </h2>
            <p>
              I dati non vengono venduti, ceduti o condivisi con terze parti a
              fini commerciali. Possono essere trattati da fornitori di servizi
              tecnici (hosting, servizi email) esclusivamente per le finalità
              sopra indicate e nel rispetto del GDPR.
            </p>
          </section>

          <section>
            <h2
              className="text-xl font-bold mb-3"
              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
            >
              7. Servizio demo WhatsApp
            </h2>
            <p>
              La funzione "Prova la demo" consente all'utente di testare il
              servizio di BET tramite WhatsApp. I messaggi
              inviati durante la demo vengono elaborati automaticamente e non
              vengono conservati oltre la sessione di prova. Il numero di
              telefono dell'utente viene utilizzato esclusivamente per la
              conversazione demo.
            </p>
          </section>

          <section>
            <h2
              className="text-xl font-bold mb-3"
              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
            >
              8. Cookie e analytics
            </h2>
            <p>
              Il sito utilizza Umami Analytics, un servizio di analisi web che
              rispetta la privacy e non utilizza cookie di tracciamento. I dati
              raccolti sono anonimi e aggregati, e non consentono
              l'identificazione dell'utente.
            </p>
          </section>

          <section>
            <h2
              className="text-xl font-bold mb-3"
              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
            >
              9. Diritti dell'interessato
            </h2>
            <p className="mb-3">
              In conformità al GDPR (Regolamento UE 2016/679), l'utente ha
              diritto di:
            </p>
            <ul className="list-disc pl-6 space-y-1">
              <li>Accedere ai propri dati personali</li>
              <li>Richiedere la rettifica o la cancellazione dei dati</li>
              <li>Opporsi al trattamento</li>
              <li>Richiedere la limitazione del trattamento</li>
              <li>Richiedere la portabilità dei dati</li>
              <li>Revocare il consenso in qualsiasi momento</li>
            </ul>
            <p className="mt-3">
              Per esercitare i propri diritti, l'utente può contattare il
              titolare del trattamento tramite il modulo di contatto presente sul
              sito.
            </p>
          </section>

          <section>
            <h2
              className="text-xl font-bold mb-3"
              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
            >
              10. Modifiche alla presente informativa
            </h2>
            <p>
              Il titolare si riserva il diritto di modificare la presente
              informativa in qualsiasi momento. Le modifiche saranno pubblicate
              su questa pagina con indicazione della data di ultimo
              aggiornamento.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
