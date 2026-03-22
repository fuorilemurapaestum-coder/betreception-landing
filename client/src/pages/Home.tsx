import { useState, useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import {
  Clock,
  Users,
  Globe,
  MessageCircle,
  Phone,
  PhoneCall,
  Shield,
  ChevronDown,
  Check,
  X,
  Mic,
  ArrowRight,
  Star,
} from "lucide-react";

/*
 * DESIGN: Mediterranean Tech-Craft
 * Colors: Olive (#3D4F2F), Terracotta (#C4603C), Warm White (#FAFAF7), Sand (#EDE5D8)
 * Fonts: Space Grotesk (headings), Work Sans (body)
 * Layout: Asymmetric sections, artisanal feel, no cold corporate tech
 * Tone: Premium but accessible, no AI/tech jargon
 */

const IMAGES = {
  hero: "https://d2xsxph8kpxj0f.cloudfront.net/310519663429762801/RhaRzdP4BuYs4nrsrvFSgG/hero-restaurant-Rk8DJibsVqoPiXVR2aoEjX.webp",
  phoneChat: "https://d2xsxph8kpxj0f.cloudfront.net/310519663429762801/RhaRzdP4BuYs4nrsrvFSgG/phone-chat-9GaTNMdmi7LrZoUSsfqNNN.webp",
  beachLido: "https://d2xsxph8kpxj0f.cloudfront.net/310519663429762801/RhaRzdP4BuYs4nrsrvFSgG/beach-lido-5kWfiLs3VXAahVDG5f2pV2.webp",
  stressedOwner: "https://d2xsxph8kpxj0f.cloudfront.net/310519663429762801/RhaRzdP4BuYs4nrsrvFSgG/stressed-owner-YgVAbG2ZUXt4a2P3EotXZE.webp",
  relaxedOwner: "https://d2xsxph8kpxj0f.cloudfront.net/310519663429762801/RhaRzdP4BuYs4nrsrvFSgG/relaxed-owner-SSyejfDiVSxfUACFqpAToe.webp",
};

// Hook for scroll-triggered animations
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

function AnimatedSection({
  children,
  className = "",
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  const { ref, isVisible } = useInView();
  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? "translateY(0)" : "translateY(28px)",
        transition: `opacity 0.7s ease-out ${delay}s, transform 0.7s ease-out ${delay}s`,
      }}
    >
      {children}
    </div>
  );
}

// Typing animation for WhatsApp demo
function TypingChat() {
  const messages = [
    { from: "customer", text: "Buonasera, vorrei prenotare un tavolo per sabato sera, 4 persone" },
    { from: "receptionist", text: "Buonasera e grazie per averci contattato. Per sabato sera abbiamo disponibilità alle 20:30 e alle 21:00. Quale orario preferisce?" },
    { from: "customer", text: "Le 20:30 va benissimo, grazie" },
    { from: "receptionist", text: "Perfetto. A quale nome desidero registrare la prenotazione?" },
    { from: "customer", text: "Rossi, Marco Rossi" },
    { from: "receptionist", text: "Prenotazione confermata: tavolo per 4 persone, sabato alle 20:30, a nome Rossi. Le auguriamo una piacevole serata." },
  ];

  const [visibleCount, setVisibleCount] = useState(0);

  useEffect(() => {
    if (visibleCount < messages.length) {
      const timer = setTimeout(
        () => setVisibleCount((c) => c + 1),
        visibleCount === 0 ? 800 : 1800
      );
      return () => clearTimeout(timer);
    }
  }, [visibleCount, messages.length]);

  return (
    <div className="flex flex-col gap-3 max-w-sm mx-auto">
      {/* Chat header */}
      <div className="flex items-center gap-3 pb-3" style={{ borderBottom: "1px solid rgba(61,79,47,0.15)" }}>
        <div className="w-10 h-10 rounded-full flex items-center justify-center" style={{ background: "#25D366" }}>
          <MessageCircle className="w-5 h-5 text-white" />
        </div>
        <div>
          <p className="font-semibold text-sm" style={{ color: "#3D4F2F", fontFamily: "'Space Grotesk', sans-serif" }}>Ristorante Da Mario</p>
          <p className="text-xs" style={{ color: "#7a8a6e" }}>online</p>
        </div>
      </div>

      {/* Messages */}
      <div className="flex flex-col gap-2.5 min-h-[320px]">
        {messages.slice(0, visibleCount).map((msg, i) => (
          <div
            key={i}
            className={`max-w-[85%] px-3.5 py-2.5 text-sm leading-relaxed ${
              msg.from === "customer" ? "self-end" : "self-start"
            }`}
            style={{
              background: msg.from === "customer" ? "#DCF8C6" : "#FFFFFF",
              color: "#1a1a1a",
              borderRadius: msg.from === "customer" ? "12px 12px 2px 12px" : "12px 12px 12px 2px",
              boxShadow: "0 1px 2px rgba(0,0,0,0.08)",
              animation: "fadeInUp 0.4s ease-out",
              fontFamily: "'Work Sans', sans-serif",
            }}
          >
            {msg.text}
            <span className="block text-right text-[10px] mt-1" style={{ color: "#8a8a8a" }}>
              {msg.from === "customer" ? "20:1" + i : "20:1" + i}
              {msg.from === "customer" && <Check className="inline w-3 h-3 ml-1" style={{ color: "#53bdeb" }} />}
            </span>
          </div>
        ))}
        {visibleCount < messages.length && visibleCount > 0 && (
          <div
            className="self-start px-4 py-2.5 text-sm"
            style={{
              background: "#FFFFFF",
              borderRadius: "12px 12px 12px 2px",
              boxShadow: "0 1px 2px rgba(0,0,0,0.08)",
            }}
          >
            <span className="flex gap-1">
              <span className="w-2 h-2 rounded-full animate-bounce" style={{ background: "#8a8a8a", animationDelay: "0s" }} />
              <span className="w-2 h-2 rounded-full animate-bounce" style={{ background: "#8a8a8a", animationDelay: "0.15s" }} />
              <span className="w-2 h-2 rounded-full animate-bounce" style={{ background: "#8a8a8a", animationDelay: "0.3s" }} />
            </span>
          </div>
        )}
      </div>
    </div>
  );
}

// Counter animation
function AnimatedCounter({ target, suffix = "" }: { target: number; suffix?: string }) {
  const [count, setCount] = useState(0);
  const { ref, isVisible } = useInView();

  useEffect(() => {
    if (!isVisible) return;
    let start = 0;
    const duration = 1500;
    const step = (timestamp: number) => {
      if (!start) start = timestamp;
      const progress = Math.min((timestamp - start) / duration, 1);
      setCount(Math.floor(progress * target));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [isVisible, target]);

  return <span ref={ref}>{count}{suffix}</span>;
}

export default function Home() {
  const [formData, setFormData] = useState({
    nome: "",
    attivita: "",
    telefono: "",
    messaggio: "",
  });
  const [formSubmitted, setFormSubmitted] = useState(false);

  const [formLoading, setFormLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormLoading(true);

    // Build WhatsApp message with form data
    const msg = `Nuova richiesta dal sito:\n\nNome: ${formData.nome}\nAttività: ${formData.attivita}\nTelefono: ${formData.telefono}${formData.messaggio ? `\nMessaggio: ${formData.messaggio}` : ""}`;
    const waUrl = `https://wa.me/393477151541?text=${encodeURIComponent(msg)}`;

    // Open WhatsApp to send the lead to the owner
    window.open(waUrl, "_blank");

    // Also send via Formspree as backup (free tier: 50/month)
    fetch("https://formspree.io/f/mqeywjeo", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        nome: formData.nome,
        attivita: formData.attivita,
        telefono: formData.telefono,
        messaggio: formData.messaggio,
      }),
    }).catch(() => {
      // Formspree is a backup, WhatsApp is primary
    });

    setFormLoading(false);
    setFormSubmitted(true);
  };

  return (
    <div className="min-h-screen" style={{ background: "#FAFAF7" }}>
      {/* ===== NAVIGATION ===== */}
      <nav
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
        style={{
          background: "rgba(250, 250, 247, 0.92)",
          backdropFilter: "blur(12px)",
          borderBottom: "1px solid rgba(61,79,47,0.1)",
        }}
      >
        <div className="container flex items-center justify-between py-4">
          <div className="flex items-center gap-2">
            <div
              className="w-9 h-9 rounded-full flex items-center justify-center"
              style={{ background: "#3D4F2F" }}
            >
              <MessageCircle className="w-5 h-5" style={{ color: "#FAFAF7" }} />
            </div>
            <span
              className="text-lg font-bold tracking-tight"
              style={{ fontFamily: "'Space Grotesk', sans-serif", color: "#3D4F2F" }}
            >
              BET
            </span>
            <span
              className="text-sm font-medium hidden sm:inline"
              style={{ fontFamily: "'Work Sans', sans-serif", color: "#3D4F2F", opacity: 0.6 }}
            >
              — Receptionist Digitale
            </span>
          </div>
          <div className="flex items-center gap-6">
            <a
              href="/chi-siamo"
              className="text-sm font-medium hidden sm:inline"
              style={{ color: "#3D4F2F", fontFamily: "'Work Sans', sans-serif" }}
            >
              Chi siamo
            </a>
            <a
              href="/blog"
              className="text-sm font-medium hidden sm:inline"
              style={{ color: "#3D4F2F", fontFamily: "'Work Sans', sans-serif" }}
            >
              Blog
            </a>
            <a href="#contatti">
              <Button
                className="text-sm font-semibold px-5 py-2"
                style={{
                  background: "#C4603C",
                  color: "#FAFAF7",
                  fontFamily: "'Space Grotesk', sans-serif",
                  border: "none",
                }}
              >
                Richiedi Preventivo
              </Button>
            </a>
          </div>
        </div>
      </nav>

      {/* ===== HERO SECTION ===== */}
      <section className="relative min-h-screen flex items-center" style={{ paddingTop: "80px" }}>
        {/* Background image */}
        <div className="absolute inset-0 z-0">
          <img
            src={IMAGES.hero}
            alt="Terrazza ristorante sul mare al tramonto"
            className="w-full h-full object-cover"
          />
          <div
            className="absolute inset-0"
            style={{
              background: "linear-gradient(135deg, rgba(26,26,26,0.75) 0%, rgba(26,26,26,0.4) 50%, rgba(26,26,26,0.2) 100%)",
            }}
          />
        </div>

        <div className="container relative z-10 py-20 lg:py-0">
          <div className="max-w-2xl">
            {/* Scarcity badge */}
            <div
              className="inline-flex items-center gap-2 px-4 py-2 mb-8"
              style={{
                background: "rgba(196,96,60,0.9)",
                borderRadius: "100px",
                backdropFilter: "blur(8px)",
              }}
            >
              <Star className="w-4 h-4" style={{ color: "#FFD700" }} />
              <span
                className="text-sm font-medium"
                style={{ color: "#FAFAF7", fontFamily: "'Work Sans', sans-serif" }}
              >
                Solo 3 nuove attivazioni a settimana
              </span>
            </div>

            <h1
              className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-6"
              style={{
                color: "#FAFAF7",
                fontFamily: "'Space Grotesk', sans-serif",
                lineHeight: 1.1,
              }}
            >
              Risponde ai clienti,
              <br />
              prende prenotazioni,
              <br />
              <span style={{ color: "#F0C087" }}>non va mai in ferie.</span>
            </h1>

            <p
              className="text-lg sm:text-xl mb-10 max-w-lg leading-relaxed"
              style={{
                color: "rgba(250,250,247,0.85)",
                fontFamily: "'Work Sans', sans-serif",
              }}
            >
              BET, il tuo receptionist digitale per ristoranti, lidi e stabilimenti balneari.
              Accoglie i tuoi clienti con professionalità, 24 ore su 24.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <a href="#come-funziona">
                <Button
                  className="text-base font-semibold px-8 py-6"
                  style={{
                    background: "#C4603C",
                    color: "#FAFAF7",
                    fontFamily: "'Space Grotesk', sans-serif",
                    border: "none",
                    fontSize: "16px",
                  }}
                >
                  Scopri come funziona
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </a>
              <a href="#demo">
                <Button
                  variant="outline"
                  className="text-base font-semibold px-8 py-6"
                  style={{
                    background: "transparent",
                    color: "#FAFAF7",
                    fontFamily: "'Space Grotesk', sans-serif",
                    border: "2px solid rgba(250,250,247,0.4)",
                    fontSize: "16px",
                  }}
                >
                  Prova la demo dal vivo
                </Button>
              </a>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10">
          <ChevronDown
            className="w-8 h-8 animate-bounce"
            style={{ color: "rgba(250,250,247,0.6)" }}
          />
        </div>
      </section>

      {/* ===== PROBLEM SECTION ===== */}
      <section className="py-20 lg:py-28" style={{ background: "#FAFAF7" }}>
        <div className="container">
          <AnimatedSection>
            <p
              className="text-sm font-semibold uppercase tracking-widest mb-4"
              style={{ color: "#C4603C", fontFamily: "'Space Grotesk', sans-serif" }}
            >
              Il problema che conosci bene
            </p>
          </AnimatedSection>

          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <AnimatedSection>
              <h2
                className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-8 leading-tight"
                style={{
                  color: "#3D4F2F",
                  fontFamily: "'Space Grotesk', sans-serif",
                  lineHeight: 1.15,
                }}
              >
                D'estate il telefono
                <br />
                non smette mai
                <br />
                di squillare.
              </h2>
              <div className="space-y-5">
                {[
                  "Clienti che chiamano mentre servi ai tavoli",
                  "Messaggi WhatsApp che si accumulano senza risposta",
                  "Prenotazioni perse perché nessuno ha risposto in tempo",
                  "Staff distratto dal servizio per rispondere al telefono",
                  "Clienti stranieri che non parlano italiano",
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <X
                      className="w-5 h-5 mt-0.5 flex-shrink-0"
                      style={{ color: "#C4603C" }}
                    />
                    <p
                      className="text-base lg:text-lg"
                      style={{
                        color: "#4a5a3e",
                        fontFamily: "'Work Sans', sans-serif",
                        lineHeight: 1.6,
                      }}
                    >
                      {item}
                    </p>
                  </div>
                ))}
              </div>
            </AnimatedSection>

            <AnimatedSection delay={0.2}>
              <div className="relative">
                <img
                  src={IMAGES.stressedOwner}
                  alt="Ristoratore stressato al telefono"
                  className="w-full object-cover"
                  style={{
                    borderRadius: "8px",
                    maxHeight: "500px",
                  }}
                />
                <div
                  className="absolute -bottom-4 -left-4 px-5 py-3"
                  style={{
                    background: "#C4603C",
                    borderRadius: "8px",
                    boxShadow: "0 4px 20px rgba(196,96,60,0.3)",
                  }}
                >
                  <p
                    className="text-sm font-semibold"
                    style={{ color: "#FAFAF7", fontFamily: "'Space Grotesk', sans-serif" }}
                  >
                    Il 67% dei clienti prenota via messaggio
                  </p>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* ===== SOLUTION SECTION ===== */}
      <section
        className="py-20 lg:py-28 relative"
        style={{ background: "#3D4F2F" }}
        id="come-funziona"
      >
        {/* Wave top */}
        <svg
          className="absolute top-0 left-0 w-full"
          style={{ transform: "translateY(-98%)" }}
          viewBox="0 0 1440 60"
          fill="none"
          preserveAspectRatio="none"
        >
          <path d="M0,60 L0,20 Q360,0 720,20 Q1080,40 1440,20 L1440,60 Z" fill="#3D4F2F" />
        </svg>

        <div className="container">
          <AnimatedSection>
            <p
              className="text-sm font-semibold uppercase tracking-widest mb-4"
              style={{ color: "#F0C087", fontFamily: "'Space Grotesk', sans-serif" }}
            >
              La soluzione
            </p>
            <h2
              className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6 leading-tight"
              style={{
                color: "#FAFAF7",
                fontFamily: "'Space Grotesk', sans-serif",
                lineHeight: 1.15,
              }}
            >
              Un receptionist che non dorme mai.
            </h2>
            <p
              className="text-lg mb-16 max-w-2xl"
              style={{
                color: "rgba(250,250,247,0.75)",
                fontFamily: "'Work Sans', sans-serif",
                lineHeight: 1.7,
              }}
            >
              Non è il classico "bot" che ti fa premere 1 o 2. È un assistente che conversa
              come una persona vera, con la professionalità di un maitre d'hotel.
            </p>
          </AnimatedSection>

          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            {/* Phone mockup with chat */}
            <AnimatedSection>
              <div
                className="relative mx-auto"
                style={{
                  maxWidth: "320px",
                  background: "#E8E4DF",
                  borderRadius: "32px",
                  padding: "12px",
                  boxShadow: "0 20px 60px rgba(0,0,0,0.3)",
                }}
              >
                <div
                  style={{
                    background: "#FAFAF7",
                    borderRadius: "24px",
                    padding: "20px 16px",
                    minHeight: "500px",
                  }}
                >
                  <TypingChat />
                </div>
              </div>
            </AnimatedSection>

            {/* Features */}
            <AnimatedSection delay={0.15}>
              <div className="space-y-8">
                {[
                  {
                    icon: <MessageCircle className="w-6 h-6" />,
                    title: "Conversa come una persona vera",
                    desc: "Capisce messaggi scritti male, abbreviazioni, frasi confuse. Risponde con educazione e professionalità.",
                  },
                  {
                    icon: <Mic className="w-6 h-6" />,
                    title: "Ascolta i messaggi vocali",
                    desc: "Il cliente manda un vocale? Lo ascolta, lo comprende e risponde. Come farebbe il tuo miglior collaboratore.",
                  },
                  {
                    icon: <Clock className="w-6 h-6" />,
                    title: "Risponde in 3 secondi, sempre",
                    desc: "24 ore su 24, 365 giorni l'anno. Anche a Ferragosto, anche alle 3 di notte.",
                  },
                  {
                    icon: <Globe className="w-6 h-6" />,
                    title: "Parla 4 lingue",
                    desc: "Italiano, inglese, tedesco e francese. I turisti stranieri si sentono accolti nella loro lingua.",
                  },
                ].map((feature, i) => (
                  <div key={i} className="flex gap-5">
                    <div
                      className="w-12 h-12 flex-shrink-0 flex items-center justify-center"
                      style={{
                        background: "rgba(240,192,135,0.2)",
                        borderRadius: "12px",
                        color: "#F0C087",
                      }}
                    >
                      {feature.icon}
                    </div>
                    <div>
                      <h3
                        className="text-lg font-bold mb-1"
                        style={{
                          color: "#FAFAF7",
                          fontFamily: "'Space Grotesk', sans-serif",
                        }}
                      >
                        {feature.title}
                      </h3>
                      <p
                        className="text-base"
                        style={{
                          color: "rgba(250,250,247,0.65)",
                          fontFamily: "'Work Sans', sans-serif",
                          lineHeight: 1.6,
                        }}
                      >
                        {feature.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </AnimatedSection>
          </div>
        </div>

        {/* Wave bottom */}
        <svg
          className="absolute bottom-0 left-0 w-full"
          style={{ transform: "translateY(98%)" }}
          viewBox="0 0 1440 60"
          fill="none"
          preserveAspectRatio="none"
        >
          <path d="M0,0 L0,40 Q360,60 720,40 Q1080,20 1440,40 L1440,0 Z" fill="#3D4F2F" />
        </svg>
      </section>

      {/* ===== WHAT IT DOES SECTION ===== */}
      <section className="py-24 lg:py-32" style={{ background: "#FAFAF7" }}>
        <div className="container">
          <AnimatedSection>
            <p
              className="text-sm font-semibold uppercase tracking-widest mb-4"
              style={{ color: "#C4603C", fontFamily: "'Space Grotesk', sans-serif" }}
            >
              Cosa fa in autonomia
            </p>
            <h2
              className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-16 leading-tight"
              style={{
                color: "#3D4F2F",
                fontFamily: "'Space Grotesk', sans-serif",
                lineHeight: 1.15,
              }}
            >
              Gestisce le prenotazioni
              <br />
              come il tuo miglior collaboratore.
            </h2>
          </AnimatedSection>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: <Users className="w-7 h-7" />,
                title: "Prende prenotazioni complete",
                desc: "Data, ora, nome, numero persone. Tutto registrato automaticamente nel tuo foglio di controllo.",
              },
              {
                icon: <Clock className="w-7 h-7" />,
                title: "Controlla la disponibilità",
                desc: "Sa quanti tavoli o ombrelloni hai liberi e propone gli orari disponibili in tempo reale.",
              },
              {
                icon: <Users className="w-7 h-7" />,
                title: "Unisce tavoli per gruppi",
                desc: "Per comitive numerose, combina automaticamente tavoli vicini per accomodare tutti.",
              },
              {
                icon: <Phone className="w-7 h-7" />,
                title: "Ti avvisa per le situazioni delicate",
                desc: "Richieste speciali, feste, allergie: ti manda una notifica istantanea sul tuo WhatsApp personale.",
              },
              {
                icon: <Shield className="w-7 h-7" />,
                title: "Gestisce cancellazioni e modifiche",
                desc: "Il cliente vuole cambiare orario? Cancellare? Ci pensa il receptionist, tu non devi fare nulla.",
              },
              {
                icon: <Globe className="w-7 h-7" />,
                title: "Accoglie i turisti stranieri",
                desc: "Risponde in italiano, inglese, tedesco e francese con la stessa naturalezza.",
              },
            ].map((item, i) => (
              <AnimatedSection key={i} delay={i * 0.1}>
                <div
                  className="h-full p-7"
                  style={{
                    background: "#F5F0E8",
                    borderRadius: "8px",
                    borderLeft: "3px solid #C4603C",
                  }}
                >
                  <div
                    className="mb-4"
                    style={{ color: "#3D4F2F" }}
                  >
                    {item.icon}
                  </div>
                  <h3
                    className="text-lg font-bold mb-2"
                    style={{
                      color: "#3D4F2F",
                      fontFamily: "'Space Grotesk', sans-serif",
                    }}
                  >
                    {item.title}
                  </h3>
                  <p
                    className="text-sm"
                    style={{
                      color: "#5a6a4e",
                      fontFamily: "'Work Sans', sans-serif",
                      lineHeight: 1.65,
                    }}
                  >
                    {item.desc}
                  </p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* ===== BEFORE/AFTER SECTION ===== */}
      <section className="py-20 lg:py-28" style={{ background: "#F5F0E8" }}>
        <div className="container">
          <AnimatedSection>
            <div className="text-center mb-16">
              <p
                className="text-sm font-semibold uppercase tracking-widest mb-4"
                style={{ color: "#C4603C", fontFamily: "'Space Grotesk', sans-serif" }}
              >
                La trasformazione
              </p>
              <h2
                className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight"
                style={{
                  color: "#3D4F2F",
                  fontFamily: "'Space Grotesk', sans-serif",
                  lineHeight: 1.15,
                }}
              >
                Prima e dopo BET
              </h2>
            </div>
          </AnimatedSection>

          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
            {/* Before */}
            <AnimatedSection>
              <div className="relative overflow-hidden" style={{ borderRadius: "8px" }}>
                <img
                  src={IMAGES.stressedOwner}
                  alt="Prima: ristoratore stressato"
                  className="w-full object-cover"
                  style={{ height: "350px" }}
                />
                <div
                  className="absolute inset-0 flex items-end"
                  style={{
                    background: "linear-gradient(to top, rgba(26,26,26,0.85) 0%, transparent 60%)",
                  }}
                >
                  <div className="p-8">
                    <span
                      className="inline-block px-3 py-1 text-xs font-bold uppercase tracking-wider mb-3"
                      style={{
                        background: "#C4603C",
                        color: "#FAFAF7",
                        borderRadius: "4px",
                        fontFamily: "'Space Grotesk', sans-serif",
                      }}
                    >
                      Prima
                    </span>
                    <p
                      className="text-lg font-semibold"
                      style={{ color: "#FAFAF7", fontFamily: "'Work Sans', sans-serif" }}
                    >
                      Telefono che squilla, clienti in attesa, prenotazioni perse, stress continuo.
                    </p>
                  </div>
                </div>
              </div>
            </AnimatedSection>

            {/* After */}
            <AnimatedSection delay={0.15}>
              <div className="relative overflow-hidden" style={{ borderRadius: "8px" }}>
                <img
                  src={IMAGES.relaxedOwner}
                  alt="Dopo: ristoratore sereno"
                  className="w-full object-cover"
                  style={{ height: "350px" }}
                />
                <div
                  className="absolute inset-0 flex items-end"
                  style={{
                    background: "linear-gradient(to top, rgba(26,26,26,0.85) 0%, transparent 60%)",
                  }}
                >
                  <div className="p-8">
                    <span
                      className="inline-block px-3 py-1 text-xs font-bold uppercase tracking-wider mb-3"
                      style={{
                        background: "#3D4F2F",
                        color: "#FAFAF7",
                        borderRadius: "4px",
                        fontFamily: "'Space Grotesk', sans-serif",
                      }}
                    >
                      Dopo
                    </span>
                    <p
                      className="text-lg font-semibold"
                      style={{ color: "#FAFAF7", fontFamily: "'Work Sans', sans-serif" }}
                    >
                      Tu accogli i clienti, il receptionist gestisce messaggi e prenotazioni.
                    </p>
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* ===== COMPARISON TABLE ===== */}
      <section className="py-20 lg:py-28" style={{ background: "#FAFAF7" }}>
        <div className="container">
          <AnimatedSection>
            <p
              className="text-sm font-semibold uppercase tracking-widest mb-4"
              style={{ color: "#C4603C", fontFamily: "'Space Grotesk', sans-serif" }}
            >
              Il confronto
            </p>
            <h2
              className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-16 leading-tight"
              style={{
                color: "#3D4F2F",
                fontFamily: "'Space Grotesk', sans-serif",
                lineHeight: 1.15,
              }}
            >
              Costa una frazione di un dipendente
              <br />
              e lavora il doppio.
            </h2>
          </AnimatedSection>

          <AnimatedSection delay={0.1}>
            <div className="overflow-x-auto">
              <table className="w-full" style={{ borderCollapse: "separate", borderSpacing: 0 }}>
                <thead>
                  <tr>
                    <th
                      className="text-left py-5 px-6 text-base font-semibold"
                      style={{
                        color: "#7a8a6e",
                        fontFamily: "'Space Grotesk', sans-serif",
                        borderBottom: "2px solid #E8E4DF",
                        width: "33%",
                      }}
                    ></th>
                    <th
                      className="text-center py-5 px-6 text-base font-semibold"
                      style={{
                        color: "#7a8a6e",
                        fontFamily: "'Space Grotesk', sans-serif",
                        borderBottom: "2px solid #E8E4DF",
                        width: "33%",
                      }}
                    >
                      Dipendente al telefono
                    </th>
                    <th
                      className="text-center py-5 px-6 text-base font-bold"
                      style={{
                        color: "#3D4F2F",
                        fontFamily: "'Space Grotesk', sans-serif",
                        borderBottom: "2px solid #3D4F2F",
                        background: "rgba(61,79,47,0.05)",
                        width: "33%",
                      }}
                    >
                      BET
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    { label: "Costo mensile", old: "Oltre 1.700€", new: "Solo 99€", highlight: true },
                    { label: "Orario", old: "8 ore al giorno", new: "24/7, 365 giorni" },
                    { label: "Clienti simultanei", old: "1 alla volta", new: "Illimitati" },
                    { label: "Lingue", old: "Solo italiano", new: "4 lingue" },
                    { label: "Ferie e malattia", old: "Sì", new: "Mai" },
                    { label: "Tempo di risposta", old: "Variabile", new: "3 secondi" },
                    { label: "Errori di trascrizione", old: "Possibili", new: "Zero" },
                  ].map((row, i) => (
                    <tr key={i}>
                      <td
                        className="py-4 px-6 text-sm font-medium"
                        style={{
                          color: "#3D4F2F",
                          fontFamily: "'Work Sans', sans-serif",
                          borderBottom: "1px solid #E8E4DF",
                        }}
                      >
                        {row.label}
                      </td>
                      <td
                        className="text-center py-4 px-6 text-sm"
                        style={{
                          color: "#8a7a6e",
                          fontFamily: "'Work Sans', sans-serif",
                          borderBottom: "1px solid #E8E4DF",
                        }}
                      >
                        {row.old}
                      </td>
                      <td
                        className={`text-center py-4 px-6 font-semibold ${row.highlight ? "text-xl" : "text-sm"}`}
                        style={{
                          color: row.highlight ? "#C4603C" : "#3D4F2F",
                          fontFamily: "'Space Grotesk', sans-serif",
                          borderBottom: "1px solid #E8E4DF",
                          background: "rgba(61,79,47,0.05)",
                        }}
                      >
                        {row.new}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* ===== HOW IT WORKS ===== */}
      <section className="py-20 lg:py-28" style={{ background: "#3D4F2F" }}>
        {/* Wave top */}
        <svg
          className="absolute left-0 w-full"
          style={{ transform: "translateY(-100%)" }}
          viewBox="0 0 1440 50"
          fill="none"
          preserveAspectRatio="none"
        >
          <path d="M0,50 L0,30 Q720,0 1440,30 L1440,50 Z" fill="#3D4F2F" />
        </svg>

        <div className="container">
          <AnimatedSection>
            <p
              className="text-sm font-semibold uppercase tracking-widest mb-4"
              style={{ color: "#F0C087", fontFamily: "'Space Grotesk', sans-serif" }}
            >
              Installazione
            </p>
            <h2
              className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-16 leading-tight"
              style={{
                color: "#FAFAF7",
                fontFamily: "'Space Grotesk', sans-serif",
                lineHeight: 1.15,
              }}
            >
              Pronto in pochi giorni.
              <br />
              Chiavi in mano.
            </h2>
          </AnimatedSection>

          <div className="grid sm:grid-cols-3 gap-8 lg:gap-12">
            {[
              {
                step: "01",
                title: "Una SIM dedicata",
                desc: "Una semplice SIM da 5€ diventa il \"Numero Prenotazioni\" della tua struttura. Il tuo WhatsApp personale resta intatto.",
              },
              {
                step: "02",
                title: "Configurazione su misura",
                desc: "Inseriamo i tuoi tavoli, ombrelloni, orari e prezzi. Il receptionist impara tutto sulla tua struttura.",
              },
              {
                step: "03",
                title: "Attivo e operativo",
                desc: "Da subito inizia a rispondere ai clienti. Tu controlli tutto da un foglio semplicissimo consultabile dal telefono.",
              },
            ].map((item, i) => (
              <AnimatedSection key={i} delay={i * 0.15}>
                <div>
                  <span
                    className="text-6xl font-bold block mb-4"
                    style={{
                      color: "rgba(240,192,135,0.3)",
                      fontFamily: "'Space Grotesk', sans-serif",
                    }}
                  >
                    {item.step}
                  </span>
                  <h3
                    className="text-xl font-bold mb-3"
                    style={{
                      color: "#FAFAF7",
                      fontFamily: "'Space Grotesk', sans-serif",
                    }}
                  >
                    {item.title}
                  </h3>
                  <p
                    className="text-base"
                    style={{
                      color: "rgba(250,250,247,0.65)",
                      fontFamily: "'Work Sans', sans-serif",
                      lineHeight: 1.65,
                    }}
                  >
                    {item.desc}
                  </p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* ===== DASHBOARD / GESTIONALE SECTION ===== */}
      <section className="py-20 lg:py-28" style={{ background: "#F5F0E8" }}>
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <AnimatedSection>
              <p
                className="text-sm font-semibold uppercase tracking-widest mb-4"
                style={{ color: "#C4603C", fontFamily: "'Space Grotesk', sans-serif" }}
              >
                Il tuo pannello di controllo
              </p>
              <h2
                className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6 leading-tight"
                style={{
                  color: "#3D4F2F",
                  fontFamily: "'Space Grotesk', sans-serif",
                  lineHeight: 1.15,
                }}
              >
                Controlli tutto
                <br />
                da un unico schermo.
              </h2>
              <p
                className="text-lg mb-8"
                style={{
                  color: "#5a6a4e",
                  fontFamily: "'Work Sans', sans-serif",
                  lineHeight: 1.7,
                }}
              >
                Il gestionale è un pannello semplice e intuitivo che ti mostra tutte le prenotazioni
                in tempo reale. Puoi consultarlo dal tuo computer, dal tablet alla cassa,
                o dal monitor del tuo lido. Nessuna app da scaricare, nessuna formazione necessaria.
              </p>
              <div className="space-y-4 mb-8">
                {[
                  {
                    icon: <Globe className="w-5 h-5" />,
                    text: "Accessibile da qualsiasi dispositivo con un browser",
                  },
                  {
                    icon: <Users className="w-5 h-5" />,
                    text: "Vedi prenotazioni, disponibilità e stato in tempo reale",
                  },
                  {
                    icon: <Shield className="w-5 h-5" />,
                    text: "Ideale anche per il monitor alla reception o alla cassa del lido",
                  },
                  {
                    icon: <Clock className="w-5 h-5" />,
                    text: "Aggiornamento automatico — nessun refresh manuale",
                  },
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <div
                      className="w-8 h-8 flex-shrink-0 flex items-center justify-center"
                      style={{
                        background: "rgba(61,79,47,0.1)",
                        borderRadius: "8px",
                        color: "#3D4F2F",
                      }}
                    >
                      {item.icon}
                    </div>
                    <p
                      className="text-base"
                      style={{
                        color: "#3D4F2F",
                        fontFamily: "'Work Sans', sans-serif",
                      }}
                    >
                      {item.text}
                    </p>
                  </div>
                ))}
              </div>
            </AnimatedSection>

            <AnimatedSection delay={0.15}>
              <div
                className="relative"
                style={{
                  borderRadius: "12px",
                  overflow: "hidden",
                  boxShadow: "0 20px 60px rgba(0,0,0,0.15)",
                }}
              >
                <img
                  src="https://d2xsxph8kpxj0f.cloudfront.net/310519663429762801/RhaRzdP4BuYs4nrsrvFSgG/dashboard-mockup-kfttRNdbNaFRFNTKtBLHeL.webp"
                  alt="Dashboard gestionale BET - pannello prenotazioni su desktop"
                  className="w-full object-contain"
                />
                <div
                  className="absolute bottom-0 left-0 right-0 py-3 px-5 flex items-center justify-between"
                  style={{
                    background: "rgba(61,79,47,0.9)",
                    backdropFilter: "blur(8px)",
                  }}
                >
                  <p
                    className="text-sm font-medium"
                    style={{ color: "#FAFAF7", fontFamily: "'Space Grotesk', sans-serif" }}
                  >
                    Dashboard BET
                  </p>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full" style={{ background: "#25D366" }} />
                    <span
                      className="text-xs"
                      style={{ color: "rgba(250,250,247,0.7)", fontFamily: "'Work Sans', sans-serif" }}
                    >
                      Aggiornamento in tempo reale
                    </span>
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* ===== LIDO SECTION ===== */}
      <section className="relative py-20 lg:py-28">
        <div className="absolute inset-0 z-0">
          <img
            src={IMAGES.beachLido}
            alt="Lido sulla costa"
            className="w-full h-full object-cover"
          />
          <div
            className="absolute inset-0"
            style={{
              background: "linear-gradient(to right, rgba(26,26,26,0.8) 0%, rgba(26,26,26,0.4) 100%)",
            }}
          />
        </div>
        <div className="container relative z-10">
          <AnimatedSection>
            <div className="max-w-xl">
              <p
                className="text-sm font-semibold uppercase tracking-widest mb-4"
                style={{ color: "#F0C087", fontFamily: "'Space Grotesk', sans-serif" }}
              >
                Per lidi e stabilimenti balneari
              </p>
              <h2
                className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6 leading-tight"
                style={{
                  color: "#FAFAF7",
                  fontFamily: "'Space Grotesk', sans-serif",
                  lineHeight: 1.15,
                }}
              >
                Funziona anche per
                <br />
                ombrelloni e lettini.
              </h2>
              <p
                className="text-lg mb-8"
                style={{
                  color: "rgba(250,250,247,0.8)",
                  fontFamily: "'Work Sans', sans-serif",
                  lineHeight: 1.7,
                }}
              >
                Il receptionist gestisce le prenotazioni degli ombrelloni esattamente come i tavoli del ristorante.
                File, posizioni, prezzi stagionali — tutto configurato su misura per la tua struttura.
              </p>
              <div className="flex flex-wrap gap-4 mb-8">
                {["Ombrelloni", "Lettini", "Cabine", "Tavoli ristorante", "Gazebo"].map((item) => (
                  <span
                    key={item}
                    className="px-4 py-2 text-sm font-medium"
                    style={{
                      background: "rgba(250,250,247,0.15)",
                      color: "#FAFAF7",
                      borderRadius: "100px",
                      fontFamily: "'Work Sans', sans-serif",
                      border: "1px solid rgba(250,250,247,0.2)",
                    }}
                  >
                    {item}
                  </span>
                ))}
              </div>
              <a href="/lidi">
                <Button
                  variant="outline"
                  className="text-sm font-semibold px-6 py-3 rounded-full"
                  style={{ borderColor: "rgba(250,250,247,0.3)", color: "#FAFAF7", fontFamily: "'Space Grotesk', sans-serif" }}
                >
                  Scopri di più per i lidi <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </a>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* ===== STATS SECTION ===== */}
      <section className="py-16 lg:py-20" style={{ background: "#FAFAF7" }}>
        <div className="container">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { value: 3, suffix: " sec", label: "Tempo di risposta" },
              { value: 24, suffix: "/7", label: "Sempre attivo" },
              { value: 4, suffix: "", label: "Lingue parlate" },
              { value: 99, suffix: "€", label: "Al mese" },
            ].map((stat, i) => (
              <AnimatedSection key={i} delay={i * 0.1}>
                <div className="text-center">
                  <p
                    className="text-4xl lg:text-5xl font-bold mb-2"
                    style={{
                      color: "#C4603C",
                      fontFamily: "'Space Grotesk', sans-serif",
                    }}
                  >
                    <AnimatedCounter target={stat.value} suffix={stat.suffix} />
                  </p>
                  <p
                    className="text-sm font-medium"
                    style={{
                      color: "#7a8a6e",
                      fontFamily: "'Work Sans', sans-serif",
                    }}
                  >
                    {stat.label}
                  </p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* ===== VOICE MODULE COMING SOON ===== */}
      <section className="py-20 lg:py-28 relative overflow-hidden" style={{ background: "#3D4F2F" }}>
        <div className="container relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <AnimatedSection>
              <div
                className="inline-flex items-center gap-2 px-4 py-2 mb-6"
                style={{
                  background: "rgba(240,192,135,0.15)",
                  borderRadius: "100px",
                  border: "1px solid rgba(240,192,135,0.3)",
                }}
              >
                <span
                  className="text-sm font-medium"
                  style={{ color: "#F0C087", fontFamily: "'Work Sans', sans-serif" }}
                >
                  Prossimamente
                </span>
              </div>
              <h2
                className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6 leading-tight"
                style={{
                  color: "#FAFAF7",
                  fontFamily: "'Space Grotesk', sans-serif",
                  lineHeight: 1.15,
                }}
              >
                Oggi risponde su WhatsApp.
                <br />
                <span style={{ color: "#F0C087" }}>Domani, anche al telefono.</span>
              </h2>
              <p
                className="text-lg mb-8 max-w-lg"
                style={{
                  color: "rgba(250,250,247,0.75)",
                  fontFamily: "'Work Sans', sans-serif",
                  lineHeight: 1.7,
                }}
              >
                Per le strutture che ricevono molte chiamate, è in arrivo il modulo voce:
                il receptionist risponderà direttamente al telefono, con voce naturale,
                in italiano e nelle altre lingue.
              </p>
              <div className="space-y-4">
                {[
                  "Risponde alle telefonate con voce naturale",
                  "Prende prenotazioni anche a voce",
                  "Trasferisce le chiamate importanti al tuo cellulare",
                  "Stesso tono professionale del receptionist WhatsApp",
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <div
                      className="w-6 h-6 flex-shrink-0 flex items-center justify-center"
                      style={{
                        background: "rgba(240,192,135,0.2)",
                        borderRadius: "50%",
                      }}
                    >
                      <Check className="w-3.5 h-3.5" style={{ color: "#F0C087" }} />
                    </div>
                    <p
                      className="text-base"
                      style={{
                        color: "rgba(250,250,247,0.8)",
                        fontFamily: "'Work Sans', sans-serif",
                      }}
                    >
                      {item}
                    </p>
                  </div>
                ))}
              </div>
            </AnimatedSection>

            <AnimatedSection delay={0.15}>
              <div className="flex items-center justify-center">
                <div
                  className="relative"
                  style={{
                    width: "280px",
                    height: "280px",
                  }}
                >
                  {/* Outer ring */}
                  <div
                    className="absolute inset-0 rounded-full"
                    style={{
                      border: "2px solid rgba(240,192,135,0.15)",
                    }}
                  />
                  {/* Middle ring */}
                  <div
                    className="absolute rounded-full"
                    style={{
                      top: "30px",
                      left: "30px",
                      right: "30px",
                      bottom: "30px",
                      border: "2px solid rgba(240,192,135,0.25)",
                    }}
                  />
                  {/* Inner circle with icon */}
                  <div
                    className="absolute flex items-center justify-center rounded-full"
                    style={{
                      top: "70px",
                      left: "70px",
                      right: "70px",
                      bottom: "70px",
                      background: "rgba(240,192,135,0.12)",
                      border: "2px solid rgba(240,192,135,0.35)",
                    }}
                  >
                    <PhoneCall className="w-16 h-16" style={{ color: "#F0C087" }} />
                  </div>
                  {/* Decorative dots */}
                  <div
                    className="absolute w-3 h-3 rounded-full"
                    style={{ background: "#F0C087", top: "20px", left: "50%", transform: "translateX(-50%)", opacity: 0.6 }}
                  />
                  <div
                    className="absolute w-2 h-2 rounded-full"
                    style={{ background: "#F0C087", bottom: "40px", right: "20px", opacity: 0.4 }}
                  />
                  <div
                    className="absolute w-2.5 h-2.5 rounded-full"
                    style={{ background: "#F0C087", top: "50%", left: "10px", transform: "translateY(-50%)", opacity: 0.5 }}
                  />
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* ===== DEMO SECTION ===== */}
      <section className="py-20 lg:py-28" style={{ background: "#F5F0E8" }} id="demo">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <AnimatedSection>
              <p
                className="text-sm font-semibold uppercase tracking-widest mb-4"
                style={{ color: "#C4603C", fontFamily: "'Space Grotesk', sans-serif" }}
              >
                Provalo adesso
              </p>
              <h2
                className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6 leading-tight"
                style={{
                  color: "#3D4F2F",
                  fontFamily: "'Space Grotesk', sans-serif",
                  lineHeight: 1.15,
                }}
              >
                Manda un messaggio.
                <br />
                Vedi come risponde.
              </h2>
              <p
                className="text-lg mb-8"
                style={{
                  color: "#5a6a4e",
                  fontFamily: "'Work Sans', sans-serif",
                  lineHeight: 1.7,
                }}
              >
                Prova a prenotare un tavolo, chiedi informazioni, manda un vocale.
                Vedrai con i tuoi occhi come conversa con i clienti.
              </p>
              <a
                href="https://wa.me/393484700565?text=Buonasera%2C%20vorrei%20prenotare%20un%20tavolo"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button
                  className="text-base font-semibold px-8 py-6"
                  style={{
                    background: "#25D366",
                    color: "#FAFAF7",
                    fontFamily: "'Space Grotesk', sans-serif",
                    border: "none",
                    fontSize: "16px",
                  }}
                >
                  <MessageCircle className="w-5 h-5 mr-2" />
                  Prova la demo su WhatsApp
                </Button>
              </a>
            </AnimatedSection>

            <AnimatedSection delay={0.15}>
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
                    color: "#5a6a4e",
                    fontFamily: "'Work Sans', sans-serif",
                    maxWidth: "280px",
                  }}
                >
                  Inquadra il QR code con il telefono per aprire la chat WhatsApp e provare il receptionist dal vivo.
                </p>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* ===== FAQ SECTION ===== */}
      <section className="py-20 lg:py-28" style={{ background: "#FAFAF7" }}>
        <div className="container">
          <AnimatedSection>
            <p
              className="text-sm font-semibold uppercase tracking-widest mb-4"
              style={{ color: "#C4603C", fontFamily: "'Space Grotesk', sans-serif" }}
            >
              Domande frequenti
            </p>
            <h2
              className="text-3xl sm:text-4xl font-bold mb-16 leading-tight"
              style={{
                color: "#3D4F2F",
                fontFamily: "'Space Grotesk', sans-serif",
              }}
            >
              Tutto quello che vuoi sapere.
            </h2>
          </AnimatedSection>

          <div className="max-w-3xl space-y-6">
            {[
              {
                q: "Quanto costa?",
                a: "Il servizio parte da 99\u20ac al mese. I primi due mesi sono gratuiti, cos\u00ec puoi valutare il receptionist con calma prima di decidere. Nessun obbligo: puoi cancellare in qualsiasi momento.",
              },
              {
                q: "C'\u00e8 un periodo di prova?",
                a: "S\u00ec. I primi due mesi sono completamente gratuiti. Nessun vincolo, nessun obbligo di rinnovo. Se non sei soddisfatto, puoi interrompere quando vuoi senza costi.",
              },
              {
                q: "Devo cambiare il mio numero WhatsApp?",
                a: "Assolutamente no. Il receptionist usa una SIM dedicata, un numero separato. Il tuo WhatsApp personale resta esattamente come prima.",
              },
              {
                q: "I miei clienti capiranno che non \u00e8 una persona vera?",
                a: "Il receptionist conversa in modo naturale, con educazione e professionalit\u00e0. Usa il \"Lei\", saluta in base all'orario, gestisce richieste complesse. La maggior parte dei clienti non nota la differenza.",
              },
              {
                q: "Cosa succede se un cliente ha una richiesta particolare?",
                a: "Per richieste speciali (feste, allergie, eventi), il receptionist ti avvisa immediatamente con una notifica sul tuo WhatsApp personale. Decidi tu come gestire la situazione.",
              },
              {
                q: "Quanto tempo ci vuole per l'installazione?",
                a: "Ci occupiamo noi di tutto. Ti chiediamo i dati della tua struttura (tavoli, orari, prezzi) e in pochi giorni il receptionist \u00e8 operativo. Serve solo una SIM dedicata.",
              },
              {
                q: "Posso controllare le prenotazioni?",
                a: "Certo. Hai un pannello gestionale (dashboard) accessibile da qualsiasi dispositivo: il tuo computer, il tablet alla cassa, o il monitor del lido. Vedi tutte le prenotazioni in tempo reale, senza scaricare nessuna app.",
              },
              {
                q: "Posso cancellare quando voglio?",
                a: "S\u00ec, senza vincoli. Non ci sono contratti a lungo termine n\u00e9 penali di uscita. Se decidi che il servizio non fa per te, puoi interrompere in qualsiasi momento.",
              },
            ].map((faq, i) => (
              <AnimatedSection key={i} delay={i * 0.05}>
                <details
                  className="group"
                  style={{
                    borderBottom: "1px solid #E8E4DF",
                  }}
                >
                  <summary
                    className="flex items-center justify-between py-5 cursor-pointer list-none"
                    style={{
                      fontFamily: "'Space Grotesk', sans-serif",
                      color: "#3D4F2F",
                      fontWeight: 600,
                      fontSize: "17px",
                    }}
                  >
                    {faq.q}
                    <ChevronDown
                      className="w-5 h-5 flex-shrink-0 transition-transform group-open:rotate-180"
                      style={{ color: "#C4603C" }}
                    />
                  </summary>
                  <p
                    className="pb-5"
                    style={{
                      color: "#5a6a4e",
                      fontFamily: "'Work Sans', sans-serif",
                      lineHeight: 1.7,
                      fontSize: "15px",
                    }}
                  >
                    {faq.a}
                  </p>
                </details>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* ===== PRICING / CTA SECTION ===== */}
      <section
        className="py-20 lg:py-28"
        style={{ background: "#3D4F2F" }}
        id="contatti"
      >
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
            {/* Left: Offer */}
            <AnimatedSection>
              <div>
                <div
                  className="inline-flex items-center gap-2 px-4 py-2 mb-8"
                  style={{
                    background: "rgba(196,96,60,0.9)",
                    borderRadius: "100px",
                  }}
                >
                  <Star className="w-4 h-4" style={{ color: "#FFD700" }} />
                  <span
                    className="text-sm font-medium"
                    style={{ color: "#FAFAF7", fontFamily: "'Work Sans', sans-serif" }}
                  >
                    Offerta lancio — posti limitati
                  </span>
                </div>

                <h2
                  className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6 leading-tight"
                  style={{
                    color: "#FAFAF7",
                    fontFamily: "'Space Grotesk', sans-serif",
                    lineHeight: 1.15,
                  }}
                >
                  A partire da
                  <br />
                  <span
                    className="text-5xl sm:text-6xl lg:text-7xl"
                    style={{ color: "#F0C087" }}
                  >
                    99€
                  </span>
                  <span
                    className="text-2xl sm:text-3xl"
                    style={{ color: "rgba(240,192,135,0.7)" }}
                  >
                    {" "}/mese
                  </span>
                </h2>

                <div className="space-y-4 mb-10">
                  {[
                    "Configurazione su misura per la tua struttura",
                    "Primi due mesi gratis",
                    "Assistenza dedicata",
                    "Solo 3 nuove attivazioni a settimana",
                  ].map((item, i) => (
                    <div key={i} className="flex items-center gap-3">
                      <Check className="w-5 h-5 flex-shrink-0" style={{ color: "#F0C087" }} />
                      <p
                        className="text-base"
                        style={{
                          color: "rgba(250,250,247,0.8)",
                          fontFamily: "'Work Sans', sans-serif",
                        }}
                      >
                        {item}
                      </p>
                    </div>
                  ))}
                </div>

                <p
                  className="text-sm"
                  style={{
                    color: "rgba(250,250,247,0.5)",
                    fontFamily: "'Work Sans', sans-serif",
                    lineHeight: 1.6,
                  }}
                >
                  Ogni struttura è diversa. Contattaci per un preventivo personalizzato
                  in base alle tue esigenze specifiche.
                </p>
              </div>
            </AnimatedSection>

            {/* Right: Contact Form */}
            <AnimatedSection delay={0.15}>
              <div
                className="p-8 lg:p-10"
                style={{
                  background: "rgba(250,250,247,0.08)",
                  borderRadius: "8px",
                  border: "1px solid rgba(250,250,247,0.1)",
                }}
              >
                {formSubmitted ? (
                  <div className="text-center py-12">
                    <div
                      className="w-16 h-16 mx-auto mb-6 flex items-center justify-center"
                      style={{ background: "rgba(240,192,135,0.2)", borderRadius: "50%" }}
                    >
                      <Check className="w-8 h-8" style={{ color: "#F0C087" }} />
                    </div>
                    <h3
                      className="text-2xl font-bold mb-3"
                      style={{ color: "#FAFAF7", fontFamily: "'Space Grotesk', sans-serif" }}
                    >
                      Richiesta inviata
                    </h3>
                    <p
                      className="text-base"
                      style={{ color: "rgba(250,250,247,0.7)", fontFamily: "'Work Sans', sans-serif" }}
                    >
                      Ti contatteremo entro 24 ore per un preventivo personalizzato.
                    </p>
                  </div>
                ) : (
                  <>
                    <h3
                      className="text-2xl font-bold mb-2"
                      style={{ color: "#FAFAF7", fontFamily: "'Space Grotesk', sans-serif" }}
                    >
                      Richiedi un preventivo
                    </h3>
                    <p
                      className="text-sm mb-8"
                      style={{ color: "rgba(250,250,247,0.6)", fontFamily: "'Work Sans', sans-serif" }}
                    >
                      Compila il modulo e ti ricontatteremo per una consulenza gratuita.
                    </p>

                    <form onSubmit={handleSubmit} className="space-y-5">
                      <div>
                        <label
                          className="block text-sm font-medium mb-2"
                          style={{ color: "rgba(250,250,247,0.8)", fontFamily: "'Work Sans', sans-serif" }}
                        >
                          Nome e cognome
                        </label>
                        <input
                          type="text"
                          required
                          value={formData.nome}
                          onChange={(e) => setFormData({ ...formData, nome: e.target.value })}
                          className="w-full px-4 py-3 text-sm"
                          style={{
                            background: "rgba(250,250,247,0.08)",
                            border: "1px solid rgba(250,250,247,0.15)",
                            borderRadius: "6px",
                            color: "#FAFAF7",
                            fontFamily: "'Work Sans', sans-serif",
                            outline: "none",
                          }}
                          placeholder="Mario Rossi"
                        />
                      </div>
                      <div>
                        <label
                          className="block text-sm font-medium mb-2"
                          style={{ color: "rgba(250,250,247,0.8)", fontFamily: "'Work Sans', sans-serif" }}
                        >
                          Nome della struttura
                        </label>
                        <input
                          type="text"
                          required
                          value={formData.attivita}
                          onChange={(e) => setFormData({ ...formData, attivita: e.target.value })}
                          className="w-full px-4 py-3 text-sm"
                          style={{
                            background: "rgba(250,250,247,0.08)",
                            border: "1px solid rgba(250,250,247,0.15)",
                            borderRadius: "6px",
                            color: "#FAFAF7",
                            fontFamily: "'Work Sans', sans-serif",
                            outline: "none",
                          }}
                          placeholder="Ristorante Da Mario"
                        />
                      </div>
                      <div>
                        <label
                          className="block text-sm font-medium mb-2"
                          style={{ color: "rgba(250,250,247,0.8)", fontFamily: "'Work Sans', sans-serif" }}
                        >
                          Telefono
                        </label>
                        <input
                          type="tel"
                          required
                          value={formData.telefono}
                          onChange={(e) => setFormData({ ...formData, telefono: e.target.value })}
                          className="w-full px-4 py-3 text-sm"
                          style={{
                            background: "rgba(250,250,247,0.08)",
                            border: "1px solid rgba(250,250,247,0.15)",
                            borderRadius: "6px",
                            color: "#FAFAF7",
                            fontFamily: "'Work Sans', sans-serif",
                            outline: "none",
                          }}
                          placeholder="+39 347 123 4567"
                        />
                      </div>
                      <div>
                        <label
                          className="block text-sm font-medium mb-2"
                          style={{ color: "rgba(250,250,247,0.8)", fontFamily: "'Work Sans', sans-serif" }}
                        >
                          Messaggio (opzionale)
                        </label>
                        <textarea
                          value={formData.messaggio}
                          onChange={(e) => setFormData({ ...formData, messaggio: e.target.value })}
                          rows={3}
                          className="w-full px-4 py-3 text-sm resize-none"
                          style={{
                            background: "rgba(250,250,247,0.08)",
                            border: "1px solid rgba(250,250,247,0.15)",
                            borderRadius: "6px",
                            color: "#FAFAF7",
                            fontFamily: "'Work Sans', sans-serif",
                            outline: "none",
                          }}
                          placeholder="Raccontaci della tua struttura..."
                        />
                      </div>
                      <Button
                        type="submit"
                        className="w-full text-base font-semibold py-6"
                        style={{
                          background: "#C4603C",
                          color: "#FAFAF7",
                          fontFamily: "'Space Grotesk', sans-serif",
                          border: "none",
                          fontSize: "16px",
                        }}
                      >
                        Invia richiesta
                        <ArrowRight className="w-5 h-5 ml-2" />
                      </Button>
                    </form>
                  </>
                )}
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* ===== FOOTER ===== */}
      <footer className="py-10" style={{ background: "#2a3a20", borderTop: "1px solid rgba(250,250,247,0.08)" }}>
        <div className="container">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <div
                className="w-7 h-7 rounded-full flex items-center justify-center"
                style={{ background: "rgba(250,250,247,0.15)" }}
              >
                <MessageCircle className="w-4 h-4" style={{ color: "#FAFAF7" }} />
              </div>
              <span
                className="text-sm font-semibold"
                style={{ color: "rgba(250,250,247,0.7)", fontFamily: "'Space Grotesk', sans-serif" }}
              >
                BET
              </span>
            </div>
            <div className="flex items-center gap-4">
              <p
                className="text-xs"
                style={{ color: "rgba(250,250,247,0.4)", fontFamily: "'Work Sans', sans-serif" }}
              >
                Il tuo receptionist digitale per ristoranti, lidi e stabilimenti balneari
              </p>
              <a
                href="/chi-siamo"
                className="text-xs hover:underline"
                style={{ color: "rgba(250,250,247,0.5)", fontFamily: "'Work Sans', sans-serif" }}
              >
                Chi siamo
              </a>
              <a
                href="/blog"
                className="text-xs hover:underline"
                style={{ color: "rgba(250,250,247,0.5)", fontFamily: "'Work Sans', sans-serif" }}
              >
                Blog
              </a>
              <a
                href="/privacy"
                className="text-xs hover:underline"
                style={{ color: "rgba(250,250,247,0.4)", fontFamily: "'Work Sans', sans-serif" }}
              >
                Privacy Policy
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
