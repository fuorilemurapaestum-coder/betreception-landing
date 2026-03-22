import { Link } from "wouter";
import { ArrowRight, Calendar, Clock, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState, useEffect, useRef } from "react";

/*
 * DESIGN: Mediterranean Tech-Craft (consistent with Home.tsx)
 * Colors: Olive (#3D4F2F), Terracotta (#C4603C), Warm White (#FAFAF7), Sand (#EDE5D8)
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

export interface BlogArticle {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  category: string;
  image: string;
}

export const blogArticles: BlogArticle[] = [
  {
    slug: "receptionist-digitale-whatsapp-ristoranti",
    title: "Receptionist digitale WhatsApp per ristoranti: come funziona e perché conviene",
    excerpt: "Scopri come un assistente virtuale su WhatsApp può gestire le prenotazioni del tuo ristorante 24/7, rispondendo ai clienti in 3 secondi con la professionalità di un maitre d'hotel.",
    date: "18 marzo 2026",
    readTime: "6 min",
    category: "Ristorazione",
    image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&q=80",
  },
  {
    slug: "gestione-prenotazioni-ombrelloni-automatica",
    title: "Gestione prenotazioni ombrelloni: la soluzione automatica per lidi e stabilimenti balneari",
    excerpt: "Come automatizzare le prenotazioni di ombrelloni, lettini e cabine senza perdere il tocco personale. La guida completa per titolari di stabilimenti balneari.",
    date: "15 marzo 2026",
    readTime: "7 min",
    category: "Stabilimenti Balneari",
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&q=80",
  },
  {
    slug: "chatbot-whatsapp-vs-receptionist-digitale",
    title: "Chatbot WhatsApp vs Receptionist Digitale: le differenze che contano per la tua attività",
    excerpt: "Non tutti i bot sono uguali. Ecco perché un receptionist digitale che conversa come una persona vera è diverso dai classici chatbot con menu a pulsanti.",
    date: "12 marzo 2026",
    readTime: "5 min",
    category: "Tecnologia",
    image: "https://images.unsplash.com/photo-1611746872915-64382b5c76da?w=800&q=80",
  },
  {
    slug: "prenotazioni-ristorante-whatsapp-guida-completa",
    title: "Prenotazioni ristorante su WhatsApp: guida completa per ristoratori",
    excerpt: "WhatsApp è il canale preferito dai clienti per prenotare. Ecco come trasformarlo nel tuo sistema di prenotazione più efficiente, senza cambiare il tuo numero personale.",
    date: "8 marzo 2026",
    readTime: "8 min",
    category: "Ristorazione",
    image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&q=80",
  },
  {
    slug: "assistente-virtuale-multilingua-turismo",
    title: "Assistente virtuale multilingua: accogliere i turisti stranieri nella loro lingua",
    excerpt: "Il 40% dei turisti in Italia è straniero. Un assistente che parla italiano, inglese, tedesco e francese può fare la differenza tra una prenotazione persa e un cliente fidelizzato.",
    date: "5 marzo 2026",
    readTime: "6 min",
    category: "Turismo",
    image: "https://images.unsplash.com/photo-1523906834658-6e24ef2386f9?w=800&q=80",
  },
  {
    slug: "ridurre-costi-personale-ristorazione-automazione",
    title: "Come ridurre i costi del personale nella ristorazione senza perdere qualità del servizio",
    excerpt: "Con un receptionist digitale a 99€/mese al posto di un addetto al telefono da 1.700€, risparmi oltre 19.000€ l'anno mantenendo un servizio impeccabile.",
    date: "1 marzo 2026",
    readTime: "7 min",
    category: "Business",
    image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&q=80",
  },
];

export default function Blog() {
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

      {/* Hero */}
      <section className="pt-32 pb-16 lg:pt-40 lg:pb-20" style={{ background: "#3D4F2F" }}>
        <div className="container">
          <AnimatedSection>
            <p
              className="text-sm font-semibold uppercase tracking-widest mb-4"
              style={{ color: "#F0C087", fontFamily: "'Space Grotesk', sans-serif" }}
            >
              Blog
            </p>
            <h1
              className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 leading-tight"
              style={{ color: "#FAFAF7", fontFamily: "'Space Grotesk', sans-serif", lineHeight: 1.1 }}
            >
              Guide e approfondimenti
              <br />
              <span style={{ color: "#F0C087" }}>per la tua attività.</span>
            </h1>
            <p
              className="text-lg max-w-2xl"
              style={{ color: "rgba(250,250,247,0.7)", fontFamily: "'Work Sans', sans-serif", lineHeight: 1.7 }}
            >
              Consigli pratici su prenotazioni, gestione clienti e automazione per ristoranti,
              lidi e stabilimenti balneari.
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* Articles Grid */}
      <section className="py-16 lg:py-24" style={{ background: "#FAFAF7" }}>
        <div className="container">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogArticles.map((article, i) => (
              <AnimatedSection key={article.slug} delay={i * 0.08}>
                <Link href={`/blog/${article.slug}`}>
                  <article
                    className="group cursor-pointer h-full flex flex-col"
                    style={{ borderRadius: "8px", overflow: "hidden", background: "#F5F0E8" }}
                  >
                    <div className="relative overflow-hidden" style={{ height: "200px" }}>
                      <img
                        src={article.image}
                        alt={article.title}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <div
                        className="absolute top-4 left-4 px-3 py-1 text-xs font-semibold uppercase tracking-wider"
                        style={{
                          background: "#C4603C",
                          color: "#FAFAF7",
                          borderRadius: "4px",
                          fontFamily: "'Space Grotesk', sans-serif",
                        }}
                      >
                        {article.category}
                      </div>
                    </div>
                    <div className="p-6 flex flex-col flex-1">
                      <div className="flex items-center gap-4 mb-3">
                        <span className="flex items-center gap-1.5 text-xs" style={{ color: "#7a8a6e", fontFamily: "'Work Sans', sans-serif" }}>
                          <Calendar className="w-3.5 h-3.5" />
                          {article.date}
                        </span>
                        <span className="flex items-center gap-1.5 text-xs" style={{ color: "#7a8a6e", fontFamily: "'Work Sans', sans-serif" }}>
                          <Clock className="w-3.5 h-3.5" />
                          {article.readTime}
                        </span>
                      </div>
                      <h2
                        className="text-lg font-bold mb-3 leading-snug group-hover:underline"
                        style={{ color: "#3D4F2F", fontFamily: "'Space Grotesk', sans-serif" }}
                      >
                        {article.title}
                      </h2>
                      <p
                        className="text-sm flex-1 mb-4"
                        style={{ color: "#5a6a4e", fontFamily: "'Work Sans', sans-serif", lineHeight: 1.65 }}
                      >
                        {article.excerpt}
                      </p>
                      <span
                        className="inline-flex items-center gap-1.5 text-sm font-semibold"
                        style={{ color: "#C4603C", fontFamily: "'Space Grotesk', sans-serif" }}
                      >
                        Leggi l'articolo <ArrowRight className="w-4 h-4" />
                      </span>
                    </div>
                  </article>
                </Link>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 lg:py-20" style={{ background: "#3D4F2F" }}>
        <div className="container text-center">
          <AnimatedSection>
            <h2
              className="text-3xl sm:text-4xl font-bold mb-6"
              style={{ color: "#FAFAF7", fontFamily: "'Space Grotesk', sans-serif" }}
            >
              Vuoi vedere il receptionist in azione?
            </h2>
            <p
              className="text-lg mb-8 max-w-xl mx-auto"
              style={{ color: "rgba(250,250,247,0.7)", fontFamily: "'Work Sans', sans-serif", lineHeight: 1.7 }}
            >
              Prova la demo gratuita su WhatsApp e scopri come può trasformare la gestione della tua attività.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="https://wa.me/393484700565?text=Buonasera%2C%20vorrei%20prenotare%20un%20tavolo" target="_blank" rel="noopener noreferrer">
                <Button
                  className="text-base font-semibold px-8 py-6"
                  style={{ background: "#25D366", color: "#FAFAF7", fontFamily: "'Space Grotesk', sans-serif", border: "none", fontSize: "16px" }}
                >
                  <MessageCircle className="w-5 h-5 mr-2" />
                  Prova la demo
                </Button>
              </a>
              <a href="/#contatti">
                <Button
                  variant="outline"
                  className="text-base font-semibold px-8 py-6"
                  style={{ borderColor: "rgba(250,250,247,0.3)", color: "#FAFAF7", fontFamily: "'Space Grotesk', sans-serif", fontSize: "16px" }}
                >
                  Richiedi preventivo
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
