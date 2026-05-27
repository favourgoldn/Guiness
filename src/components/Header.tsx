import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Search, Compass, Menu, X, ArrowUpRight, HelpCircle, User, ShieldAlert } from "lucide-react";

interface HeaderProps {
  currentTab: string;
  setCurrentTab: (tab: string) => void;
  openAIChat: () => void;
}

export default function Header({ currentTab, setCurrentTab, openAIChat }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isAgeVerified, setIsAgeVerified] = useState(() => {
    return localStorage.getItem("guinness-age-verified") === "true";
  });

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleAgeVerify = (verified: boolean) => {
    if (verified) {
      localStorage.setItem("guinness-age-verified", "true");
      setIsAgeVerified(true);
    }
  };

  const menuItems = [
    { id: "home", label: "Heritage Home" },
    { id: "brands", label: "Premium Portfolio" },
    { id: "about", label: "Our Story & Leaders" },
    { id: "sustainability", label: "Society 2030 (ESG)" },
    { id: "investors", label: "Investor Hub" },
    { id: "careers", label: "Talent & Careers" },
    { id: "partnership", label: "Partnerships & Contact" },
  ];

  return (
    <>
      {/* Age Gate Overlay according to international beverage guidelines */}
      <AnimatePresence>
        {!isAgeVerified && (
          <motion.div
            id="age-gate"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 p-4 backdrop-blur-xl"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.1 }}
              className="max-w-md w-full glass-panel p-8 text-center rounded-2xl border-gold-accent/30 shadow-2xl"
            >
              <div className="flex justify-center mb-6">
                <span className="text-gold-accent text-5xl">⚜️</span>
              </div>
              <h2 className="text-3xl font-display font-bold text-editorial tracking-tight mb-3 text-cream-white">
                GUINNESS NIGERIA
              </h2>
              <p className="text-sm text-soft-gray font-mono mb-6 uppercase tracking-wider">
                Brewing Excellence Since 1950
              </p>
              <div className="flex items-center justify-center gap-2 mb-6 text-xs text-amber-500 bg-amber-500/10 py-2.5 px-4 rounded-lg border border-amber-500/20">
                <ShieldAlert size={16} className="shrink-0" />
                <span>You must be of legal drinking age in Nigeria to proceed.</span>
              </div>
              <p className="text-sm text-cream-white mb-6">
                Are you over the legal drinking age of 18 in Nigeria?
              </p>
              <div className="flex gap-4">
                <button
                  id="btn-age-verify"
                  onClick={() => handleAgeVerify(true)}
                  className="flex-1 py-3 bg-gold-accent hover:bg-gold-hover text-black font-display font-bold transition-all rounded-lg duration-300"
                >
                  Yes, I am 18+
                </button>
                <button
                  id="btn-age-deny"
                  onClick={() => alert("Under-age access restricted. Please visit DrinkIQ.com for educational beverage awareness.")}
                  className="flex-1 py-3 bg-zinc-900 border border-zinc-800 text-soft-gray hover:text-white transition-all rounded-lg"
                >
                  No, Exit
                </button>
              </div>
              <div className="mt-8 text-neutral-600 text-xs text-center font-sans">
                By entering, you accept our consumer terms of service and cookie preferences policies.<br/>
                <a href="https://www.drinkiq.com" target="_blank" rel="noopener noreferrer" className="text-gold-accent/60 hover:text-gold-accent underline mt-2 block">
                  Learn more at drinkIQ.com
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          scrolled ? "bg-black/85 backdrop-blur-md py-3 border-b border-white/5" : "bg-transparent py-5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 md:px-8 flex items-center justify-between">
          
          {/* Logo with Celtic/Harp Icon representing Guinness heritage */}
          <div
            id="header-brand-logo"
            onClick={() => setCurrentTab("home")}
            className="flex items-center gap-3 cursor-pointer group"
          >
            <div className="relative w-9 h-9 rounded-full bg-gradient-to-br from-amber-400 to-amber-950 flex items-center justify-center shadow-lg border border-gold-accent/40 group-hover:border-gold-accent">
              <span className="text-gold-accent font-display text-lg select-none group-hover:scale-110 transition-transform">⚜️</span>
            </div>
            <div>
              <span className="font-display font-extrabold tracking-widest text-lg block text-cream-white">
                GUINNESS
              </span>
              <span className="text-[9px] font-mono tracking-[0.35em] text-gold-accent block -mt-1 uppercase">
                Nigeria PLC
              </span>
            </div>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-1">
            {menuItems.map((item) => (
              <button
                key={item.id}
                id={`nav-link-${item.id}`}
                onClick={() => setCurrentTab(item.id)}
                className={`relative px-4 py-2 text-xs uppercase tracking-widest font-sans font-medium transition-all duration-300 before:absolute before:bottom-0 before:left-4 before:right-4 before:h-0.5 before:bg-gold-accent before:scale-x-0 group-hover:before:scale-x-100 before:origin-center before:transition-transform before:duration-300 ${
                  currentTab === item.id
                    ? "text-gold-accent before:scale-x-100 font-semibold"
                    : "text-soft-gray hover:text-cream-white"
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Action Buttons */}
          <div className="hidden lg:flex items-center gap-4">
            <button
              id="header-ai-console-trigger"
              onClick={openAIChat}
              className="flex items-center gap-2 outline-none py-1.5 px-3.5 bg-neutral-900 border border-gold-accent/20 hover:border-gold-accent text-xs font-mono text-gold-accent rounded-full transition-all duration-300 group"
            >
              <div className="relative w-2 h-2 rounded-full bg-gold-accent">
                <span className="absolute -inset-0.5 rounded-full bg-gold-accent/60 animate-ping"></span>
              </div>
              <span className="text-editorial">AI Concierge & Search</span>
            </button>

            <button
              id="header-distributor-cta"
              onClick={() => setCurrentTab("partnership")}
              className="flex items-center gap-1.5 py-2 px-4 bg-gold-accent hover:bg-gold-hover text-black text-xs font-display font-semibold transition-all duration-300 rounded-lg group"
            >
              <span>Partner With Us</span>
              <ArrowUpRight size={14} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </button>
          </div>

          {/* Mobile Navigation controls */}
          <div className="flex items-center gap-3 lg:hidden">
            <button
              id="mobile-ai-trigger"
              onClick={openAIChat}
              className="p-2 text-gold-accent bg-zinc-950 border border-gold-accent/20 rounded-full"
              title="Speak to AI"
            >
              <Search size={18} />
            </button>
            <button
              id="mobile-menu-toggle"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-cream-white bg-zinc-950 hover:bg-zinc-900 rounded-lg border border-white/5 transition-all"
            >
              {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>

        </div>
      </header>

      {/* Mobile Drawer Menu Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            id="mobile-nav-drawer"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-x-0 top-16 z-30 lg:hidden glass-panel-heavy border-b border-gold-accent/20 max-h-[85vh] overflow-y-auto"
          >
            <div className="p-6 flex flex-col gap-5">
              <div className="flex flex-col gap-2">
                {menuItems.map((item) => (
                  <button
                    key={item.id}
                    id={`mobile-nav-${item.id}`}
                    onClick={() => {
                      setCurrentTab(item.id);
                      setMobileMenuOpen(false);
                    }}
                    className={`w-full text-left py-3 px-4 rounded-lg font-display text-sm tracking-widest uppercase transition-all flex items-center justify-between ${
                      currentTab === item.id
                        ? "bg-gold-accent/10 border-l-4 border-gold-accent text-gold-accent font-semibold"
                        : "text-soft-gray hover:text-cream-white hover:bg-white/5"
                    }`}
                  >
                    <span>{item.label}</span>
                    <ArrowUpRight size={14} className="opacity-40" />
                  </button>
                ))}
              </div>

              <div className="border-t border-white/10 pt-5 flex flex-col gap-3">
                <button
                  id="mobile-drawer-ai"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    openAIChat();
                  }}
                  className="w-full flex items-center justify-center gap-2 py-3 bg-neutral-900 text-gold-accent border border-gold-accent/30 font-mono text-xs rounded-lg"
                >
                  <Search size={14} />
                  <span>Interactive AI Search Room</span>
                </button>
                <button
                  id="mobile-drawer-partner"
                  onClick={() => {
                    setCurrentTab("partnership");
                    setMobileMenuOpen(false);
                  }}
                  className="w-full py-3 bg-gold-accent text-black font-display font-bold text-xs uppercase tracking-wider rounded-lg text-center shadow-lg"
                >
                  Distribute Products
                </button>
              </div>

              <div className="text-center text-[10px] text-zinc-650 pt-2 font-mono">
                🛑 UNDER-AGE DRINKING IS STRICTLY PROHIBITED.<br/>
                DRINK RESPONSIBLY.
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
