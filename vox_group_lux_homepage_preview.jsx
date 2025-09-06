import React from "react";
import { motion } from "framer-motion";

// Tailwind is available in the canvas
// Design tokens
const colors = {
  bg: "from-[#050509] to-[#0b0b15]",
  gold: "#d4af37",
  silver: "#C0C0C0",
  text: "#f5f5f7",
  subtext: "#c8c8d0",
};

const Section = ({ children, className = "" }) => (
  <section className={`max-w-6xl mx-auto px-6 ${className}`}>{children}</section>
);

const Card = ({ title, subtitle, href = "#", stealth = false }) => (
  <motion.a
    href={href}
    whileHover={{ y: -4 }}
    className="group block rounded-2xl border border-white/10 bg-[#0b0b15]/60 p-6 md:p-8 backdrop-blur-sm shadow-[0_0_0_1px_rgba(255,255,255,0.05)] transition-all duration-300"
    style={{
      backgroundImage:
        "radial-gradient(1200px 200px at 50% -10%, rgba(212,175,55,0.08), transparent)",
    }}
  >
    <div className="flex items-center gap-3">
      <div
        className="h-8 w-8 rounded-md border border-white/10 grid place-items-center text-sm font-bold tracking-wide"
        style={{ color: colors.text }}
      >
        V
      </div>
      <h3
        className="text-xl md:text-2xl font-bold tracking-wide"
        style={{ color: colors.text }}
      >
        {title}
      </h3>
    </div>
    <p className="mt-3 text-sm md:text-base font-medium" style={{ color: colors.subtext }}>
      {subtitle}
    </p>
    <div className="mt-6 text-xs uppercase tracking-widest text-white/60 flex items-center gap-2 font-semibold">
      <span className="h-[1px] w-8 bg-white/20" />
      A Vox Company
    </div>
    {stealth && (
      <div className="mt-4 inline-flex items-center gap-2 rounded-full px-3 py-1 text-[11px] uppercase tracking-wider font-bold"
        style={{
          color: colors.text,
          border: "1px solid rgba(212,175,55,0.35)",
          background:
            "linear-gradient(180deg, rgba(212,175,55,0.08), rgba(212,175,55,0.02))",
        }}
      >
        Confidential
      </div>
    )}
    <div className="mt-6 opacity-0 group-hover:opacity-100 transition-opacity text-[13px] font-semibold"
      style={{ color: colors.gold }}
    >
      Explore →
    </div>
  </motion.a>
);

export default function VoxGroupHomepage() {
  return (
    <div className={`min-h-screen bg-gradient-to-b ${colors.bg} text-white relative`}>      
      {/* subtle starfield / constellation texture */}
      <div className="pointer-events-none absolute inset-0 opacity-[0.08]"
        style={{
          backgroundImage:
            "radial-gradient(2px 2px at 10% 20%, #ffffff 40%, transparent 41%), radial-gradient(2px 2px at 30% 80%, #ffffff 40%, transparent 41%), radial-gradient(1.5px 1.5px at 70% 30%, #ffffff 40%, transparent 41%), radial-gradient(1.5px 1.5px at 85% 60%, #ffffff 40%, transparent 41%)",
          backgroundRepeat: "no-repeat",
        }}
      />

      {/* NAV */}
      <header className="sticky top-0 z-20 backdrop-blur-xl bg-black/20 border-b border-white/10">
        <Section className="py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div
              className="h-9 w-9 rounded-md grid place-items-center font-bold border border-white/15 tracking-wide"
              style={{ color: colors.text }}
            >
              V
            </div>
            <span className="font-bold text-xl tracking-wide" style={{ color: colors.text }}>
              Vox Group
            </span>
          </div>
          <nav className="hidden md:flex items-center gap-8 text-sm font-semibold tracking-wide" style={{ color: colors.subtext }}>
            <a href="#ventures" className="hover:text-white transition">Ventures</a>
            <a href="#about" className="hover:text-white transition">About</a>
            <a href="#contact" className="hover:text-white transition">Contact</a>
          </nav>
        </Section>
      </header>

      {/* HERO */}
      <Section className="pt-20 md:pt-28 pb-14">
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
          <h1 className="text-center font-bold text-5xl md:text-7xl tracking-wide" style={{ color: colors.text }}>
            Vox Group
          </h1>
          <p className="mt-4 text-center text-lg md:text-2xl font-medium" style={{ color: colors.subtext }}>
            A Private Holding of Global Ventures
          </p>
          <p className="mt-6 text-center max-w-2xl mx-auto text-base md:text-lg font-medium" style={{ color: colors.subtext }}>
            Focused on building ventures across technology, real estate, and culture.
          </p>
        </motion.div>
      </Section>

      {/* VENTURES */}
      <Section id="ventures" className="py-8 md:py-12">
        <h2 className="text-3xl md:text-4xl mb-6 md:mb-10 font-bold tracking-wide" style={{ color: colors.text }}>
          Our Ventures
        </h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
          <Card title="Nexa" subtitle="The Digital Clubhouse for Entrepreneurs" />
          <Card title="Vorteca" subtitle="The Origin Engine for Ventures" />
          <Card title="Zythera" subtitle="AI Automation Solutions" />
          <Card title="NextStack Consulting" subtitle="Advisory for the Modern Enterprise" />
          <Card title="Stealth Venture" subtitle="Confidential Project" stealth />
        </div>
      </Section>

      {/* ABOUT */}
      <Section id="about" className="py-16 md:py-24">
        <div className="rounded-3xl border border-white/10 p-8 md:p-12 bg-black/30 shadow-inner">
          <h3 className="text-2xl md:text-3xl font-bold tracking-wide" style={{ color: colors.text }}>
            Our Philosophy
          </h3>
          <div className="mt-5 space-y-4 text-base leading-relaxed font-medium" style={{ color: colors.subtext }}>
            <p>
              Vox Group exists to create ventures that define the future. We believe in letting the quality of our work
              speak louder than names or titles. Our focus is on building enduring companies with lasting impact.
            </p>
            <p className="italic font-semibold" style={{ color: colors.text }}>
              Vox is not a company. Vox is an ecosystem.
            </p>
          </div>
        </div>
      </Section>

      {/* GLOBAL REACH */}
      <Section className="pb-20 md:pb-28">
        <div className="relative overflow-hidden rounded-3xl border border-white/10 p-10 md:p-14">
          <div className="absolute inset-0 opacity-20" style={{
            backgroundImage:
              "radial-gradient(600px 200px at 20% 0%, rgba(212,175,55,0.18), transparent), radial-gradient(800px 300px at 80% 100%, rgba(255,255,255,0.12), transparent)",
          }} />
          <h3 className="text-2xl md:text-3xl font-bold tracking-wide relative" style={{ color: colors.text }}>
            Ventures with global reach, designed for enduring impact.
          </h3>
          <p className="mt-3 relative max-w-2xl font-medium" style={{ color: colors.subtext }}>
            We originate, scale, and steward brands with long-term compounding outcomes.
          </p>
        </div>
      </Section>

      {/* FOOTER */}
      <footer id="contact" className="border-t border-white/10">
        <Section className="py-10 grid md:grid-cols-3 gap-6 items-center text-center md:text-left">
          <div>
            <div className="text-xl font-bold tracking-wide" style={{ color: colors.text }}>Vox Group</div>
            <div className="text-sm mt-1 font-medium" style={{ color: colors.subtext }}>A Private Holding of Global Ventures</div>
          </div>
          <div className="text-sm flex items-center justify-center gap-6 font-semibold tracking-wide" style={{ color: colors.subtext }}>
            <a className="hover:text-white transition" href="#ventures">Ventures</a>
            <a className="hover:text-white transition" href="#about">Foundation</a>
            <a className="hover:text-white transition" href="#contact">Contact</a>
          </div>
          <div className="text-sm md:text-right font-medium" style={{ color: colors.subtext }}>
            © Vox Group — All Rights Reserved
          </div>
        </Section>
      </footer>
    </div>
  );
}
