import { useState, useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import {
  Umbrella,
  MessageCircle,
  Clock,
  Globe,
  Users,
  Shield,
  Check,
  ArrowRight,
  Phone,
} from "lucide-react";
import { Link } from "wouter";

/*
 * DESIGN: Mediterranean Tech-Craft — Lidi Page
 * Dedicated SEO landing page for stabilimenti balneari
 * Colors: Olive (#3D4F2F), Terracotta (#C4603C), Warm White (#FAFAF7), Sand (#EDE5D8)
 * Fonts: Space Grotesk (headings), Work Sans (body)
 */

const IMAGES = {
  lidiHero: "https://d2xsxph8kpxj0f.cloudfront.net/310519663429762801/RhaRzdP4BuYs4nrsrvFSgG/lidi-hero-dwBs4A8DqNUko6Jugc98ZP.webp",
  beachLido: "https://d2xsxph8kpxj0f.cloudfront.net/310519663429762801/RhaRzdP4BuYs4nrsrvFSgG/beach-lido-5kWfiLs3VXAahVDG5f2pV2.webp",
};

function useInView(threshold = 0.15) {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [threshold]);
  return { ref, isVisible };
}

function AnimatedSection({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const { ref, isVisible } = useInView(0.1);
  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"} ${className}`}
    >
      {children}
    </div>
  );
}



export default function Lidi() {
  return (
    <div className="min-h-screen" style={{ background: "#FAFAF7" }}>
      {/* NAV */}
      <nav
        className="fixed top-0 left-0 right-0 z-50 py-3 px-4"
        style={{ background: "rgba(250,250,247,0.92)", backdropFilter: "blur(12px)", borderBottom: "1px solid rgba(61,79,47,0.08)" }}
      >
        <div className="container flex items-center justify-between">
          <Link href="/">
            <span className="flex items-center gap-2 cursor-pointer">
              <div className="w-8 h-8 rounded-full flex items-center justify-center" style={{ background: "#3D4F2F" }}>
                <MessageCircle className="w-4 h-4" style={{ color: "#FAFAF7" }} />
              </div>
              <span className="text-sm font-bold" style={{ color: "#3D4F2F", fontFamily: "'Space Grotesk', sans-serif" }}>
                BET
              </span>
              <span className="text-xs font-medium hidden sm:inline" style={{ color: "#4a7c3f", fontFamily: "'Work Sans', sans-serif" }}>
                — Receptionist Digitale
              </span>
            </span>
          </Link>
          <div className="flex items-center gap-6">
            <a href="/chi-siamo" className="text-sm font-medium hidden sm:inline" style={{ color: "#3D4F2F", fontFamily: "'Work Sans', sans-serif" }}>
              Chi siamo
            </a>
            <a href="/blog" className="text-sm font-medium hidden sm:inline" style={{ color: "#3D4F2F", fontFamily: "'Work Sans', sans-serif" }}>
              Blog
            </a>
            <a href="#contatti">
              <Button
                className="text-sm font-semibold px-5 py-2 rounded-full"
                style={{ background: "#C4603C", color: "#FAFAF7", fontFamily: "'Space Grotesk', sans-serif" }}
              >
                Richiedi Preventivo
              </Button>
            </a>
          </div>
        </div>
      </nav>

      {/* HERO */}
      <section className="relative min-h-[85vh] flex items-end overflow-hidden pt-16">
        <div className="absolute inset-0">
          <img src={IMAGES.lidiHero} alt="Stabilimento balneare" className="w-full h-full object-cover" />
          <div className="absolute inset-0" style={{ background: "linear-gradient(to top, rgba(42,58,32,0.92) 0%, rgba(42,58,32,0.5) 40%, rgba(42,58,32,0.1) 70%)" }} />
        </div>
        <div className="container relative z-10 pb-16 lg:pb-24">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6" style={{ background: "rgba(196,96,60,0.9)" }}>
            <Umbrella className="w-4 h-4" style={{ color: "#FAFAF7" }} />
            <span className="text-xs font-semibold tracking-wider uppercase" style={{ color: "#FAFAF7", fontFamily: "'Space Grotesk', sans-serif" }}>
              Per lidi e stabilimenti balneari
            </span>
          </div>
          <h1
            className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 max-w-3xl leading-tight"
            style={{ color: "#FAFAF7", fontFamily: "'Space Grotesk', sans-serif", lineHeight: 1.1 }}
          >
            Prenotazioni ombrelloni,
            <br />
            <span style={{ color: "#EDE5D8" }}>senza il telefono</span>
            <br />
            che squilla.
          </h1>
          <p
            className="text-lg max-w-xl mb-8"
            style={{ color: "rgba(250,250,247,0.8)", fontFamily: "'Work Sans', sans-serif", lineHeight: 1.7 }}
          >
            Il receptionist digitale che gestisce ombrelloni, lettini, cabine e tavoli del ristorante.
            Su WhatsApp, 24 ore su 24, in 4 lingue.
          </p>
          <div className="flex flex-wrap gap-4">
            <a href="#demo">
              <Button
                className="text-base font-semibold px-8 py-6 rounded-full"
                style={{ background: "#C4603C", color: "#FAFAF7", fontFamily: "'Space Grotesk', sans-serif" }}
              >
                Vedi come funziona <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </a>
            <a href="https://wa.me/393484700565?text=Buonasera%2C%20vorrei%20prenotare%20un%20ombrellone" target="_blank" rel="noopener">
              <Button
                variant="outline"
                className="text-base font-semibold px-8 py-6 rounded-full"
                style={{ borderColor: "rgba(250,250,247,0.3)", color: "#FAFAF7", fontFamily: "'Space Grotesk', sans-serif" }}
              >
                Prova la demo dal vivo
              </Button>
            </a>
          </div>
        </div>
      </section>

      {/* PROBLEM */}
      <section className="py-20 lg:py-28">
        <div className="container">
          <AnimatedSection>
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div>
                <p className="text-sm font-semibold uppercase tracking-widest mb-4" style={{ color: "#C4603C", fontFamily: "'Space Grotesk', sans-serif" }}>
                  Il problema
                </p>
                <h2 className="text-3xl sm:text-4xl font-bold mb-6 leading-tight" style={{ color: "#3D4F2F", fontFamily: "'Space Grotesk', sans-serif", lineHeight: 1.15 }}>
                  D'estate il telefono<br />non smette mai<br />di squillare.
                </h2>
                <p className="text-base mb-8" style={{ color: "#5a6b4e", fontFamily: "'Work Sans', sans-serif", lineHeight: 1.8 }}>
                  Clienti che chiamano per ombrelloni mentre sei in spiaggia. Messaggi WhatsApp che si accumulano.
                  Turisti stranieri che non parlano italiano. Prenotazioni perse perché nessuno ha risposto.
                </p>
                <div className="space-y-4">
                  {[
                    "Telefonate continue durante il servizio in spiaggia",
                    "Messaggi WhatsApp senza risposta per ore",
                    "Turisti stranieri che non riescono a prenotare",
                    "Doppie prenotazioni e confusione sulle posizioni",
                    "Nessun registro organizzato delle prenotazioni",
                  ].map((item, i) => (
                    <div key={i} className="flex items-start gap-3">
                      <div className="w-5 h-5 rounded-full flex items-center justify-center mt-0.5 shrink-0" style={{ background: "rgba(196,96,60,0.12)" }}>
                        <span className="text-xs font-bold" style={{ color: "#C4603C" }}>!</span>
                      </div>
                      <span className="text-sm" style={{ color: "#3D4F2F", fontFamily: "'Work Sans', sans-serif" }}>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="relative rounded-2xl overflow-hidden" style={{ aspectRatio: "4/3" }}>
                <img src={IMAGES.beachLido} alt="Lido al tramonto" className="w-full h-full object-cover" />
                <div className="absolute inset-0" style={{ background: "linear-gradient(135deg, rgba(61,79,47,0.15) 0%, transparent 50%)" }} />
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* WHAT IT MANAGES */}
      <section className="py-20 lg:py-28" style={{ background: "#EDE5D8" }}>
        <div className="container">
          <AnimatedSection>
            <p className="text-sm font-semibold uppercase tracking-widest mb-4 text-center" style={{ color: "#C4603C", fontFamily: "'Space Grotesk', sans-serif" }}>
              Cosa gestisce
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold mb-16 text-center leading-tight" style={{ color: "#3D4F2F", fontFamily: "'Space Grotesk', sans-serif", lineHeight: 1.15 }}>
              Tutto quello che serve<br />al tuo stabilimento.
            </h2>
          </AnimatedSection>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { icon: Umbrella, title: "Ombrelloni e lettini", desc: "Prenotazione per fila, posizione e tipologia. Sa sempre quali sono liberi e quali occupati." },
              { icon: Users, title: "Cabine e gazebo", desc: "Gestisce le prenotazioni di cabine, gazebo e aree VIP con disponibilità in tempo reale." },
              { icon: Clock, title: "Ristorante del lido", desc: "Prenota anche i tavoli del ristorante. Pranzo, cena, aperitivo — tutto in un'unica conversazione." },
              { icon: Globe, title: "4 lingue", desc: "Italiano, inglese, tedesco e francese. I turisti prenotano nella loro lingua, senza barriere." },
              { icon: Shield, title: "Prezzi stagionali", desc: "Conosce le tariffe per periodo: alta stagione, bassa stagione, weekend, festivi. Sempre aggiornato." },
              { icon: Phone, title: "Notifiche al titolare", desc: "Richieste speciali, gruppi numerosi, problemi: ti avvisa subito sul tuo WhatsApp personale." },
            ].map((item, i) => (
              <AnimatedSection key={i}>
                <div className="py-8 px-6" style={{ borderBottom: "2px solid rgba(61,79,47,0.1)" }}>
                  <item.icon className="w-8 h-8 mb-4" style={{ color: "#C4603C" }} />
                  <h3 className="text-lg font-bold mb-2" style={{ color: "#3D4F2F", fontFamily: "'Space Grotesk', sans-serif" }}>
                    {item.title}
                  </h3>
                  <p className="text-sm" style={{ color: "#5a6b4e", fontFamily: "'Work Sans', sans-serif", lineHeight: 1.7 }}>
                    {item.desc}
                  </p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* DEMO SECTION */}
      <section id="demo" className="py-20 lg:py-28" style={{ background: "#F5F0E8" }}>
        <div className="container">
          <AnimatedSection>
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
              <div>
                <p className="text-sm font-semibold uppercase tracking-widest mb-4" style={{ color: "#C4603C", fontFamily: "'Space Grotesk', sans-serif" }}>
                  Provalo adesso
                </p>
                <h2 className="text-3xl sm:text-4xl font-bold mb-6 leading-tight" style={{ color: "#3D4F2F", fontFamily: "'Space Grotesk', sans-serif", lineHeight: 1.15 }}>
                  Manda un messaggio.<br />Vedi come risponde.
                </h2>
                <p className="text-base mb-8" style={{ color: "#5a6b4e", fontFamily: "'Work Sans', sans-serif", lineHeight: 1.8 }}>
                  Prova a prenotare ombrelloni, chiedi informazioni, manda un vocale.
                  Vedrai con i tuoi occhi come conversa con i clienti.
                </p>
                <a
                  href="https://wa.me/393484700565?text=Buonasera%2C%20vorrei%20prenotare%20un%20ombrellone"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Button
                    className="text-base font-semibold px-8 py-6 rounded-full"
                    style={{
                      background: "#25D366",
                      color: "#FAFAF7",
                      fontFamily: "'Space Grotesk', sans-serif",
                      border: "none",
                    }}
                  >
                    <MessageCircle className="w-5 h-5 mr-2" />
                    Prova la demo su WhatsApp
                  </Button>
                </a>
              </div>
              <div className="flex flex-col items-center gap-6">
                <div
                  className="p-6 rounded-2xl"
                  style={{
                    background: "#FAFAF7",
                    boxShadow: "0 8px 32px rgba(61,79,47,0.1)",
                    border: "1px solid rgba(61,79,47,0.08)",
                  }}
                >
                  <img
                    src="https://d2xsxph8kpxj0f.cloudfront.net/310519663429762801/RhaRzdP4BuYs4nrsrvFSgG/qr-whatsapp_7a68715f.png"
                    alt="QR Code per provare la demo WhatsApp"
                    className="object-contain"
                    style={{ width: "220px", height: "220px" }}
                  />
                </div>
                <p
                  className="text-sm text-center"
                  style={{
                    color: "#5a6b4e",
                    fontFamily: "'Work Sans', sans-serif",
                    maxWidth: "280px",
                  }}
                >
                  Inquadra il QR code con il telefono per aprire la chat WhatsApp e provare il receptionist dal vivo.
                </p>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* COMPARISON */}
      <section className="py-20 lg:py-28" style={{ background: "#3D4F2F" }}>
        <div className="container">
          <AnimatedSection>
            <p className="text-sm font-semibold uppercase tracking-widest mb-4 text-center" style={{ color: "#C4603C", fontFamily: "'Space Grotesk', sans-serif" }}>
              Il confronto
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold mb-16 text-center leading-tight" style={{ color: "#FAFAF7", fontFamily: "'Space Grotesk', sans-serif", lineHeight: 1.15 }}>
              Dipendente al telefono<br />vs BET.
            </h2>
          </AnimatedSection>
          <AnimatedSection>
            <div className="overflow-x-auto">
              <table className="w-full" style={{ fontFamily: "'Work Sans', sans-serif" }}>
                <thead>
                  <tr style={{ borderBottom: "1px solid rgba(250,250,247,0.15)" }}>
                    <th className="text-left py-4 px-4 text-sm font-normal" style={{ color: "rgba(250,250,247,0.5)" }}></th>
                    <th className="text-center py-4 px-4 text-sm font-semibold" style={{ color: "rgba(250,250,247,0.6)" }}>Dipendente</th>
                    <th className="text-center py-4 px-4 text-sm font-semibold" style={{ color: "#C4603C" }}>BET</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    ["Costo mensile", "Oltre 2.000€", "Solo 99€"],
                    ["Orario", "8 ore/giorno", "24/7, 365 giorni"],
                    ["Clienti simultanei", "1 alla volta", "Illimitati"],
                    ["Lingue", "Solo italiano", "4 lingue"],
                    ["Gestione ombrelloni", "Manuale, errori", "Automatica, precisa"],
                    ["Ferie e malattia", "Sì", "Mai"],
                  ].map(([label, old, digital], i) => (
                    <tr key={i} style={{ borderBottom: "1px solid rgba(250,250,247,0.08)" }}>
                      <td className="py-4 px-4 text-sm font-medium" style={{ color: "rgba(250,250,247,0.8)" }}>{label}</td>
                      <td className="py-4 px-4 text-sm text-center" style={{ color: "rgba(250,250,247,0.4)" }}>{old}</td>
                      <td className="py-4 px-4 text-sm text-center font-semibold" style={{ color: "#FAFAF7" }}>{digital}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* CTA */}
      <section id="contatti" className="py-20 lg:py-28">
        <div className="container max-w-2xl text-center">
          <AnimatedSection>
            <p className="text-sm font-semibold uppercase tracking-widest mb-4" style={{ color: "#C4603C", fontFamily: "'Space Grotesk', sans-serif" }}>
              Offerta lancio
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold mb-4 leading-tight" style={{ color: "#3D4F2F", fontFamily: "'Space Grotesk', sans-serif", lineHeight: 1.15 }}>
              A partire da<br />
              <span className="text-5xl sm:text-6xl" style={{ color: "#C4603C" }}>99€</span>
              <span className="text-xl" style={{ color: "#5a6b4e" }}> /mese</span>
            </h2>
            <p className="text-base mb-4" style={{ color: "#5a6b4e", fontFamily: "'Work Sans', sans-serif" }}>
              Configurazione su misura per il tuo stabilimento. Primi due mesi gratis.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
              {["Ombrelloni e lettini", "Cabine e gazebo", "Ristorante del lido", "4 lingue"].map((item, i) => (
                <div key={i} className="flex items-center gap-2">
                  <Check className="w-4 h-4" style={{ color: "#3D4F2F" }} />
                  <span className="text-sm" style={{ color: "#3D4F2F", fontFamily: "'Work Sans', sans-serif" }}>{item}</span>
                </div>
              ))}
            </div>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="/#contatti">
                <Button
                  className="text-base font-semibold px-10 py-6 rounded-full"
                  style={{ background: "#C4603C", color: "#FAFAF7", fontFamily: "'Space Grotesk', sans-serif" }}
                >
                  Richiedi un preventivo <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </a>
              <a href="https://wa.me/393484700565?text=Buonasera%2C%20vorrei%20informazioni%20per%20il%20mio%20stabilimento%20balneare" target="_blank" rel="noopener">
                <Button
                  variant="outline"
                  className="text-base font-semibold px-10 py-6 rounded-full"
                  style={{ borderColor: "#3D4F2F", color: "#3D4F2F", fontFamily: "'Space Grotesk', sans-serif" }}
                >
                  <MessageCircle className="w-4 h-4 mr-2" /> Scrivici su WhatsApp
                </Button>
              </a>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 lg:py-28" style={{ background: "#EDE5D8" }}>
        <div className="container max-w-3xl">
          <AnimatedSection>
            <p className="text-sm font-semibold uppercase tracking-widest mb-4 text-center" style={{ color: "#C4603C", fontFamily: "'Space Grotesk', sans-serif" }}>
              Domande frequenti
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold mb-12 text-center leading-tight" style={{ color: "#3D4F2F", fontFamily: "'Space Grotesk', sans-serif", lineHeight: 1.15 }}>
              Hai qualche dubbio?
            </h2>
          </AnimatedSection>
          <div className="space-y-6">
            {[
              {
                q: "Quanto costa?",
                a: "Il servizio parte da 99\u20ac al mese. I primi due mesi sono gratuiti, cos\u00ec puoi valutare il receptionist con calma prima di decidere. Nessun obbligo: puoi cancellare in qualsiasi momento.",
              },
              {
                q: "C'\u00e8 un periodo di prova?",
                a: "S\u00ec, i primi due mesi sono completamente gratuiti. Usi il servizio, vedi i risultati, e poi decidi se continuare. Nessuna carta di credito richiesta per iniziare.",
              },
              {
                q: "Devo cambiare il mio numero WhatsApp?",
                a: "No. Il tuo WhatsApp personale resta come sempre. L'agente lavora su un numero dedicato separato.",
              },
              {
                q: "I miei clienti capiranno che non \u00e8 una persona vera?",
                a: "La maggior parte dei clienti non se ne accorge. Il receptionist risponde in modo naturale, con tono professionale e cortese. Molti clienti restano sorpresi dalla qualit\u00e0 del servizio.",
              },
              {
                q: "Cosa succede se un cliente fa una richiesta particolare?",
                a: "Il receptionist riconosce i suoi limiti e passa la conversazione a te con un riassunto completo. Tu ricevi un messaggio WhatsApp sul tuo telefono personale.",
              },
              {
                q: "Quanto tempo serve per l'installazione?",
                a: "Ci occupiamo noi di tutto. Ti chiediamo i dati della tua struttura e in pochi giorni il receptionist \u00e8 operativo.",
              },
              {
                q: "Posso vedere le prenotazioni?",
                a: "S\u00ec, hai un pannello di controllo accessibile dal telefono dove vedi tutte le prenotazioni in tempo reale.",
              },
              {
                q: "Posso disattivare il servizio quando voglio?",
                a: "S\u00ec, senza penali. L'abbonamento \u00e8 mensile e puoi sospenderlo o riattivarlo in qualsiasi momento.",
              },
            ].map((faq, i) => (
              <AnimatedSection key={i}>
                <div className="py-5" style={{ borderBottom: "1px solid rgba(61,79,47,0.12)" }}>
                  <h3 className="text-base font-bold mb-2" style={{ color: "#3D4F2F", fontFamily: "'Space Grotesk', sans-serif" }}>
                    {faq.q}
                  </h3>
                  <p className="text-sm" style={{ color: "#5a6b4e", fontFamily: "'Work Sans', sans-serif", lineHeight: 1.7 }}>
                    {faq.a}
                  </p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="py-10" style={{ background: "#2a3a20", borderTop: "1px solid rgba(250,250,247,0.08)" }}>
        <div className="container">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <Link href="/">
              <span className="flex items-center gap-2 cursor-pointer">
                <div className="w-7 h-7 rounded-full flex items-center justify-center" style={{ background: "rgba(250,250,247,0.15)" }}>
                  <MessageCircle className="w-4 h-4" style={{ color: "#FAFAF7" }} />
                </div>
                <span className="text-sm font-semibold" style={{ color: "rgba(250,250,247,0.7)", fontFamily: "'Space Grotesk', sans-serif" }}>
                  BET
                </span>
              </span>
            </Link>
            <div className="flex items-center gap-4">
              <p className="text-xs" style={{ color: "rgba(250,250,247,0.4)", fontFamily: "'Work Sans', sans-serif" }}>
                Il tuo receptionist digitale per ristoranti, lidi e stabilimenti balneari
              </p>
              <a href="/chi-siamo" className="text-xs hover:underline" style={{ color: "rgba(250,250,247,0.5)", fontFamily: "'Work Sans', sans-serif" }}>
                Chi siamo
              </a>
              <a href="/blog" className="text-xs hover:underline" style={{ color: "rgba(250,250,247,0.5)", fontFamily: "'Work Sans', sans-serif" }}>
                Blog
              </a>
              <a href="/privacy" className="text-xs hover:underline" style={{ color: "rgba(250,250,247,0.4)", fontFamily: "'Work Sans', sans-serif" }}>
                Privacy Policy
              </a>
            </div>
          </div>
        </div>
      </footer>

      <style>{`
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(12px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
}
