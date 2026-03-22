import { Link, useParams } from "wouter";
import { ArrowLeft, Calendar, Clock, MessageCircle, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { blogArticles } from "./Blog";
import { useState, useEffect, useRef } from "react";

/*
 * DESIGN: Mediterranean Tech-Craft (consistent with Home.tsx)
 */

function useInView(threshold = 0.15) {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setIsVisible(true); observer.disconnect(); } },
      { threshold }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [threshold]);
  return { ref, isVisible };
}

function AnimatedSection({ children, className = "", delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  const { ref, isVisible } = useInView();
  return (
    <div ref={ref} className={className} style={{ opacity: isVisible ? 1 : 0, transform: isVisible ? "translateY(0)" : "translateY(28px)", transition: `opacity 0.7s ease-out ${delay}s, transform 0.7s ease-out ${delay}s` }}>
      {children}
    </div>
  );
}

// Full article content mapped by slug
const articleContent: Record<string, { sections: { heading: string; body: string }[]; conclusion: string }> = {
  "receptionist-digitale-whatsapp-ristoranti": {
    sections: [
      {
        heading: "Cos'è un receptionist digitale per ristoranti",
        body: `Un receptionist digitale è un assistente virtuale che gestisce le conversazioni con i clienti su WhatsApp in modo completamente autonomo. A differenza dei classici chatbot con menu a pulsanti ("premi 1 per prenotare, premi 2 per informazioni"), un receptionist digitale conversa in linguaggio naturale, esattamente come farebbe un collaboratore esperto.\n\nIl cliente scrive un messaggio — anche con errori, abbreviazioni o frasi confuse — e il receptionist comprende l'intenzione, risponde con educazione e professionalità, e porta a termine la prenotazione senza bisogno di intervento umano.\n\nQuesto tipo di tecnologia è particolarmente adatto ai ristoranti perché il flusso di comunicazione è prevedibile: il cliente vuole prenotare un tavolo, chiedere informazioni sul menu, modificare o cancellare una prenotazione. Sono operazioni ripetitive che occupano ore di lavoro ogni giorno.`
      },
      {
        heading: "Come funziona nella pratica",
        body: `Il receptionist digitale si collega a un numero WhatsApp dedicato — una SIM separata dal tuo numero personale. Quando un cliente scrive a quel numero, il receptionist:\n\n1. Saluta il cliente con un tono formale e accogliente, adattandosi all'orario (buongiorno/buonasera)\n2. Comprende la richiesta, anche se scritta in modo informale\n3. Controlla la disponibilità in tempo reale consultando il tuo sistema di prenotazioni\n4. Propone gli orari disponibili e raccoglie tutti i dati necessari (nome, numero persone, orario)\n5. Conferma la prenotazione e la registra automaticamente\n\nTutto questo avviene in pochi secondi, 24 ore su 24. Il tuo telefono personale non viene toccato: ricevi solo una notifica quando ci sono situazioni che richiedono la tua attenzione, come richieste speciali o feste.`
      },
      {
        heading: "I vantaggi concreti per il ristoratore",
        body: `Il primo vantaggio è il tempo. Un ristoratore medio passa 2-3 ore al giorno rispondendo a messaggi e telefonate per prenotazioni. Con un receptionist digitale, quel tempo torna a disposizione per ciò che conta davvero: accogliere i clienti, curare la cucina, gestire il personale.\n\nIl secondo vantaggio è economico. Un addetto al telefono costa almeno 1.700€ al mese tra stipendio, contributi e gestione. Un receptionist digitale parte da 99€ al mese — un risparmio di oltre 19.000€ all'anno.\n\nIl terzo vantaggio è la costanza. Il receptionist non ha giornate storte, non si ammala, non va in ferie. Risponde sempre con lo stesso tono professionale, in 3 secondi, anche a Ferragosto alle 3 di notte.\n\nInfine, il receptionist parla 4 lingue (italiano, inglese, tedesco, francese), accogliendo i turisti stranieri nella loro lingua — un dettaglio che può fare la differenza tra una prenotazione persa e un cliente fidelizzato.`
      },
      {
        heading: "A chi è adatto",
        body: `Il receptionist digitale è ideale per ristoranti, trattorie, pizzerie e agriturismi che ricevono prenotazioni via WhatsApp o telefono. È particolarmente utile per:\n\n- Strutture in zone turistiche con clientela internazionale\n- Ristoranti con alta stagionalità (estate, festività)\n- Locali dove il titolare è anche in cucina e non può rispondere al telefono\n- Attività che vogliono offrire un servizio di prenotazione professionale senza assumere personale dedicato\n\nNon serve alcuna competenza tecnica: la configurazione viene fatta su misura dal nostro team in pochi giorni, e il titolare controlla tutto da un pannello semplicissimo accessibile dal telefono.`
      },
    ],
    conclusion: "Un receptionist digitale WhatsApp non è un lusso tecnologico: è uno strumento pratico che libera tempo, riduce i costi e migliora l'esperienza dei tuoi clienti. Se la tua attività riceve prenotazioni, vale la pena provarlo.",
  },
  "gestione-prenotazioni-ombrelloni-automatica": {
    sections: [
      {
        heading: "Il problema delle prenotazioni negli stabilimenti balneari",
        body: `Ogni estate, i titolari di lidi e stabilimenti balneari affrontano lo stesso problema: decine di messaggi e telefonate al giorno per prenotare ombrelloni, lettini e cabine. Il telefono squilla continuamente, i messaggi WhatsApp si accumulano, e inevitabilmente qualche richiesta va persa.\n\nIl problema si amplifica nei weekend e durante i ponti festivi, quando la domanda è altissima e il personale è già impegnato con i clienti presenti. Rispondere a tutti in tempi ragionevoli diventa impossibile, e ogni messaggio non risposto è un potenziale cliente perso.\n\nA questo si aggiunge la complessità della gestione: file diverse con prezzi diversi, abbonamenti settimanali e mensili, clienti abituali che vogliono "il solito posto", turisti stranieri che scrivono in inglese o tedesco.`
      },
      {
        heading: "Come funziona l'automazione per i lidi",
        body: `Un receptionist digitale per stabilimenti balneari funziona esattamente come per i ristoranti, ma è configurato per gestire la specificità del settore balneare:\n\n- Conosce la mappa del tuo stabilimento: file, posizioni, zone (prima fila, seconda fila, zona relax)\n- Sa i prezzi per ogni tipologia e periodo (feriale, festivo, alta stagione)\n- Gestisce abbonamenti settimanali e mensili\n- Propone alternative quando la posizione richiesta non è disponibile\n- Registra automaticamente ogni prenotazione nel tuo sistema\n\nIl cliente scrive su WhatsApp: "Vorrei un ombrellone in prima fila per sabato". Il receptionist controlla la disponibilità, propone le opzioni, conferma la prenotazione e registra tutto. In 30 secondi, senza che tu debba alzare un dito.`
      },
      {
        heading: "Il gestionale: tutto sotto controllo",
        body: `Ogni prenotazione viene registrata in un pannello di controllo accessibile da qualsiasi dispositivo: il computer dell'ufficio, il tablet alla cassa, o il monitor alla reception del lido.\n\nIl gestionale mostra in tempo reale:\n- Quali ombrelloni sono prenotati e quali sono liberi\n- Le prenotazioni del giorno con tutti i dettagli\n- Lo storico delle prenotazioni per ogni cliente\n- Le statistiche di occupazione\n\nNon serve scaricare nessuna app e non serve formazione: è un pannello web semplice e intuitivo, pensato per chi deve lavorare, non per chi ama la tecnologia.`
      },
      {
        heading: "Il vantaggio competitivo",
        body: `In un mercato dove la maggior parte degli stabilimenti gestisce ancora le prenotazioni con carta e penna o con messaggi WhatsApp manuali, offrire un sistema di prenotazione automatico e professionale è un vantaggio competitivo significativo.\n\nI clienti apprezzano la rapidità (risposta in 3 secondi), la disponibilità (24/7) e la professionalità del servizio. I turisti stranieri si sentono accolti nella loro lingua. E tu puoi concentrarti su ciò che conta: far vivere ai tuoi clienti una giornata al mare indimenticabile.\n\nIl costo? A partire da 99€ al mese — una frazione di quello che spenderesti per un addetto dedicato alle prenotazioni.`
      },
    ],
    conclusion: "Automatizzare le prenotazioni del tuo stabilimento balneare non significa perdere il tocco personale. Significa liberare te e il tuo staff per dedicarvi all'accoglienza vera, quella che si fa guardando il cliente negli occhi.",
  },
  "chatbot-whatsapp-vs-receptionist-digitale": {
    sections: [
      {
        heading: "Il problema dei chatbot tradizionali",
        body: `Quando si parla di automazione su WhatsApp, la prima cosa che viene in mente sono i chatbot con menu a pulsanti: "Premi 1 per prenotare, premi 2 per informazioni, premi 3 per parlare con un operatore". Questi sistemi esistono da anni e hanno un problema fondamentale: sono frustranti.\n\nIl cliente vuole scrivere "Vorrei un tavolo per sabato sera, siamo in 4" e ricevere una risposta diretta. Invece si trova a navigare menu, premere numeri, e spesso finisce per abbandonare la conversazione. Il risultato? Prenotazioni perse e clienti irritati.\n\nI chatbot tradizionali funzionano con regole rigide: se il messaggio del cliente non corrisponde esattamente a un pattern previsto, il bot non sa cosa fare. Errori di battitura, abbreviazioni, frasi colloquiali — tutto diventa un ostacolo.`
      },
      {
        heading: "Come funziona un receptionist digitale",
        body: `Un receptionist digitale è fondamentalmente diverso. Non segue menu o regole rigide: comprende il linguaggio naturale e conversa come una persona vera.\n\nQuando un cliente scrive "Buonasera, avete un tavolo x sab sera? Siamo in 4 + 2 bimbi", il receptionist capisce perfettamente: tavolo per 6 persone (4 adulti + 2 bambini), sabato sera. Risponde con un tono formale e accogliente, propone gli orari disponibili, e porta a termine la prenotazione.\n\nLa differenza sta nella tecnologia sottostante. I chatbot tradizionali usano alberi decisionali (if-then-else). Un receptionist digitale usa intelligenza artificiale generativa, addestrata specificamente per il settore della ristorazione e dell'ospitalità.\n\nIl risultato è una conversazione fluida, naturale, che il cliente non distingue da quella con un collaboratore umano.`
      },
      {
        heading: "Le differenze che contano",
        body: `Ecco un confronto pratico tra le due soluzioni:\n\nComprensione del linguaggio: il chatbot richiede messaggi precisi, il receptionist capisce qualsiasi formulazione.\n\nGestione degli errori: il chatbot si blocca, il receptionist chiede chiarimenti in modo naturale.\n\nTono della conversazione: il chatbot è meccanico, il receptionist è professionale e caldo.\n\nLingue: il chatbot di solito funziona solo in italiano, il receptionist parla 4 lingue.\n\nMessaggi vocali: il chatbot non li gestisce, il receptionist li ascolta e comprende.\n\nAdattabilità: il chatbot segue uno script fisso, il receptionist si adatta al contesto della conversazione.\n\nIn sostanza, un chatbot è un menu interattivo. Un receptionist digitale è un collaboratore virtuale.`
      },
      {
        heading: "Quando scegliere cosa",
        body: `I chatbot tradizionali possono ancora avere senso per attività con flussi molto semplici e standardizzati, dove il cliente deve solo scegliere tra poche opzioni predefinite.\n\nMa per ristoranti, lidi e strutture ricettive — dove ogni cliente ha esigenze diverse, dove le richieste sono varie e spesso complesse — un receptionist digitale è la scelta giusta.\n\nIl costo è comparabile (un receptionist digitale parte da 99€/mese), ma l'esperienza del cliente è incomparabilmente migliore. E un cliente che si sente ben accolto è un cliente che torna.`
      },
    ],
    conclusion: "La differenza tra un chatbot e un receptionist digitale è la stessa che c'è tra un distributore automatico e un maitre d'hotel. Entrambi ti danno quello che chiedi, ma l'esperienza è completamente diversa.",
  },
  "prenotazioni-ristorante-whatsapp-guida-completa": {
    sections: [
      {
        heading: "Perché WhatsApp è il canale giusto per le prenotazioni",
        body: `In Italia, WhatsApp è l'app di messaggistica più usata: oltre 35 milioni di utenti attivi. Per i ristoranti, questo significa che la maggior parte dei clienti preferisce prenotare via WhatsApp piuttosto che telefonare.\n\nI motivi sono semplici: il cliente può scrivere quando vuole (anche alle 23 quando decide dove cenare il giorno dopo), non deve aspettare in linea, e ha una conferma scritta della prenotazione. Per il ristoratore, WhatsApp è gratuito e non richiede che il cliente scarichi app dedicate.\n\nIl problema è che gestire le prenotazioni via WhatsApp manualmente è caotico: messaggi che si perdono, risposte in ritardo, errori di trascrizione, nessun sistema organizzato per tenere traccia di tutto.`
      },
      {
        heading: "Come organizzare le prenotazioni WhatsApp",
        body: `Il primo passo è separare il numero delle prenotazioni dal tuo numero personale. Una SIM dedicata (costa 5€) diventa il "Numero Prenotazioni" della tua struttura. Questo ti permette di:\n\n- Mantenere il tuo WhatsApp personale intatto\n- Avere un numero professionale dedicato solo alle prenotazioni\n- Eventualmente collegare un receptionist digitale senza toccare nulla del tuo telefono\n\nIl secondo passo è definire le informazioni che servono per ogni prenotazione: data, orario, numero di persone, nome, eventuali richieste speciali (allergie, seggioloni, feste). Un sistema strutturato evita i classici "scusi, per quante persone aveva detto?".\n\nIl terzo passo è scegliere come gestire queste prenotazioni: manualmente (rispondendo tu a ogni messaggio) o automaticamente (con un receptionist digitale).`
      },
      {
        heading: "La gestione manuale: pro e contro",
        body: `Gestire le prenotazioni WhatsApp manualmente funziona per ristoranti piccoli con poche prenotazioni al giorno. I vantaggi sono il controllo totale e il tocco personale.\n\nMa i limiti emergono rapidamente:\n- Non puoi rispondere quando sei in cucina o con i clienti\n- I messaggi serali e notturni restano senza risposta fino al mattino\n- In alta stagione, il volume diventa ingestibile\n- Gli errori di trascrizione (data sbagliata, nome sbagliato) generano problemi\n- Non hai uno storico organizzato delle prenotazioni\n\nPer molti ristoratori, il punto di svolta arriva quando si rendono conto di aver perso prenotazioni perché non hanno risposto in tempo. Un cliente che non riceve risposta entro pochi minuti, spesso prenota altrove.`
      },
      {
        heading: "La gestione automatica con un receptionist digitale",
        body: `Un receptionist digitale risolve tutti i limiti della gestione manuale:\n\n- Risponde in 3 secondi, sempre, anche alle 3 di notte\n- Gestisce più conversazioni contemporaneamente\n- Non fa errori di trascrizione\n- Registra tutto automaticamente in un pannello consultabile dal telefono\n- Parla 4 lingue per i turisti stranieri\n- Ti avvisa solo per le situazioni che richiedono il tuo intervento\n\nCi occupiamo noi della configurazione completa: raccogliamo i dati della tua struttura (tavoli, orari, menu) e in pochi giorni il receptionist è operativo e inizia a rispondere ai clienti.\n\nIl costo parte da 99€ al mese — meno di quello che spendi per una serata di straordinari di un cameriere.`
      },
    ],
    conclusion: "WhatsApp è già il canale preferito dai tuoi clienti per prenotare. La domanda non è se usarlo, ma come usarlo al meglio. Un receptionist digitale trasforma WhatsApp da fonte di stress a strumento di crescita per la tua attività.",
  },
  "assistente-virtuale-multilingua-turismo": {
    sections: [
      {
        heading: "Il turismo straniero in Italia: numeri e opportunità",
        body: `L'Italia è la quinta destinazione turistica al mondo. Secondo i dati ISTAT, nel 2025 gli arrivi di turisti stranieri hanno superato i 70 milioni, con una spesa complessiva di oltre 50 miliardi di euro. Le nazionalità più rappresentate sono tedeschi, francesi, britannici e americani.\n\nPer ristoranti e stabilimenti balneari nelle zone turistiche, questo significa che una percentuale significativa dei potenziali clienti non parla italiano. E quando un turista tedesco vuole prenotare un ombrellone o un tavolo, la barriera linguistica può trasformarsi in una prenotazione persa.\n\nMolti ristoratori si affidano al "ci arrangiamo con l'inglese", ma la realtà è che un servizio di prenotazione professionale nella lingua del cliente fa una differenza enorme nella percezione della qualità.`
      },
      {
        heading: "Come funziona un assistente multilingua",
        body: `Un receptionist digitale multilingua riconosce automaticamente la lingua del cliente e risponde nella stessa lingua. Non serve premere pulsanti o selezionare la lingua: il cliente scrive in tedesco e riceve una risposta in tedesco.\n\nLe lingue supportate sono italiano, inglese, tedesco e francese — le quattro lingue più parlate dai turisti in Italia. Il receptionist non traduce meccanicamente: conversa con naturalezza in ogni lingua, usando le espressioni e il tono appropriati.\n\nPer esempio, un turista tedesco che scrive "Guten Abend, hätten Sie morgen Abend einen Tisch für 4 Personen?" riceverà una risposta completa in tedesco, con la stessa professionalità e cortesia che riceverebbe un cliente italiano.`
      },
      {
        heading: "L'impatto sul business",
        body: `Offrire un servizio di prenotazione multilingua ha un impatto diretto sul fatturato:\n\n- Più prenotazioni: i turisti che ricevono risposta nella loro lingua prenotano con maggiore facilità\n- Migliori recensioni: l'accoglienza nella propria lingua viene spesso citata nelle recensioni positive\n- Passaparola: un turista ben accolto consiglia il locale ai connazionali\n- Fidelizzazione: i turisti abituali (soprattutto tedeschi e francesi che tornano ogni anno) apprezzano il servizio personalizzato\n\nIn zone turistiche come la Costiera Amalfitana, il Salento, la Sardegna o il Lago di Garda, dove la clientela straniera può rappresentare il 40-60% del totale, un assistente multilingua non è un lusso: è una necessità competitiva.`
      },
      {
        heading: "Implementazione pratica",
        body: `Implementare un assistente multilingua con BET è semplice quanto implementare quello monolingua. Non serve configurazione aggiuntiva: il receptionist riconosce la lingua automaticamente e risponde di conseguenza.\n\nLa configurazione iniziale include la traduzione delle informazioni base della struttura (orari, prezzi, servizi) nelle 4 lingue, ma questo viene fatto dal nostro team durante la fase di configurazione.\n\nIl risultato è un servizio di prenotazione che funziona perfettamente per clienti italiani e stranieri, senza bisogno di personale multilingua — che, come ogni ristoratore sa, è quasi impossibile da trovare in alta stagione.`
      },
    ],
    conclusion: "In un paese che vive di turismo, parlare la lingua del cliente non è cortesia: è strategia. Un assistente multilingua ti permette di accogliere ogni turista come un ospite atteso, non come un problema da gestire.",
  },
  "ridurre-costi-personale-ristorazione-automazione": {
    sections: [
      {
        heading: "Il costo reale di un addetto al telefono",
        body: `Quando si parla di costi del personale nella ristorazione, spesso ci si concentra su cucina e sala. Ma c'è un costo nascosto che molti ristoratori sottovalutano: il tempo dedicato a rispondere al telefono e ai messaggi per le prenotazioni.\n\nSe hai un addetto dedicato (anche part-time), il costo reale è significativo:\n- Stipendio lordo: circa 1.200-1.500€/mese\n- Contributi e TFR: circa 300-500€/mese\n- Formazione e gestione: tempo del titolare\n- Totale: almeno 1.700€/mese, ovvero oltre 20.000€ all'anno\n\nSe invece rispondi tu (come fa la maggior parte dei ristoratori), il costo è il tuo tempo — che è ancora più prezioso. Ogni ora passata al telefono è un'ora sottratta alla gestione della cucina, all'accoglienza dei clienti, alla supervisione del servizio.`
      },
      {
        heading: "Cosa può essere automatizzato (e cosa no)",
        body: `Non tutto il lavoro di gestione clienti può essere automatizzato, e non tutto dovrebbe esserlo. Ma le attività ripetitive e prevedibili sono candidati perfetti:\n\nAutomatizzabile:\n- Rispondere alle richieste di prenotazione (data, ora, persone)\n- Controllare la disponibilità e proporre alternative\n- Confermare, modificare e cancellare prenotazioni\n- Fornire informazioni su menu, orari, prezzi\n- Rispondere in più lingue ai turisti\n- Gestire le prenotazioni fuori orario\n\nNon automatizzabile (e non dovrebbe esserlo):\n- Accogliere i clienti di persona\n- Gestire situazioni complesse o reclami\n- Creare relazioni personali con i clienti abituali\n- Prendere decisioni su eventi speciali\n\nL'automazione non sostituisce il tocco umano: lo libera. Tu ti concentri sull'accoglienza vera, il receptionist gestisce la burocrazia delle prenotazioni.`
      },
      {
        heading: "Il calcolo del risparmio",
        body: `Facciamo i conti con numeri reali:\n\nCosto addetto al telefono: 1.700€/mese = 20.400€/anno\nCosto receptionist digitale BET: a partire da 99€/mese = 1.188€/anno\n\nRisparmio annuo: oltre 19.000€\n\nMa il risparmio non è solo economico. Con un receptionist digitale:\n- Rispondi a tutti i messaggi in 3 secondi (nessuna prenotazione persa)\n- Sei operativo 24/7 (le prenotazioni serali e notturne vengono gestite)\n- Gestisci più clienti contemporaneamente (niente code al telefono)\n- Parli 4 lingue (niente turisti persi per barriera linguistica)\n\nPer un ristorante che riceve 20-30 prenotazioni al giorno, il receptionist digitale si ripaga già con le prenotazioni che altrimenti sarebbero andate perse per mancata risposta.`
      },
      {
        heading: "Come iniziare",
        body: `Il passaggio a un receptionist digitale è graduale e senza rischi:\n\n1. Prova la demo: manda un messaggio al nostro numero demo e vedi con i tuoi occhi come funziona\n2. Configurazione: ci occupiamo noi di tutto, dalla A alla Z\n3. Periodo di test: i primi due mesi sono gratuiti, così puoi valutare senza impegno\n4. Operatività: in pochi giorni il receptionist inizia a gestire le prenotazioni\n\nNon serve cambiare il tuo numero WhatsApp, non serve scaricare app, non serve formazione. Il receptionist usa una SIM dedicata e tu controlli tutto da un pannello semplicissimo.\n\nIl momento migliore per iniziare? Prima dell'alta stagione, quando il volume di prenotazioni rende la gestione manuale insostenibile.`
      },
    ],
    conclusion: "Ridurre i costi non significa tagliare la qualità. Con un receptionist digitale, offri un servizio migliore (più rapido, più professionale, multilingua) spendendo una frazione di quello che spenderesti per un addetto dedicato. È un investimento che si ripaga dal primo mese.",
  },
};

export default function BlogArticle() {
  const params = useParams<{ slug: string }>();
  const slug = params.slug || "";
  const article = blogArticles.find((a) => a.slug === slug);
  const content = articleContent[slug];

  // Scroll to top on mount
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  if (!article || !content) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ background: "#FAFAF7" }}>
        <div className="text-center">
          <h1 className="text-3xl font-bold mb-4" style={{ color: "#3D4F2F", fontFamily: "'Space Grotesk', sans-serif" }}>
            Articolo non trovato
          </h1>
          <Link href="/blog">
            <Button style={{ background: "#C4603C", color: "#FAFAF7" }}>Torna al blog</Button>
          </Link>
        </div>
      </div>
    );
  }

  // Get related articles (same category or next in list)
  const related = blogArticles.filter((a) => a.slug !== slug).slice(0, 3);

  return (
    <div className="min-h-screen" style={{ background: "#FAFAF7" }}>
      {/* Navigation */}
      <nav
        className="fixed top-0 left-0 right-0 z-50"
        style={{
          background: "rgba(250, 250, 247, 0.92)",
          backdropFilter: "blur(12px)",
          borderBottom: "1px solid rgba(61,79,47,0.1)",
        }}
      >
        <div className="container flex items-center justify-between py-4">
          <Link href="/">
            <div className="flex items-center gap-2 cursor-pointer">
              <div className="w-9 h-9 rounded-full flex items-center justify-center" style={{ background: "#3D4F2F" }}>
                <MessageCircle className="w-5 h-5" style={{ color: "#FAFAF7" }} />
              </div>
              <span className="text-lg font-bold tracking-tight" style={{ fontFamily: "'Space Grotesk', sans-serif", color: "#3D4F2F" }}>
                BET
              </span>
              <span className="text-sm font-medium hidden sm:inline" style={{ fontFamily: "'Work Sans', sans-serif", color: "#3D4F2F", opacity: 0.6 }}>
                — Receptionist Digitale
              </span>
            </div>
          </Link>
          <div className="flex items-center gap-6">
            <Link href="/chi-siamo">
              <span className="text-sm font-medium cursor-pointer hidden sm:inline" style={{ color: "#3D4F2F", fontFamily: "'Work Sans', sans-serif" }}>
                Chi siamo
              </span>
            </Link>
            <Link href="/blog">
              <span className="text-sm font-medium cursor-pointer" style={{ color: "#C4603C", fontFamily: "'Work Sans', sans-serif" }}>
                Blog
              </span>
            </Link>
            <a href="/#contatti">
              <Button
                className="text-sm font-semibold px-5 py-2"
                style={{ background: "#C4603C", color: "#FAFAF7", fontFamily: "'Space Grotesk', sans-serif", border: "none" }}
              >
                Richiedi Preventivo
              </Button>
            </a>
          </div>
        </div>
      </nav>

      {/* Article Header */}
      <section className="pt-28 pb-0" style={{ background: "#FAFAF7" }}>
        <div className="container max-w-3xl mx-auto px-4">
          <AnimatedSection>
            <Link href="/blog">
              <span
                className="inline-flex items-center gap-2 text-sm font-medium mb-8 cursor-pointer"
                style={{ color: "#C4603C", fontFamily: "'Work Sans', sans-serif" }}
              >
                <ArrowLeft className="w-4 h-4" />
                Torna al blog
              </span>
            </Link>

            <div className="flex items-center gap-4 mb-6">
              <span
                className="px-3 py-1 text-xs font-semibold uppercase tracking-wider"
                style={{ background: "#C4603C", color: "#FAFAF7", borderRadius: "4px", fontFamily: "'Space Grotesk', sans-serif" }}
              >
                {article.category}
              </span>
              <span className="flex items-center gap-1.5 text-xs" style={{ color: "#7a8a6e", fontFamily: "'Work Sans', sans-serif" }}>
                <Calendar className="w-3.5 h-3.5" />
                {article.date}
              </span>
              <span className="flex items-center gap-1.5 text-xs" style={{ color: "#7a8a6e", fontFamily: "'Work Sans', sans-serif" }}>
                <Clock className="w-3.5 h-3.5" />
                {article.readTime}
              </span>
            </div>

            <h1
              className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-8 leading-tight"
              style={{ color: "#3D4F2F", fontFamily: "'Space Grotesk', sans-serif", lineHeight: 1.15 }}
            >
              {article.title}
            </h1>
          </AnimatedSection>
        </div>
      </section>

      {/* Featured Image */}
      <section className="pb-12" style={{ background: "#FAFAF7" }}>
        <div className="container max-w-3xl mx-auto px-4">
          <AnimatedSection>
            <div style={{ borderRadius: "8px", overflow: "hidden" }}>
              <img
                src={article.image}
                alt={article.title}
                className="w-full object-cover"
                style={{ height: "400px" }}
              />
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Article Body */}
      <section className="pb-16" style={{ background: "#FAFAF7" }}>
        <div className="container max-w-3xl mx-auto px-4">
          {content.sections.map((section, i) => (
            <AnimatedSection key={i} delay={i * 0.05}>
              <div className="mb-12">
                <h2
                  className="text-2xl sm:text-3xl font-bold mb-5"
                  style={{ color: "#3D4F2F", fontFamily: "'Space Grotesk', sans-serif" }}
                >
                  {section.heading}
                </h2>
                {section.body.split("\n\n").map((paragraph, j) => (
                  <p
                    key={j}
                    className="mb-4 text-base"
                    style={{
                      color: "#3D4F2F",
                      fontFamily: "'Work Sans', sans-serif",
                      lineHeight: 1.8,
                      opacity: 0.85,
                    }}
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
            </AnimatedSection>
          ))}

          {/* Conclusion */}
          <AnimatedSection>
            <div
              className="p-8 mb-12"
              style={{
                background: "#F5F0E8",
                borderRadius: "8px",
                borderLeft: "4px solid #C4603C",
              }}
            >
              <p
                className="text-lg font-medium italic"
                style={{
                  color: "#3D4F2F",
                  fontFamily: "'Work Sans', sans-serif",
                  lineHeight: 1.7,
                }}
              >
                {content.conclusion}
              </p>
            </div>
          </AnimatedSection>

          {/* CTA inline */}
          <AnimatedSection>
            <div
              className="p-8 text-center"
              style={{
                background: "#3D4F2F",
                borderRadius: "8px",
              }}
            >
              <h3
                className="text-2xl font-bold mb-4"
                style={{ color: "#FAFAF7", fontFamily: "'Space Grotesk', sans-serif" }}
              >
                Vuoi provare il receptionist digitale?
              </h3>
              <p
                className="text-base mb-6"
                style={{ color: "rgba(250,250,247,0.7)", fontFamily: "'Work Sans', sans-serif" }}
              >
                Manda un messaggio alla demo WhatsApp e vedi con i tuoi occhi come funziona.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a href="https://wa.me/393484700565?text=Buonasera%2C%20vorrei%20prenotare%20un%20tavolo" target="_blank" rel="noopener noreferrer">
                  <Button
                    className="text-sm font-semibold px-6 py-5"
                    style={{ background: "#25D366", color: "#FAFAF7", fontFamily: "'Space Grotesk', sans-serif", border: "none" }}
                  >
                    <MessageCircle className="w-4 h-4 mr-2" />
                    Prova la demo
                  </Button>
                </a>
                <a href="/#contatti">
                  <Button
                    variant="outline"
                    className="text-sm font-semibold px-6 py-5"
                    style={{ borderColor: "rgba(250,250,247,0.3)", color: "#FAFAF7", fontFamily: "'Space Grotesk', sans-serif" }}
                  >
                    Richiedi preventivo
                  </Button>
                </a>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Related Articles */}
      <section className="py-16" style={{ background: "#F5F0E8" }}>
        <div className="container">
          <AnimatedSection>
            <h2
              className="text-2xl sm:text-3xl font-bold mb-10"
              style={{ color: "#3D4F2F", fontFamily: "'Space Grotesk', sans-serif" }}
            >
              Articoli correlati
            </h2>
          </AnimatedSection>

          <div className="grid md:grid-cols-3 gap-8">
            {related.map((rel, i) => (
              <AnimatedSection key={rel.slug} delay={i * 0.1}>
                <Link href={`/blog/${rel.slug}`}>
                  <article className="group cursor-pointer" style={{ borderRadius: "8px", overflow: "hidden", background: "#FAFAF7" }}>
                    <div className="relative overflow-hidden" style={{ height: "160px" }}>
                      <img
                        src={rel.image}
                        alt={rel.title}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                    <div className="p-5">
                      <h3
                        className="text-base font-bold mb-2 leading-snug group-hover:underline"
                        style={{ color: "#3D4F2F", fontFamily: "'Space Grotesk', sans-serif" }}
                      >
                        {rel.title}
                      </h3>
                      <span
                        className="inline-flex items-center gap-1 text-sm font-semibold"
                        style={{ color: "#C4603C", fontFamily: "'Space Grotesk', sans-serif" }}
                      >
                        Leggi <ArrowRight className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </article>
                </Link>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-10" style={{ background: "#2a3a20", borderTop: "1px solid rgba(250,250,247,0.08)" }}>
        <div className="container">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <Link href="/">
              <div className="flex items-center gap-2 cursor-pointer">
                <div className="w-7 h-7 rounded-full flex items-center justify-center" style={{ background: "rgba(250,250,247,0.15)" }}>
                  <MessageCircle className="w-4 h-4" style={{ color: "#FAFAF7" }} />
                </div>
                <span className="text-sm font-semibold" style={{ color: "rgba(250,250,247,0.7)", fontFamily: "'Space Grotesk', sans-serif" }}>
                  BET
                </span>
              </div>
            </Link>
            <div className="flex items-center gap-4">
              <Link href="/chi-siamo">
                <span className="text-xs cursor-pointer hover:underline" style={{ color: "rgba(250,250,247,0.5)", fontFamily: "'Work Sans', sans-serif" }}>
                  Chi siamo
                </span>
              </Link>
              <Link href="/blog">
                <span className="text-xs cursor-pointer hover:underline" style={{ color: "rgba(250,250,247,0.5)", fontFamily: "'Work Sans', sans-serif" }}>
                  Blog
                </span>
              </Link>
              <Link href="/privacy">
                <span className="text-xs cursor-pointer hover:underline" style={{ color: "rgba(250,250,247,0.4)", fontFamily: "'Work Sans', sans-serif" }}>
                  Privacy Policy
                </span>
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
