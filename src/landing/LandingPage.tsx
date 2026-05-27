import React from "react";
import { motion, AnimatePresence } from "motion/react";
import { useRef, useState, useEffect } from "react";
import { Input } from "../components/ui/input";
import { Copy, Trash2, MoreVertical, Workflow, Star, ArrowRight, Box, Layers, Repeat, Compass, Menu, X, Sparkles, Check } from "lucide-react";
import AuditOverlay from "./AuditOverlay";

import LazyImage from "../components/ui/LazyImage";

import logoImage from "../assets/images/regenerated_image_1778404167160.png";
import img1 from "../assets/images/regenerated_image_1778005429535.webp";
import img1Var from "../assets/images/regenerated_image_1778344271431.webp";
import img2 from "../assets/images/regenerated_image_1778005431144.webp";
import img2Var from "../assets/images/regenerated_image_1778344277741.webp";
import img3 from "../assets/images/regenerated_image_1778345740529.webp";
import img3Var from "../assets/images/regenerated_image_1778345771861.webp";
import img4 from "../assets/images/regenerated_image_1778345746959.webp";
import img4Var from "../assets/images/regenerated_image_1778345777701.webp";
import img5 from "../assets/images/regenerated_image_1778086377935.webp";
import img5Var from "../assets/images/regenerated_image_1778086393050.webp";
import img6 from "../assets/images/regenerated_image_1778093762484.webp";
import img6Var from "../assets/images/regenerated_image_1778093764286.webp";
import img7 from "../assets/images/regenerated_image_1778005432817.webp";
import img7Var from "../assets/images/regenerated_image_1778005952962.webp";
import img8 from "../assets/images/regenerated_image_1778345722600.webp";
import img8Var from "../assets/images/regenerated_image_1778005429535.webp"; // Fallback to img1 since we have 15 img files total

import feature1Bg from "../assets/images/regenerated_image_1779903072880.png";
import feature2Bg from "../assets/images/regenerated_image_1778647018842.png";
import feature3Bg from "../assets/images/regenerated_image_1778647021194.png";
import feature4Bg from "../assets/images/regenerated_image_1779903081928.png";

interface LandingPageProps {
  onEnter: () => void;
  onLogin?: () => void;
  session?: any;
}

const serif = "'Playfair Display', Georgia, serif";

const GALLERY_CARDS = [
  {
    label: "Cyberpunk Concept",
    blocks: ["theme.sci-fi", "palette.neon"],
    bg: "linear-gradient(135deg, #003d36 0%, #001a16 50%, #00E5CC18 100%)",
    accent: "#00E5CC",
    shape: "radial-gradient(ellipse at 30% 60%, rgba(0,229,204,0.35) 0%, transparent 60%)",
    image: img1,
    variantImage: img1Var,
  },
  {
    label: "Ethereal Portrait",
    blocks: ["style.dreamy", "tone.soft"],
    bg: "linear-gradient(150deg, #1a1040 0%, #0d0820 60%, #9B8FFF15 100%)",
    accent: "#9B8FFF",
    shape: "radial-gradient(circle at 70% 30%, rgba(155,143,255,0.4) 0%, transparent 55%)",
    image: img2,
    variantImage: img2Var,
  },
  {
    label: "Geometric Abstraction",
    blocks: ["form.structured", "color.contrast"],
    bg: "linear-gradient(120deg, #1a2600 0%, #0c1400 55%, #95d73112 100%)",
    accent: "#95d731",
    shape: "radial-gradient(ellipse at 50% 70%, rgba(149,215,49,0.3) 0%, transparent 55%)",
    image: img3,
    variantImage: img3Var,
  },
  {
    label: "Cinematic Vista",
    blocks: ["composition.epic", "lighting.rim"],
    bg: "linear-gradient(160deg, #001a2e 0%, #000d18 50%, #00E5CC10 100%)",
    accent: "#00E5CC",
    shape: "radial-gradient(ellipse at 80% 20%, rgba(0,229,204,0.25) 0%, transparent 50%), radial-gradient(circle at 20% 80%, rgba(155,143,255,0.2) 0%, transparent 45%)",
    image: img4,
    variantImage: img4Var,
  },
  {
    label: "Minimal Tech",
    blocks: ["aesthetic.clean", "texture.metallic"],
    bg: "linear-gradient(140deg, #140d24 0%, #0a0614 60%, #9B8FFF18 100%)",
    accent: "#9B8FFF",
    shape: "radial-gradient(ellipse at 60% 50%, rgba(155,143,255,0.35) 0%, transparent 60%)",
    image: img5,
    variantImage: img5Var,
  },
  {
    label: "Surreal Landscape",
    blocks: ["world.alien", "palette.vivid"],
    bg: "linear-gradient(125deg, #152000 0%, #0a1200 55%, #95d73115 100%)",
    accent: "#95d731",
    shape: "radial-gradient(circle at 40% 40%, rgba(149,215,49,0.25) 0%, transparent 50%), radial-gradient(ellipse at 80% 80%, rgba(0,229,204,0.15) 0%, transparent 50%)",
    image: img6,
    variantImage: img6Var,
  },
  {
    label: "Organic Macro",
    blocks: ["detail.extreme", "focus.shallow"],
    bg: "linear-gradient(155deg, #001e1a 0%, #000f0d 55%, #00E5CC15 100%)",
    accent: "#00E5CC",
    shape: "radial-gradient(circle at 25% 35%, rgba(0,229,204,0.3) 0%, transparent 45%), radial-gradient(ellipse at 75% 70%, rgba(149,215,49,0.15) 0%, transparent 50%)",
    image: img7,
    variantImage: img7Var,
  },
  {
    label: "Neon Typography",
    blocks: ["design.type", "glow.intense"],
    bg: "linear-gradient(145deg, #180e30 0%, #0c0718 55%, #9B8FFF20 100%)",
    accent: "#9B8FFF",
    shape: "radial-gradient(ellipse at 50% 30%, rgba(155,143,255,0.4) 0%, transparent 55%), radial-gradient(circle at 30% 80%, rgba(0,229,204,0.12) 0%, transparent 45%)",
    image: img8,
    variantImage: img8Var,
  },
];

const FAQ_ITEMS = [
  {
    question: "What makes StarryGen different from traditional creative tools?",
    answer: "Traditional tools treat every generation as a blank slate. StarryGen turns your creative direction into a persistent system. Once you define a visual identity, it becomes an anchor that carries across every character, campaign, and scene you create, without needing to manually rebuild context or prompt from scratch every time."
  },
  {
    question: "How does continuity work across generations?",
    answer: "Continuity is achieved through a modular architecture where visual rules, character traits, and product details are stored as reusable state layers rather than fragile text prompts. Any generation linked to these states will automatically inherit their visual DNA."
  },
  {
    question: "Can teams collaborate inside shared systems?",
    answer: "Yes. Brand guidelines, visual systems, and approved character models can be shared across your workspace. This ensures that every member of the team creates connected, perfectly on-brand visual output using the same foundational creative memory."
  },
  {
    question: "How are variants and visual states managed?",
    answer: "Assets are managed within an evolving hierarchy (like Aria -> Battle Aria -> Final Form Aria). You can define base visual rules and branch them into infinite situational states. Each state is versioned and maintains inherited coherence from its parent."
  },
  {
    question: "Is our visual identity private?",
    answer: "Absolutely. Your creative systems, style rules, and generated visual identity are private to your workspace and never shared or used to train public foundation models without your explicit consent."
  }
];

const FAQItem: React.FC<{ item: typeof FAQ_ITEMS[0] }> = ({ item }) => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="border-b border-white/5 last:border-b-0 space-y-2">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-full py-6 sm:py-8 flex items-center justify-between group text-left outline-none"
      >
        <span className="text-base sm:text-xl font-light tracking-tight text-white/70 group-hover:text-white transition-colors">{item.question}</span>
        <div className="relative w-4 h-4 flex items-center justify-center">
          <div className="absolute w-4 h-[1px] bg-zinc-600 transition-colors group-hover:bg-white" />
          <motion.div 
            animate={{ rotate: isOpen ? 90 : 0, scaleY: isOpen ? 0 : 1 }}
            className="absolute w-[1px] h-4 bg-zinc-600 transition-colors group-hover:bg-white" 
          />
        </div>
      </button>
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden"
          >
            <div className="pb-8 text-zinc-400 font-light leading-relaxed max-w-2xl text-sm sm:text-base">
              {item.answer}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const SliderCard: React.FC<{ card: any }> = ({ card }) => {
  const [sliderPos, setSliderPos] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const sliderRef = useRef<HTMLDivElement>(null);

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!sliderRef.current || !isHovered) return;
    const rect = sliderRef.current.getBoundingClientRect();
    const y = e.clientY - rect.top;
    const percentage = Math.max(0, Math.min(100, (y / rect.height) * 100));
    setSliderPos(percentage);
  };

  return (
    <div
      ref={sliderRef}
      onPointerEnter={() => { setIsHovered(true); setSliderPos(50); }}
      onPointerLeave={() => { setIsHovered(false); setSliderPos(0); }}
      onPointerMove={handlePointerMove}
      className={`relative shrink-0 rounded-sm overflow-hidden group bg-black transform-gpu isolate ${card.variantImage ? "cursor-ns-resize" : ""}`}
      style={{ width: "clamp(200px,26vw,320px)", height: "clamp(260px,34vw,420px)", background: card.bg }}
    >
      <div className="absolute inset-0" style={{ background: card.shape }} />
      
      {card.image && (
        <LazyImage
          src={card.image}
          alt={card.label}
          containerClassName="absolute inset-0 w-full h-full pointer-events-none"
          className="transition-transform duration-700 ease-out scale-100 group-hover:scale-105"
        />
      )}
      
      {card.variantImage && (
        <>
          <div 
            className="absolute inset-0 transition-all duration-300 ease-out pointer-events-none"
            style={{ 
              clipPath: isHovered ? `polygon(0 0, 100% 0, 100% ${sliderPos}%, 0 ${sliderPos}%)` : `polygon(0 0, 100% 0, 100% 0%, 0 0%)`,
              transitionDuration: isHovered ? '0ms' : '500ms'
            }}
          >
            <LazyImage
              src={card.variantImage}
              alt={`${card.label} variant`}
              containerClassName="absolute inset-0 w-full h-full"
              className="transition-transform duration-700 ease-out scale-100 group-hover:scale-105"
            />
            <div className="absolute bottom-0 left-0 right-0 h-px bg-white/70 shadow-[0_0_8px_rgba(255,255,255,0.8)]" />
          </div>
          {/* Variant label top right */}
          <div 
            className="absolute top-3 right-3 z-30 transition-opacity duration-300"
            style={{ opacity: isHovered ? 1 : 0 }}
          >
             <span className="text-[8px] font-mono tracking-widest px-2 py-0.5 rounded-sm bg-black/60 border border-white/10 text-white shadow-md backdrop-blur-md">
               VAR_{sliderPos.toFixed(0)}
             </span>
          </div>
        </>
      )}

      <div className="absolute inset-0 pointer-events-none z-40 rounded-sm ring-1 ring-inset ring-white/5" />
      {/* Noise */}
      <div className="absolute inset-0 opacity-[0.03] z-10 pointer-events-none mix-blend-overlay" style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='1'/%3E%3C/svg%3E")`, backgroundSize: "200px 200px" }} />

      {/* Bottom section with overlay */}
      <div className="absolute inset-x-0 bottom-0 top-1/2 bg-gradient-to-t from-black via-black/80 to-transparent pointer-events-none z-20" />
      
      <div className="absolute bottom-0 left-0 right-0 p-4 flex flex-col gap-3 z-30 pointer-events-none transition-transform duration-500 ease-out group-hover:-translate-y-1">
        {/* Block pills */}
        <div className="flex flex-wrap gap-1.5">
          {card.blocks.map((block: string, bi: number) => (
            <span
              key={bi}
              className="text-[8px] tracking-[0.1em] font-mono px-1.5 py-0.5 rounded-sm border backdrop-blur-md bg-black/40 transition-colors"
              style={{ color: card.accent, borderColor: `${card.accent}50` }}
            >
              {block}
            </span>
          ))}
        </div>

        {/* Label */}
        <div>
          <div className="w-4 h-px mb-1.5 transition-all duration-500 ease-out group-hover:w-8" style={{ background: card.accent }} />
          <p className="text-xs font-medium text-white tracking-tight drop-shadow-md">{card.label}</p>
        </div>
      </div>
    </div>
  );
};

const Rotating3DBlock = ({ color }: { color: string }) => {
  return (
    <div className="w-5 h-5 [perspective:1000px] mb-8 sm:mb-12">
      <motion.div
        variants={{
          initial: { rotateX: 45, rotateY: 45 },
          hover: { 
            rotateX: [45, 405], 
            rotateY: [45, 405],
            transition: { 
              duration: 12, 
              repeat: Infinity, 
              ease: "linear" 
            }
          }
        }}
        className="relative w-full h-full [transform-style:preserve-3d]"
      >
        {/* Front */}
        <div className="absolute inset-0 border border-current opacity-80 bg-white/5" style={{ transform: 'translateZ(10px)', borderColor: color }} />
        {/* Back */}
        <div className="absolute inset-0 border border-current opacity-40 bg-white/5" style={{ transform: 'rotateY(180deg) translateZ(10px)', borderColor: color }} />
        {/* Right */}
        <div className="absolute inset-0 border border-current opacity-60 bg-white/5" style={{ transform: 'rotateY(90deg) translateZ(10px)', borderColor: color }} />
        {/* Left */}
        <div className="absolute inset-0 border border-current opacity-60 bg-white/5" style={{ transform: 'rotateY(-90deg) translateZ(10px)', borderColor: color }} />
        {/* Top */}
        <div className="absolute inset-0 border border-current opacity-50 bg-white/5" style={{ transform: 'rotateX(90deg) translateZ(10px)', borderColor: color }} />
        {/* Bottom */}
        <div className="absolute inset-0 border border-current opacity-50 bg-white/5" style={{ transform: 'rotateX(-90deg) translateZ(10px)', borderColor: color }} />
      </motion.div>
    </div>
  );
};

export default function LandingPage({ onEnter, onLogin, session }: LandingPageProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const footerClicksRef = useRef(0);
  const footerTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [email, setEmail] = useState("");
  const [waitlistReserved, setWaitlistReserved] = useState(() => localStorage.getItem("sg_waitlist_reserved") === "true");
  const [scrolled, setScrolled] = useState(false);
  const [devPanelOpen, setDevPanelOpen] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [auditOpen, setAuditOpen] = useState(false);
  const logoClicksRef = useRef(0);
  const logoTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 1024);
    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);

  const handleEnterApp = () => {
    onEnter();
  };
  const [galleryCards, setGalleryCards] = useState(() => GALLERY_CARDS.map(c => ({ ...c })));
  const [heroCopy, setHeroCopy] = useState({
    headline: "Reserve your spot in the",
    emphasis: "creative system.",
    subtitle: "Designed for teams shaping the next generation of visual storytelling and creative production."
  });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  function handleWaitlistSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (email) {
      setWaitlistReserved(true);
      localStorage.setItem("sg_waitlist_reserved", "true");
    }
  }

  function handleFooterLogoClick() {
    footerClicksRef.current += 1;
    if (footerTimerRef.current) clearTimeout(footerTimerRef.current);
    footerTimerRef.current = setTimeout(() => {
      footerClicksRef.current = 0;
    }, 1500);
    if (footerClicksRef.current >= 3) {
      footerClicksRef.current = 0;
      setDevPanelOpen(true);
    }
  }

  function updateCard(index: number, patch: Partial<typeof galleryCards[number]>) {
    setGalleryCards(prev => prev.map((card, i) => i === index ? { ...card, ...patch } : card));
  }

  function handlePhotoUpload(index: number, file: File | null) {
    if (!file) return;
    const url = URL.createObjectURL(file);
    updateCard(index, { image: url });
  }

  function handleLogoClickAction() {
    logoClicksRef.current += 1;
    if (logoTimerRef.current) clearTimeout(logoTimerRef.current);
    logoTimerRef.current = setTimeout(() => {
      logoClicksRef.current = 0;
    }, 1500);
    if (logoClicksRef.current >= 3) {
      logoClicksRef.current = 0;
      setAuditOpen(true);
    }
  }

  return (
    <div
      ref={containerRef}
      className="min-h-screen overflow-x-hidden text-white selection:bg-[#95d731] selection:text-black"
      style={{ fontFamily: "'Inter', sans-serif", backgroundColor: "#080808" }}
    >
      <AuditOverlay isOpen={auditOpen} onClose={() => setAuditOpen(false)} />
      {/* ── Navigation ──────────────────────────────────────── */}
      <nav
        className={`fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-5 sm:px-10 py-4 sm:py-7 border-b transition-all duration-500 ${
          scrolled || isMenuOpen
            ? "bg-[#080808]/95 backdrop-blur-md border-white/10"
            : "mix-blend-difference border-transparent"
        }`}
      >
        <div className="flex items-center gap-2.5 cursor-pointer group" onClick={handleLogoClickAction}>
          <div className="w-5 h-5 flex items-center justify-center overflow-visible">
            <LazyImage 
              src={logoImage} 
              alt="StarryGen" 
              loading="eager"
              containerClassName="w-full h-full overflow-visible"
              className="!object-contain overflow-visible" 
            />
          </div>
          <span className="text-[18px] font-bold tracking-tight text-white group-hover:text-[#95d731] transition-colors">StarryGen</span>
        </div>

        <div className="flex items-center gap-6 sm:gap-8">
          <button
            onClick={() => document.getElementById("faq")?.scrollIntoView({ behavior: "smooth" })}
            className="hidden lg:block text-[11px] font-medium tracking-[0.2em] uppercase text-zinc-400 hover:text-white transition-opacity"
          >
            FAQ
          </button>
          
          <button
            onClick={() => document.getElementById("access")?.scrollIntoView({ behavior: "smooth" })}
            className="hidden sm:block bg-white text-black px-6 py-2 rounded-full text-[11px] font-bold tracking-[0.1em] uppercase hover:bg-zinc-200 transition-colors"
          >
            Get Early Access
          </button>
          
          <button 
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden w-8 h-8 flex items-center justify-center text-white"
          >
            {isMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Mobile menu overlay */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="absolute top-full left-0 right-0 bg-[#080808] border-b border-white/10 overflow-hidden md:hidden px-5 py-8"
            >
              <div className="flex flex-col gap-6">
                <button 
                  onClick={() => {
                    setIsMenuOpen(false);
                    document.getElementById('faq')?.scrollIntoView({ behavior: "smooth" });
                  }}
                  className="text-left text-lg font-light tracking-widest uppercase text-white"
                >
                  FAQ
                </button>
                <button 
                  onClick={() => {
                    setIsMenuOpen(false);
                    document.getElementById('access')?.scrollIntoView({ behavior: "smooth" });
                  }}
                  className="text-left text-lg font-light tracking-widest uppercase text-white"
                >
                  Get Early Access
                </button>
                <button 
                  onClick={() => {
                    setIsMenuOpen(false);
                    window.location.href = "mailto:hello@starrygen.ai";
                  }}
                  className="text-left text-lg font-light tracking-widest uppercase text-zinc-400"
                >
                  Contact
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* ── Hero ────────────────────────────────────────────── */}
      <section className="relative overflow-hidden flex items-center px-5 sm:px-10 pt-28 pb-28 sm:pt-40 sm:pb-40 min-h-screen sm:min-h-[95vh] border-b border-white/10">
        {/* Abstract aurora background elements */}
        <div aria-hidden className="absolute inset-0 z-0 pointer-events-none bg-[#0a0a0c] overflow-hidden">
          <div className="absolute inset-0 mix-blend-screen opacity-50" style={{ filter: "blur(110px)", WebkitFilter: "blur(110px)", transform: "translateZ(0)" }}>
            <div className="aurora-1 absolute w-[60%] h-[50%] rounded-[100%] top-[-10%] right-[-10%] opacity-60" style={{ background: "radial-gradient(ellipse at center, rgba(0,229,204,0.6) 0%, transparent 60%)" }} />
            <div className="aurora-2 absolute w-[70%] h-[60%] rounded-[100%] bottom-[-10%] left-[-15%] opacity-50" style={{ background: "radial-gradient(ellipse at center, rgba(155,143,255,0.7) 0%, transparent 60%)" }} />
            <div className="aurora-3 absolute w-[50%] h-[60%] rounded-[100%] top-[10%] left-[10%] opacity-40" style={{ background: "radial-gradient(ellipse at center, rgba(149,215,49,0.5) 0%, transparent 60%)" }} />
            <div className="aurora-4 absolute w-[60%] h-[50%] rounded-[100%] bottom-[10%] right-[10%] opacity-40" style={{ background: "radial-gradient(ellipse at center, rgba(255,45,120,0.5) 0%, transparent 60%)" }} />
          </div>
          {/* Subtle grid pattern overlay */}
          <div className="absolute inset-0 opacity-[0.10] mix-blend-overlay" style={{ backgroundImage: "linear-gradient(to right, rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.1) 1px, transparent 1px)", backgroundSize: "32px 32px" }} />
          <div className="absolute inset-0" style={{ background: "linear-gradient(180deg, rgba(8,8,8,0) 0%, rgba(8,8,8,0.3) 50%, rgba(8,8,8,1) 100%)" }} />
        </div>

        {/* Content wrapper for alignment */}
        <div className="max-w-7xl mx-auto w-full flex flex-col relative z-10 gap-10 sm:gap-12">
          {/* Headline */}
          <motion.div
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
            className="relative"
          >
            <h1 className="leading-[1.05] tracking-tight" style={{ fontSize: "clamp(2.8rem, 6.5vw, 6.5rem)" }}>
              <span className="block font-medium text-white/90">Your creative identity,</span>
              <span className="block font-medium text-white/40 mt-1 sm:mt-2">
                built once.
              </span>
              <span className="block font-medium mt-1 sm:mt-2">
                <span className="text-white/90">Expressed{" "}</span>
                <span className="sg-gradient-text px-2 py-2 -mx-2" style={{ fontFamily: serif, fontStyle: "italic", fontWeight: 500 }}>
                  everywhere.
                </span>
              </span>
            </h1>
          </motion.div>

          {/* Subtitle + CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.35 }}
            className="flex flex-col gap-10 sm:gap-12 max-w-2xl"
          >
            <p className="text-base sm:text-lg leading-relaxed text-zinc-400 font-light">
              StarryGen turns your style into a reusable system, so every asset you generate feels <span style={{ fontFamily: serif, fontStyle: "italic" }}>unmistakably you</span>, without starting over every time.
            </p>
            <div className="flex items-center gap-4">
              <button
                onClick={handleEnterApp}
                className="inline-flex items-center gap-2.5 bg-white text-black hover:bg-zinc-100 px-6 py-3 text-[11px] font-medium tracking-[0.18em] uppercase transition-colors duration-200"
                data-testid="button-hero-try"
              >
                Start Creating
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          animate={{ opacity: [0.35, 0.9, 0.35] }}
          transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
          className="hidden sm:block absolute bottom-10 right-10 text-[10px] tracking-[0.2em] uppercase text-zinc-500 z-10"
        >
          Scroll ↓
        </motion.div>
      </section>

      {/* ── Section: The Problem ─────────────────────────────────────── */}
      <section className="py-16 sm:py-28 px-5 sm:px-10 border-b border-white/5 relative bg-[#050505]">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-12 sm:gap-16 items-start">
          
          <div className="lg:w-1/2 sticky top-40 text-left">
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10%" }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-[10px] tracking-[0.25em] uppercase text-zinc-500 mb-8 font-medium">The Problem</h2>
              <h3 className="text-3xl sm:text-5xl lg:text-6xl font-light leading-[1.1] tracking-tight text-white mb-6">
                The continuity gap
              </h3>
              <p className="text-zinc-400 text-lg sm:text-xl font-light leading-relaxed max-w-md">
                Modern creative workflows aren't designed to preserve evolving visual identity. Characters drift. Campaigns lose coherence. Product visuals fracture across iterations. The more you create, the harder consistency becomes.
              </p>

            </motion.div>
          </div>

          <div className="lg:w-1/2 flex flex-col pt-10 lg:pt-0 border-t lg:border-t-0 border-white/5">
            {[
              {
                id: "01",
                title: "Lost Context",
                desc: "Creative direction lives in scattered prompts, references, and team memory instead of a connected system."
              },
              {
                id: "02",
                title: "Visual Drift",
                desc: "Assets gradually diverge over time, making projects feel disconnected from themselves."
              },
              {
                id: "03",
                title: "Fragile Workflows",
                desc: "Even strong generations are difficult to evolve, reuse, or scale across teams and campaigns."
              }
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-10%" }}
                transition={{ duration: 0.8, delay: i * 0.15 }}
                className="py-12 border-b border-white/5 last:border-b-0 group"
              >
                <div className="flex gap-4 sm:gap-10 items-start">
                  <span className="text-[10px] tracking-widest font-mono text-zinc-600 mt-1 transition-colors duration-500 group-hover:text-[#00E5CC]">{item.id}</span>
                  <div>
                    <h4 className="text-xl sm:text-2xl font-light tracking-tight text-white/90 mb-2 transition-colors duration-500 group-hover:text-white">{item.title}</h4>
                    <p className="text-zinc-500 font-light text-sm sm:text-base leading-relaxed group-hover:text-zinc-400 transition-colors duration-500">{item.desc}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

        </div>
      </section>

      {/* ── Section: A creative system ────────────────────────────────────── */}
      <section id="assets" className="py-16 sm:py-28 px-5 sm:px-10 border-b border-white/5 relative overflow-hidden bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-zinc-900/40 via-black to-black">
        <div className="absolute inset-0 pointer-events-none opacity-[0.02]" style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='1'/%3E%3C/svg%3E")`, backgroundSize: "200px 200px" }} />
        
        <div className="max-w-7xl mx-auto flex flex-col gap-16 lg:gap-20 relative z-10">
          <motion.div 
            initial={{ opacity: 0 }} 
            whileInView={{ opacity: 1 }} 
            viewport={{ once: true }} 
            transition={{ duration: 1.5 }}
            className="flex flex-col md:flex-row justify-between items-start md:items-end gap-12 pl-2 sm:pl-4"
          >
             <div>
               <div className="flex items-center gap-4 mb-8">
                 <h2 className="text-[10px] tracking-[0.3em] uppercase text-zinc-500 font-medium">The Solution</h2>
               </div>
               <h3 className="text-4xl sm:text-6xl lg:text-7xl font-light leading-[1.05] tracking-tight text-white max-w-2xl">
                 Creative identity, <span className="sg-gradient-text" style={{ fontFamily: serif, fontStyle: "italic", fontWeight: 400 }}>structured.</span>
               </h3>
             </div>
             <div className="md:max-w-sm flex flex-col pt-6 md:pt-0 md:px-8 mt-6 md:mt-0">
               <p className="text-sm sm:text-base font-light text-zinc-400 leading-relaxed">
                 StarryGen turns visual identity into a persistent system, connecting characters, campaigns, product visuals, environments, and creative direction across every iteration.
               </p>
             </div>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 lg:gap-6 mt-8">
            
            {/* Bento Box 1 - Span 8 */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="md:col-span-8 relative min-h-[360px] sm:min-h-[400px] lg:min-h-[440px] p-6 sm:p-8 lg:p-10 flex flex-col justify-between group overflow-hidden bg-black border border-white/10 rounded-xl sm:rounded-2xl transition-all duration-500 shadow-xl"
            >
              {/* Full Bleed Image Background */}
              <div className="absolute inset-0 z-0 overflow-hidden">
                <LazyImage 
                  src={feature1Bg} 
                  alt="Reusable visual context" 
                  containerClassName="w-full h-full" 
                  className="w-full h-full object-cover scale-100 group-hover:scale-105 transition-all duration-1000 ease-out opacity-85 group-hover:opacity-100" 
                />
                {/* Natural bottom shadow for readability */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent z-10 pointer-events-none" />
              </div>

              {/* Content (Bottom) */}
              <div className="relative z-20 max-w-lg mt-auto">
                <h4 className="text-2xl sm:text-3xl font-light tracking-tight text-white mb-3 leading-tight drop-shadow-md">Reusable visual context.</h4>
                <p className="text-zinc-200 font-light text-sm sm:text-base leading-relaxed group-hover:text-white transition-colors duration-500 drop-shadow-sm">
                  Memory carries across every scene, campaign, variation, and generation. Never prompt a character or brand style from scratch again.
                </p>
              </div>
            </motion.div>

            {/* Bento Box 2 - Span 4 */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.15 }}
              className="md:col-span-4 relative min-h-[360px] sm:min-h-[400px] lg:min-h-[440px] p-6 sm:p-8 lg:p-10 flex flex-col justify-between group overflow-hidden bg-black border border-white/10 rounded-xl sm:rounded-2xl transition-all duration-500 shadow-xl"
            >
              {/* Full Bleed Image Background */}
              <div className="absolute inset-0 z-0 overflow-hidden">
                <LazyImage 
                  src={feature2Bg} 
                  alt="Strict visual continuity" 
                  containerClassName="w-full h-full" 
                  className="w-full h-full object-cover scale-100 group-hover:scale-105 transition-all duration-1000 ease-out opacity-85 group-hover:opacity-100" 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/45 to-transparent z-10 pointer-events-none" />
              </div>

              {/* Content (Bottom) */}
              <div className="relative z-20 mt-auto">
                <h4 className="text-2xl sm:text-3xl font-light tracking-tight text-white mb-2 leading-tight drop-shadow-md">Strict visual continuity.</h4>
                <p className="text-zinc-200 font-light text-sm sm:text-base leading-relaxed group-hover:text-white transition-colors duration-500 drop-shadow-sm">
                  Keep environments, characters, and campaigns perfectly aligned across iterations.
                </p>
              </div>
            </motion.div>

            {/* Bento Box 3 - Span 4 */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="md:col-span-4 relative min-h-[360px] sm:min-h-[400px] lg:min-h-[440px] p-6 sm:p-8 lg:p-10 flex flex-col justify-between group overflow-hidden bg-black border border-white/10 rounded-xl sm:rounded-2xl transition-all duration-500 shadow-xl"
            >
              {/* Full Bleed Image Background */}
              <div className="absolute inset-0 z-0 overflow-hidden">
                <LazyImage 
                  src={feature3Bg} 
                  alt="Structured organization" 
                  containerClassName="w-full h-full" 
                  className="w-full h-full object-cover scale-100 group-hover:scale-105 transition-all duration-1000 ease-out opacity-85 group-hover:opacity-100" 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/45 to-transparent z-10 pointer-events-none" />
              </div>

              {/* Content (Bottom) */}
              <div className="relative z-20 mt-auto">
                <h4 className="text-2xl sm:text-3xl font-light tracking-tight text-white mb-2 leading-tight drop-shadow-md">Structured organization.</h4>
                <p className="text-zinc-200 font-light text-sm sm:text-base leading-relaxed group-hover:text-white transition-colors duration-500 drop-shadow-sm">
                  Keep projects, assets, and variants connected inside one evolving workspace.
                </p>
              </div>
            </motion.div>

            {/* Bento Box 4 - Span 8 */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.45 }}
              className="md:col-span-8 relative min-h-[360px] sm:min-h-[400px] lg:min-h-[440px] p-6 sm:p-8 lg:p-10 flex flex-col justify-between group overflow-hidden bg-black border border-white/10 rounded-xl sm:rounded-2xl transition-all duration-500 shadow-xl"
            >
              {/* Full Bleed Image Background */}
              <div className="absolute inset-0 z-0 overflow-hidden">
                <LazyImage 
                  src={feature4Bg} 
                  alt="Infinite permutations" 
                  containerClassName="w-full h-full" 
                  className="w-full h-full object-cover scale-100 group-hover:scale-105 transition-all duration-1000 ease-out opacity-85 group-hover:opacity-100" 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent z-10 pointer-events-none" />
              </div>

              {/* Content (Bottom) */}
              <div className="relative z-20 max-w-lg mt-auto">
                <h4 className="text-2xl sm:text-3xl font-light tracking-tight text-white mb-3 leading-tight drop-shadow-md">Infinite permutations.</h4>
                <p className="text-zinc-200 font-light text-sm sm:text-base leading-relaxed group-hover:text-zinc-200 transition-colors duration-500 drop-shadow-sm">
                  Create endlessly without losing the visual language that defines your work. From one base identity, generate thousands of on-brand variations.
                </p>
              </div>
            </motion.div>

          </div>
        </div>
      </section>




      {/* ── Section: Workflow ────────────────────────────────────────── */}
      <section id="workflow" className="py-16 sm:py-28 px-5 sm:px-10 border-b border-white/5 bg-[#080808] relative">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(149,215,49,0.02),transparent_70%)] pointer-events-none" />
        <div className="max-w-7xl mx-auto flex flex-col gap-16 lg:gap-20 relative">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-3xl mx-auto"
          >
            <h2 className="text-[10px] tracking-[0.25em] uppercase text-zinc-500 mb-6 font-medium">The Workflow</h2>
            <h3 className="text-3xl sm:text-4xl lg:text-5xl font-light leading-[1.1] tracking-tight">
              A workflow designed <br className="hidden sm:block"/>
              <span className="text-white/40 italic" style={{ fontFamily: serif }}>for continuity.</span>
            </h3>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-px bg-white/5 border border-white/5">
            {[
              { step: "01", label: "Define", text: "Capture the visual language of your world, brand, or campaign.", accent: "#00E5CC" },
              { step: "02", label: "Compose", text: "Build scenes and assets from persistent creative context.", accent: "#9B8FFF" },
              { step: "03", label: "Evolve", text: "Refine characters, products, environments, and campaigns without losing coherence.", accent: "#95d731" },
              { step: "04", label: "Expand", text: "Scale outputs while preserving identity across everything you create.", accent: "#FF6B9D" },
            ].map((step, i) => (
                <motion.div
                  key={i}
                  initial="initial"
                  whileInView={{ opacity: 1 }}
                  whileHover="hover"
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: i * 0.1 }}
                  className="bg-[#050505] p-10 lg:p-12 group transition-colors duration-700 hover:bg-[#080808]"
                >
                <Rotating3DBlock color={step.accent} />
                <div>
                  <h4 className="text-xl lg:text-2xl font-light text-white/90 mb-4 group-hover:text-white transition-colors duration-500" style={{ textShadow: `0 0 20px ${step.accent}00`}}>
                    {step.label}
                  </h4>
                  <p className="text-zinc-500 font-light text-sm leading-relaxed group-hover:text-zinc-400 transition-colors duration-500">
                    {step.text}
                  </p>
                </div>
                <div 
                  className="mt-12 h-px w-0 group-hover:w-full transition-all duration-700 ease-out" 
                  style={{ background: `linear-gradient(90deg, ${step.accent}, transparent)` }} 
                />
              </motion.div>
            ))}
          </div>
        </div>
      </section>



      {/* ── Who It's For ────────────────────────────────────── */}
      <section className="py-16 sm:py-28 border-b border-white/10 overflow-hidden w-full">
        <div className="max-w-7xl mx-auto px-5 sm:px-10 mb-12 sm:mb-16">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="flex flex-col gap-3"
          >
            <div className="w-8 h-px" style={{ background: "#FF6B9D" }} />
            <h2 className="text-[10px] tracking-[0.25em] uppercase text-zinc-500">
              For teams building visual worlds
            </h2>
            <h3 className="text-xl sm:text-2xl font-light tracking-tight text-white/80 max-w-2xl mt-2">
              Built for storytellers, creative teams, brand systems, and worldbuilders.
            </h3>
          </motion.div>
        </div>
        
        {/* Full-width seamless marquees */}
        <div className="w-full overflow-hidden select-none pointer-events-none">
          <div className="flex overflow-hidden mb-2" style={{ paddingBlock: "0.25em" }}>
            <div className="marquee-left flex gap-0 shrink-0" style={{ width: "max-content" }}>
              {[
                "Creative studios", "Brand systems teams", "Product marketing teams", "Narrative designers", "Indie developers", "Filmmakers", "Creative technologists", "Agencies",
                "Creative studios", "Brand systems teams", "Product marketing teams", "Narrative designers", "Indie developers", "Filmmakers", "Creative technologists", "Agencies"
              ].map((role, i) => (
                <span key={i} className="sg-outline-text-marquee font-medium tracking-tighter whitespace-nowrap pr-10 sm:pr-16" style={{ fontSize: "clamp(2.4rem, 7vw, 7.5rem)", lineHeight: 1.15 }}>{role}</span>
              ))}
            </div>
          </div>
          <div className="flex overflow-hidden" style={{ paddingBlock: "0.25em" }}>
            <div className="marquee-right flex gap-0 shrink-0" style={{ width: "max-content" }}>
              {[
                "Agencies", "Creative technologists", "Filmmakers", "Indie developers", "Narrative designers", "Product marketing teams", "Brand systems teams", "Creative studios",
                "Agencies", "Creative technologists", "Filmmakers", "Indie developers", "Narrative designers", "Product marketing teams", "Brand systems teams", "Creative studios"
              ].map((role, i) => (
                <span key={i} className="font-light tracking-tighter whitespace-nowrap pr-10 sm:pr-16 text-white/35" style={{ fontSize: "clamp(2.4rem, 7vw, 7.5rem)", lineHeight: 1 }}>{role}</span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Section: Early Access / Waitlist ───────────────────────────────────── */}
      <section id="access" className="relative py-16 sm:py-24 px-5 sm:px-10 flex flex-col items-center justify-center text-center overflow-hidden border-t border-b border-white/10 bg-[#0a0a0c]">
        {/* Deep background layer */}
        <div aria-hidden className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
          <div className="absolute inset-0 mix-blend-screen opacity-50" style={{ filter: "blur(110px)", WebkitFilter: "blur(110px)", transform: "translateZ(0)" }}>
            <div className="aurora-1 absolute w-[60%] h-[50%] rounded-[100%] top-[-10%] right-[-10%] opacity-60" style={{ background: "radial-gradient(ellipse at center, rgba(0,229,204,0.6) 0%, transparent 60%)" }} />
            <div className="aurora-2 absolute w-[70%] h-[60%] rounded-[100%] bottom-[-10%] left-[-15%] opacity-50" style={{ background: "radial-gradient(ellipse at center, rgba(155,143,255,0.7) 0%, transparent 60%)" }} />
            <div className="aurora-3 absolute w-[50%] h-[60%] rounded-[100%] top-[10%] left-[10%] opacity-40" style={{ background: "radial-gradient(ellipse at center, rgba(149,215,49,0.5) 0%, transparent 60%)" }} />
            <div className="aurora-4 absolute w-[60%] h-[50%] rounded-[100%] bottom-[10%] right-[10%] opacity-40" style={{ background: "radial-gradient(ellipse at center, rgba(255,45,120,0.5) 0%, transparent 60%)" }} />
          </div>
          <div className="absolute inset-0" style={{ background: "linear-gradient(180deg, rgba(10,10,12,0) 0%, rgba(5,5,5,0.8) 50%, rgba(5,5,5,1) 100%)" }} />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="relative z-10 w-full max-w-3xl mx-auto px-6 sm:px-12"
        >
          <div className="relative z-10">
            <span className="inline-block text-[10px] tracking-[0.3em] uppercase text-zinc-500 mb-8 font-medium">
              Early access
            </span>
            
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-light tracking-tighter mb-6 leading-tight text-white">
              {heroCopy.headline}{" "}
              <span className="sg-gradient-text" style={{ fontFamily: serif, fontStyle: "italic", fontWeight: 400 }}>
                {heroCopy.emphasis}
              </span>
            </h2>
            
            <p className="text-zinc-500 font-light text-base sm:text-lg leading-relaxed mb-12 max-w-lg mx-auto">
              {heroCopy.subtitle}
            </p>

            {waitlistReserved ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="py-6 px-8"
              >
                <Sparkles className="w-5 h-5 text-white/40 mx-auto mb-4" />
                <p className="text-[11px] tracking-[0.2em] uppercase text-white font-medium">Waitlist Spot Reserved</p>
                <p className="text-xs text-zinc-500 mt-2">Checking for invitations in your inbox shortly.</p>
              </motion.div>
            ) : (
              <form onSubmit={handleWaitlistSubmit} className="w-full max-w-md mx-auto space-y-5">
                <div className="relative group">
                  <Input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    placeholder="Enter your mail"
                    className="w-full bg-white/5 border border-white/10 rounded-xl text-base sm:text-lg focus-visible:ring-1 focus-visible:ring-white/20 placeholder:text-zinc-600 px-6 h-14 font-light tracking-wide transition-all duration-300 group-hover:bg-white/[0.08]"
                    data-testid="input-email-waitlist"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full rounded-xl bg-white text-black hover:bg-zinc-200 hover:scale-[1.02] active:scale-[0.98] px-10 py-4 text-[11px] font-bold tracking-[0.2em] uppercase transition-all duration-300 cursor-pointer shadow-xl shadow-black/20"
                  data-testid="button-submit-waitlist"
                >
                  Join wishlist
                </button>
                {/* Creators count section removed */}
              </form>
            )}
          </div>
        </motion.div>
    </section>


      {/* ── Section: FAQ ─────────────────────────────────────────── */}
      <section id="faq" className="py-20 sm:py-32 px-5 sm:px-10 border-b border-white/5 bg-[#050505]">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-12 lg:gap-32">
          <div className="lg:w-1/3">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-[10px] tracking-[0.25em] uppercase text-zinc-500 mb-8 font-medium">FAQ</h2>
              <h3 className="text-3xl sm:text-4xl font-light tracking-tight text-white mb-6">
                Common <br /> <span className="text-white/40">questions.</span>
              </h3>
              <p className="text-zinc-500 text-sm sm:text-base font-light max-w-xs mb-8">
                Everything you need to know about building your first creative system.
              </p>
              <a 
                href="mailto:support@starrygen.ai" 
                className="inline-flex items-center gap-2 text-[10px] tracking-[0.2em] uppercase text-[#95d731] hover:opacity-70 transition-opacity"
              >
                Still have questions? <ArrowRight className="w-3 h-3" />
              </a>
            </motion.div>
          </div>
          
          <div className="lg:w-2/3">
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1 }}
              className="border-t border-white/5"
            >
              {FAQ_ITEMS.map((item, i) => (
                <FAQItem key={i} item={item} />
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── Footer ──────────────────────────────────────────── */}
      <footer className="px-5 sm:px-10 pt-16 pb-8 sm:pt-24 sm:pb-10 border-t border-white/5 bg-[#050505]">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start gap-12 md:gap-8">
          <div className="max-w-sm">
            <button
              onClick={handleFooterLogoClick}
              className="flex items-center gap-3 hover:opacity-70 transition-all duration-300 group mb-6"
            >
              <div className="w-6 h-6 flex items-center justify-center group-hover:scale-110 transition-transform overflow-visible">
                <img src={logoImage} alt="StarryGen" className="w-full h-full object-contain overflow-visible" loading="lazy" decoding="async" />
              </div>
              <span className="text-lg font-medium tracking-wide text-white">StarryGen</span>
            </button>
            <p className="text-sm font-light text-zinc-500 leading-relaxed mb-8">
              Persistent visual identity for modern creative workflows. Build once, expand infinitely.
            </p>
            <div className="flex items-center gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-white/10 hover:border-white/20 transition-all duration-300 text-zinc-400 hover:text-white" title="X (Twitter)">
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true"><path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z"></path></svg>
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-white/10 hover:border-white/20 transition-all duration-300 text-zinc-400 hover:text-white" title="LinkedIn">
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"></path></svg>
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-white/10 hover:border-white/20 transition-all duration-300 text-zinc-400 hover:text-white" title="YouTube">
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-white/10 hover:border-white/20 transition-all duration-300 text-zinc-400 hover:text-white" title="Reddit">
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true"><path d="M24 11.5c0-1.654-1.346-3-3-3-.396 0-.77.076-1.112.214C18.156 7.426 15.65 6.5 12.87 6.37l1.096-4.148 3.551.84c.045.897.785 1.611 1.683 1.611 1.033 0 1.833-.8 1.833-1.833 0-1.033-.8-1.833-1.833-1.833-.836 0-1.534.551-1.759 1.304l-3.923-.9c-.198-.046-.403.04-.51.21-.106.17-.116.386-.025.568l1.3 4.9c-2.788.13-5.322 1.056-7.054 2.348C6.77 8.576 6.396 8.5 6 8.5c-1.654 0-3 1.346-3 3 0 .907.41 1.714 1.055 2.263-.035.241-.055.485-.055.737 0 3.584 4.037 6.5 9 6.5s9-2.916 9-6.5c0-.252-.02-.496-.055-.737.645-.549 1.055-1.356 1.055-2.263zM9 13.5c0-.828.672-1.5 1.5-1.5s1.5.672 1.5 1.5c0 .828-.672 1.5-1.5 1.5s-1.5-.672-1.5-1.5zm8.17 4.153c-1.127 1.127-3.23 1.258-4.67 1.258s-3.543-.131-4.67-1.258c-.146-.146-.146-.384 0-.53.146-.146.384-.146.53 0 .867.867 2.68 1.038 4.14 1.038s3.273-.171 4.14-1.038c.146-.146.384-.146.53 0 .146.146.146.384 0 .53zm-3.67-2.653c-.828 0-1.5-.672-1.5-1.5s.672-1.5 1.5-1.5 1.5.672 1.5 1.5-.672 1.5-1.5 1.5z"></path></svg>
              </a>
            </div>
          </div>
          
          <div className="flex flex-wrap gap-16 sm:gap-24 text-sm font-light">
            <div className="flex flex-col gap-4">
              <h4 className="text-white font-medium mb-1">Product</h4>
              <a href="#" className="text-zinc-500 hover:text-white transition-colors">Features</a>
              <a href="#" className="text-zinc-500 hover:text-white transition-colors">Workflow</a>
              <a href="#" className="text-zinc-500 hover:text-white transition-colors">Early Access</a>
            </div>
            <div className="flex flex-col gap-4">
              <h4 className="text-white font-medium mb-1">Company</h4>
              <a href="#" className="text-zinc-500 hover:text-white transition-colors">About</a>
              <a href="#" className="text-zinc-500 hover:text-white transition-colors">Blog</a>
              <a href="#" className="text-zinc-500 hover:text-white transition-colors">Contact</a>
            </div>
            <div className="flex flex-col gap-4">
              <h4 className="text-white font-medium mb-1">Legal</h4>
              <a href="/privacy" className="text-zinc-500 hover:text-white transition-colors">Privacy Policy</a>
              <a href="/terms" className="text-zinc-500 hover:text-white transition-colors">Terms of Service</a>
            </div>
          </div>
        </div>
        
        <div className="max-w-7xl mx-auto mt-16 pt-8 border-t border-white/5 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs font-light text-zinc-600">
          <p>© {new Date().getFullYear()} StarryGen. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-zinc-400 transition-colors">Security</a>
            <a href="#" className="hover:text-zinc-400 transition-colors">Sitemap</a>
          </div>
        </div>
      </footer>

      {/* ── Dev Panel (triple-click footer logo to open) ─────── */}
      {devPanelOpen && (
        <div className="fixed inset-0 z-[60] bg-black/80 backdrop-blur-md overflow-y-auto">
          <div className="min-h-full p-4 sm:p-8 flex items-start justify-center">
            <div className="w-full max-w-5xl rounded-2xl border border-white/10 bg-[#0b0b0b] p-5 sm:p-8 my-8">
              <div className="flex items-start justify-between gap-4 mb-8">
                <div>
                  <p className="text-[10px] tracking-[0.25em] uppercase text-zinc-500">Developer panel</p>
                  <h3 className="text-2xl sm:text-3xl font-medium mt-1">Edit content</h3>
                </div>
                <button
                  onClick={() => setDevPanelOpen(false)}
                  className="text-zinc-500 hover:text-white transition-colors text-[11px] tracking-[0.18em] uppercase mt-1"
                >
                  Close ✕
                </button>
              </div>

              <div className="grid gap-10 lg:grid-cols-2">
                {/* Copy editor */}
                <div className="space-y-5">
                  <h4 className="text-[10px] uppercase tracking-[0.25em] text-zinc-500 border-b border-white/10 pb-3">CTA section copy</h4>
                  <div className="space-y-2">
                    <label className="text-[10px] tracking-[0.15em] uppercase text-zinc-600">Headline</label>
                    <input
                      value={heroCopy.headline}
                      onChange={(e) => setHeroCopy(c => ({ ...c, headline: e.target.value }))}
                      className="w-full bg-white/5 border border-white/10 rounded-sm px-3 py-2 text-sm text-white placeholder:text-zinc-600 focus:outline-none focus:border-white/30"
                      placeholder="Headline"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] tracking-[0.15em] uppercase text-zinc-600">Gradient emphasis</label>
                    <input
                      value={heroCopy.emphasis}
                      onChange={(e) => setHeroCopy(c => ({ ...c, emphasis: e.target.value }))}
                      className="w-full bg-white/5 border border-white/10 rounded-sm px-3 py-2 text-sm text-white placeholder:text-zinc-600 focus:outline-none focus:border-white/30"
                      placeholder="Gradient emphasis word"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] tracking-[0.15em] uppercase text-zinc-600">Subtitle</label>
                    <textarea
                      value={heroCopy.subtitle}
                      onChange={(e) => setHeroCopy(c => ({ ...c, subtitle: e.target.value }))}
                      rows={3}
                      className="w-full bg-white/5 border border-white/10 rounded-sm px-3 py-2 text-sm text-white placeholder:text-zinc-600 focus:outline-none focus:border-white/30 resize-none"
                      placeholder="Subtitle"
                    />
                  </div>
                  <p className="text-[10px] text-zinc-600">Changes apply live on this session only.</p>
                </div>

                {/* Gallery editor */}
                <div className="space-y-5">
                  <h4 className="text-[10px] uppercase tracking-[0.25em] text-zinc-500 border-b border-white/10 pb-3">Gallery cards</h4>
                  <div className="space-y-4 max-h-[60vh] overflow-y-auto pr-1">
                    {galleryCards.map((card, index) => (
                      <div key={index} className="rounded-xl border border-white/10 p-4 space-y-3">
                        <div className="flex items-center gap-2 mb-1">
                          <div className="w-2 h-2 rounded-full shrink-0" style={{ background: card.accent }} />
                          <span className="text-[10px] tracking-[0.15em] uppercase text-zinc-500">Card {index + 1}</span>
                        </div>
                        <div className="space-y-1">
                          <label className="text-[10px] tracking-[0.12em] uppercase text-zinc-600">Label</label>
                          <input
                            value={card.label}
                            onChange={(e) => updateCard(index, { label: e.target.value })}
                            className="w-full bg-white/5 border border-white/10 rounded-sm px-3 py-1.5 text-sm text-white focus:outline-none focus:border-white/30"
                          />
                        </div>
                        <div className="space-y-1">
                          <label className="text-[10px] tracking-[0.12em] uppercase text-zinc-600">Blocks (comma separated)</label>
                          <input
                            value={card.blocks.join(", ")}
                            onChange={(e) => updateCard(index, { blocks: e.target.value.split(",").map(s => s.trim()).filter(Boolean) })}
                            className="w-full bg-white/5 border border-white/10 rounded-sm px-3 py-1.5 text-sm text-white focus:outline-none focus:border-white/30"
                          />
                        </div>
                        <div className="space-y-1">
                          <label className="text-[10px] tracking-[0.12em] uppercase text-zinc-600">Upload photo</label>
                          <input
                            type="file"
                            accept="image/*"
                            onChange={(e) => handlePhotoUpload(index, e.target.files?.[0] ?? null)}
                            className="block w-full text-[11px] text-zinc-400 file:mr-3 file:py-1 file:px-3 file:rounded-sm file:border file:border-white/20 file:text-[10px] file:uppercase file:tracking-widest file:bg-white/5 file:text-zinc-300 hover:file:bg-white/10 file:transition-colors cursor-pointer"
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
