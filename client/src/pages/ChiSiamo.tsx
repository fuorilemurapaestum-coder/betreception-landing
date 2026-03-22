import { Link } from "wouter";
import { MessageCircle, Zap, TrendingUp, Shield, Users, ArrowRight, Target, Cog } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState, useEffect, useRef } from "react";

/*
 * DESIGN: Mediterranean Tech-Craft (consistent with Home.tsx)
 * Colors: Olive (#3D4F2F), Terracotta (#C4603C), Warm White (#FAFAF7), Sand (#F5F0E8)
 * Fonts: Space Grotesk (headings), Work Sans (body)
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

export default function ChiSiamo() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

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
            <a href="/chi-siamo" className="text-sm font-medium hidden sm:inline" style={{ color: "#C4603C", fontFamily: "'Work Sans', sans-serif" }}>
              Chi siamo
            </a>
            <a href="/blog" className="text-sm font-medium hidden sm:inline" style={{ color: "#3D4F2F", fontFamily: "'Work Sans', sans-serif" }}>
              Blog
            </a>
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

      {/* Hero */}
      <section className="pt-28 pb-16" style={{ background: "#FAFAF7" }}>
        <div className="container max-w-4xl mx-auto px-4">
          <AnimatedSection>
            <p
              className="text-xs font-semibold uppercase tracking-widest mb-6"
              style={{ color: "#C4603C", fontFamily: "'Space Grotesk', sans-serif" }}
            >
              Chi siamo
            </p>
            <h1
              className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-8 leading-tight"
              style={{ color: "#3D4F2F", fontFamily: "'Space Grotesk', sans-serif", lineHeight: 1.15 }}
            >
              Ottimizziamo, automatizziamo,
              <br />
              <span style={{ color: "#C4603C" }}>facciamo crescere il tuo business.</span>
            </h1>
          </AnimatedSection>
        </div>
      </section>

      {/* Story */}
      <section className="pb-16" style={{ background: "#FAFAF7" }}>
        <div className="container max-w-3xl mx-auto px-4">
          <AnimatedSection>
            <div className="space-y-6">
              <p
                className="text-lg"
                style={{ color: "#3D4F2F", fontFamily: "'Work Sans', sans-serif", lineHeight: 1.8, opacity: 0.85 }}
              >
                Siamo un team che lavora con un obiettivo chiaro: aiutare le aziende italiane a lavorare meglio, spendere meno e guadagnare di più. Ci occupiamo di ottimizzazione dei processi, automatizzazione delle attività ripetitive e strategie concrete per aumentare il fatturato.
              </p>
              <p
                className="text-lg"
                style={{ color: "#3D4F2F", fontFamily: "'Work Sans', sans-serif", lineHeight: 1.8, opacity: 0.85 }}
              >
                BET nasce dall'osservazione di un problema reale: ristoranti, lidi e strutture ricettive perdono ogni giorno prenotazioni, tempo e denaro per gestire manualmente ciò che può essere automatizzato. Telefonate senza risposta, messaggi accumulati, clienti stranieri ignorati per barriera linguistica.
              </p>
              <p
                className="text-lg"
                style={{ color: "#3D4F2F", fontFamily: "'Work Sans', sans-serif", lineHeight: 1.8, opacity: 0.85 }}
              >
                Abbiamo costruito un receptionist digitale che risolve questi problemi in modo concreto: risponde ai clienti in 3 secondi, prende prenotazioni, parla 4 lingue, lavora 24 ore su 24. Non è un esperimento tecnologico — è uno strumento pratico che si ripaga dal primo mese.
              </p>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* What we do */}
      <section className="py-16" style={{ background: "#F5F0E8" }}>
        <div className="container max-w-4xl mx-auto px-4">
          <AnimatedSection>
            <h2
              className="text-2xl sm:text-3xl font-bold mb-12"
              style={{ color: "#3D4F2F", fontFamily: "'Space Grotesk', sans-serif" }}
            >
              Cosa facciamo
            </h2>
            <div className="grid md:grid-cols-3 gap-8">
              {[
                {
                  icon: Cog,
                  title: "Ottimizzazione",
                  desc: "Analizziamo i processi della tua attività e identifichiamo dove stai perdendo tempo e risorse. Poi interveniamo con soluzioni mirate.",
                },
                {
                  icon: Zap,
                  title: "Automatizzazione",
                  desc: "Tutto ciò che può essere gestito in automatico, lo automatizziamo. Prenotazioni, risposte ai clienti, gestione della disponibilità.",
                },
                {
                  icon: TrendingUp,
                  title: "Monetizzazione",
                  desc: "Più efficienza significa più clienti serviti, meno prenotazioni perse, costi operativi ridotti. Il risultato è un fatturato che cresce.",
                },
              ].map((item, i) => (
                <AnimatedSection key={i} delay={i * 0.1}>
                  <div className="flex flex-col gap-4">
                    <div
                      className="w-12 h-12 rounded-full flex items-center justify-center"
                      style={{ background: "#3D4F2F" }}
                    >
                      <item.icon className="w-6 h-6" style={{ color: "#FAFAF7" }} />
                    </div>
                    <h3
                      className="text-lg font-bold"
                      style={{ color: "#3D4F2F", fontFamily: "'Space Grotesk', sans-serif" }}
                    >
                      {item.title}
                    </h3>
                    <p
                      className="text-sm"
                      style={{ color: "#3D4F2F", fontFamily: "'Work Sans', sans-serif", opacity: 0.75, lineHeight: 1.7 }}
                    >
                      {item.desc}
                    </p>
                  </div>
                </AnimatedSection>
              ))}
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Values */}
      <section className="py-16" style={{ background: "#FAFAF7" }}>
        <div className="container max-w-4xl mx-auto px-4">
          <AnimatedSection>
            <h2
              className="text-2xl sm:text-3xl font-bold mb-12"
              style={{ color: "#3D4F2F", fontFamily: "'Space Grotesk', sans-serif" }}
            >
              Come lavoriamo
            </h2>
          </AnimatedSection>
          <div className="grid md:grid-cols-2 gap-8">
            {[
              {
                icon: Target,
                title: "Risultati concreti",
                desc: "Non vendiamo promesse. Ogni soluzione che proponiamo ha un impatto misurabile sul tuo business: meno costi, più prenotazioni, più tempo libero.",
              },
              {
                icon: Shield,
                title: "Zero rischi",
                desc: "I primi due mesi sono gratuiti. Nessun contratto vincolante, nessuna penale. Se non sei soddisfatto, cancelli quando vuoi.",
              },
              {
                icon: Users,
                title: "Ci occupiamo noi di tutto",
                desc: "Dalla configurazione alla messa in funzione, non devi fare nulla. Ci dai le informazioni sulla tua struttura e pensiamo a tutto noi.",
              },
              {
                icon: Zap,
                title: "Operativi in tutta Italia",
                desc: "Lavoriamo con ristoranti, lidi e strutture ricettive su tutto il territorio nazionale. La configurazione è interamente da remoto.",
              },
            ].map((item, i) => (
              <AnimatedSection key={i} delay={i * 0.08}>
                <div className="flex gap-4">
                  <div
                    className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0"
                    style={{ background: "#3D4F2F" }}
                  >
                    <item.icon className="w-5 h-5" style={{ color: "#FAFAF7" }} />
                  </div>
                  <div>
                    <h3
                      className="text-base font-bold mb-1"
                      style={{ color: "#3D4F2F", fontFamily: "'Space Grotesk', sans-serif" }}
                    >
                      {item.title}
                    </h3>
                    <p
                      className="text-sm"
                      style={{ color: "#3D4F2F", fontFamily: "'Work Sans', sans-serif", opacity: 0.75, lineHeight: 1.7 }}
                    >
                      {item.desc}
                    </p>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16" style={{ background: "#3D4F2F" }}>
        <div className="container max-w-3xl mx-auto px-4 text-center">
          <AnimatedSection>
            <h2
              className="text-2xl sm:text-3xl font-bold mb-4"
              style={{ color: "#FAFAF7", fontFamily: "'Space Grotesk', sans-serif" }}
            >
              Vuoi saperne di più?
            </h2>
            <p
              className="text-base mb-8"
              style={{ color: "rgba(250,250,247,0.7)", fontFamily: "'Work Sans', sans-serif" }}
            >
              Prova la demo su WhatsApp o contattaci per un preventivo personalizzato.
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
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </a>
            </div>
          </AnimatedSection>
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
    </div>
  );
}
