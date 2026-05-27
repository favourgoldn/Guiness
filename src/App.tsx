import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  ArrowRight, ArrowUpRight, Award, Briefcase, Calendar, 
  Check, ChevronRight, Download, FileText, Globe, 
  HelpCircle, Info, Landmark, MapPin, MessageSquare, 
  Search, Send, Sparkles, Sprout, TrendingUp, Users, 
  Volume2, Leaf, Droplet, ShieldCheck, Factory, Lightbulb,
  DollarSign, Mail, Phone, Clock, AlertCircle
} from "lucide-react";
import Header from "./components/Header";
import { PRODUCTS_DATA, TIMELINE_DATA, LEADERSHIP_DATA, CAREERS_DATA, FINANCIAL_REPORTS, NEWS_DATA, FAQ_DATA } from "./data";

export default function App() {
  // Navigation states
  const [currentTab, setCurrentTab] = useState("home");
  
  // AI Search states
  const [aiChatOpen, setAiChatOpen] = useState(false);
  const [aiQuery, setAiQuery] = useState("");
  const [aiHistory, setAiHistory] = useState<Array<{ role: "user" | "ai"; content: string }>>([
    { role: "ai", content: "Welcome to the Guinness Nigeria Corporate Suite. I am your premium AI Concierge grounded in our Diageo-level heritage. Ask me anything about our Ikeja brewhouse, distribution metrics, Society 2030 sustainability, or board governance." }
  ]);
  const [aiLoading, setAiLoading] = useState(false);

  // Home interactive states
  const [activeBrandFilter, setActiveBrandFilter] = useState("All");
  const [tastingProduct, setTastingProduct] = useState(PRODUCTS_DATA[0]);
  const [customWaterMetric, setCustomWaterMetric] = useState(15); // million liters default
  const [selectedNewsCategory, setSelectedNewsCategory] = useState("all");

  // Stock tracker simulation for NGX:GUINNESS
  const [stockPrice, setStockPrice] = useState(65.50);
  const [stockChange, setStockChange] = useState(+1.45);
  const [stockDataPoints, setStockDataPoints] = useState([63.2, 64.0, 63.8, 64.9, 65.1, 65.5]);

  // Partnerships submission states
  const [partnerSubmitting, setPartnerSubmitting] = useState(false);
  const [partnerResult, setPartnerResult] = useState<{ success: boolean; referenceCode?: string; message?: string } | null>(null);
  const [partnerForm, setPartnerForm] = useState({
    fullName: "",
    email: "",
    phone: "",
    state: "Lagos",
    investmentCapacity: "Tier 3 (₦10m - ₦30m)",
    message: ""
  });

  // Recruitment submission states
  const [selectedJob, setSelectedJob] = useState<typeof CAREERS_DATA[0] | null>(null);
  const [careerSubmitting, setCareerSubmitting] = useState(false);
  const [careerResult, setCareerResult] = useState<{ success: boolean; applicantId?: string; message?: string } | null>(null);
  const [careerForm, setCareerForm] = useState({
    fullName: "",
    email: "",
    experience: "3-5 Years",
    linkedin: "",
    coverletter: ""
  });

  // Keep stock updated slightly over time for modern dynamic desktop vibe
  useEffect(() => {
    const timer = setInterval(() => {
      const delta = (Math.random() - 0.48) * 0.4;
      setStockPrice(prev => {
        const next = parseFloat((prev + delta).toFixed(2));
        setStockDataPoints(p => [...p.slice(1), next]);
        return next;
      });
      setStockChange(prev => parseFloat((prev + delta / 2).toFixed(2)));
    }, 8000);
    return () => clearInterval(timer);
  }, []);

  // Handle partnership proposal
  const handlePartnerSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setPartnerSubmitting(true);
    setPartnerResult(null);

    try {
      const res = await fetch("/api/partner-submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(partnerForm)
      });
      const data = await res.json();
      setPartnerResult(data);
    } catch (err) {
      setPartnerResult({
        success: false,
        message: "Network configuration error. Please confirm server is active."
      });
    } finally {
      setPartnerSubmitting(false);
    }
  };

  // Handle career application
  const handleCareerSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedJob) return;
    setCareerSubmitting(true);
    setCareerResult(null);

    try {
      const res = await fetch("/api/career-apply", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          jobId: selectedJob.id,
          ...careerForm
        })
      });
      const data = await res.json();
      setCareerResult(data);
    } catch (err) {
      setCareerResult({
        success: false,
        message: "Internal recruitment ingestion pipeline failed. Please retry."
      });
    } finally {
      setCareerSubmitting(false);
    }
  };

  // Submit search query to backend AI Search/Grounded endpoint
  const handleAISubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!aiQuery.trim()) return;

    const userMsg = aiQuery.trim();
    setAiQuery("");
    setAiHistory(prev => [...prev, { role: "user", content: userMsg }]);
    setAiLoading(true);

    try {
      const res = await fetch("/api/search", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ 
          query: userMsg,
          history: aiHistory.map(h => ({ role: h.role === "user" ? "user" : "model", content: h.content }))
        })
      });
      const data = await res.json();
      setAiHistory(prev => [...prev, { role: "ai", content: data.answer }]);
    } catch (err) {
      setAiHistory(prev => [
        ...prev, 
        { role: "ai", content: "Offline Backup: We are unable to connect to the server's AI agent at this second. Our Lagos head offices remain open for corporate queries." }
      ]);
    } finally {
      setAiLoading(false);
    }
  };

  // Pre-configured questions for AI
  const promptIdeas = [
    "How does Guinness support local Nigerian farmers?",
    "Tell me about the history of Malta Guinness",
    "Where is the headquarters and what is the phone number?",
    "What are the Society 2030 ESG targets for Nigeria?",
    "How do I apply to become an authorized distributor?"
  ];

  const filteredNews = selectedNewsCategory === "all" 
    ? NEWS_DATA 
    : NEWS_DATA.filter(n => n.category === selectedNewsCategory);

  return (
    <div className="min-h-screen bg-black text-cream-white selection:bg-gold-accent selection:text-black">
      
      {/* Visual background layers */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-neutral-900/40 via-black to-black"></div>

      <Header 
        currentTab={currentTab} 
        setCurrentTab={setCurrentTab} 
        openAIChat={() => setAiChatOpen(true)} 
      />

      {/* Primary Container / Spacer to push below fixed header */}
      <div className="pt-20">

        {/* ==================== SCREEN: HERITAGE HOME ==================== */}
        {currentTab === "home" && (
          <div>
            {/* CINEMATIC HERO SECTION */}
            <section id="hero" className="relative min-h-[92vh] flex items-center justify-center overflow-hidden px-4 py-16 md:px-8 border-b border-white/5">
              
              {/* Luxury gold light orb backdrop */}
              <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-gold-accent/5 blur-[120px] pointer-events-none"></div>
              
              {/* Abstract decorative harp pattern */}
              <div className="absolute inset-x-0 bottom-0 top-0 opacity-10 bg-[linear-gradient(to_right,rgba(214,175,55,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(214,175,55,0.05)_1px,transparent_1px)] bg-[size:4rem_4rem]" />

              <div className="max-w-5xl mx-auto text-center relative z-10 flex flex-col items-center">
                
                {/* Brand trust tag */}
                <motion.div 
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8 }}
                  className="inline-flex items-center gap-2.5 px-4 py-2 bg-stone-900/90 border border-gold-accent/30 rounded-full mb-8"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-gold-accent animate-ping"></span>
                  <span className="font-mono text-[10px] tracking-[0.25em] text-gold-accent uppercase">
                    Guinness Nigeria PLC • Official Investor & Corporate Hub
                  </span>
                </motion.div>

                {/* Overarching Headline */}
                <motion.h1 
                  initial={{ opacity: 0, y: 25 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.9, delay: 0.15 }}
                  className="font-display font-extrabold text-white text-editorial text-4xl sm:text-6xl md:text-[5.5rem] tracking-tight leading-none mb-6 max-w-4xl"
                >
                  Brewing Bold <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold-accent via-amber-300 to-amber-700">Experiences</span> For Nigeria
                </motion.h1>

                {/* Modern Editorial Intro */}
                <motion.p 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.9, delay: 0.3 }}
                  className="text-soft-gray font-sans text-base md:text-xl max-w-3xl leading-relaxed mb-10"
                >
                  Fusing Irish history with radiant West African vigor since 1950. As Nigeria’s premier high-growth beverage leader, we are pioneering carbon-neutral brewing, local farmer partnerships, and world-class product design.
                </motion.p>

                {/* Action CTAs */}
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.9, delay: 0.45 }}
                  className="flex flex-col sm:flex-row items-center gap-4 mb-16"
                >
                  <button
                    id="hero-portfolio-cta"
                    onClick={() => setCurrentTab("brands")}
                    className="w-full sm:w-auto px-8 py-4 bg-gold-accent hover:bg-gold-hover text-black font-display font-bold text-sm uppercase tracking-widest rounded-xl transition-all duration-300 shadow-xl gold-glow hover:scale-[1.02]"
                  >
                    Explore Our Brands
                  </button>

                  <button
                    id="hero-investor-cta"
                    onClick={() => setCurrentTab("investors")}
                    className="w-full sm:w-auto px-8 py-4 bg-transparent hover:bg-white/5 text-cream-white border border-white/20 hover:border-gold-accent font-display text-sm uppercase tracking-widest rounded-xl transition-all duration-300"
                  >
                    Investor Dashboard
                  </button>

                  <button
                    id="hero-ai-chat-btn"
                    onClick={() => setAiChatOpen(true)}
                    className="w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-4 bg-neutral-900 border border-gold-accent/20 text-gold-accent hover:bg-neutral-800 text-xs font-mono rounded-xl transition-all"
                  >
                    <Sparkles size={14} />
                    <span>Talk to AI Concierge</span>
                  </button>
                </motion.div>

                {/* Animated Social Statistics row */}
                <motion.div 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 1, delay: 0.6 }}
                  className="w-full max-w-4xl grid grid-cols-2 md:grid-cols-4 gap-6 bg-deep-charcoal/60 backdrop-blur border border-white/5 rounded-2xl p-6 text-left"
                >
                  <div className="border-r border-white/5 last:border-0 pr-4">
                    <span className="block text-xs font-mono text-gold-accent uppercase tracking-wider mb-1">Established</span>
                    <span className="font-display font-bold text-2xl md:text-3xl text-white">1950</span>
                    <p className="text-[10px] text-soft-gray mt-1">70+ Years in Service</p>
                  </div>
                  <div className="border-r border-white/5 last:border-0 pr-4 pl-0 md:pl-4">
                    <span className="block text-xs font-mono text-gold-accent uppercase tracking-wider mb-1">Local Sourcing</span>
                    <span className="font-display font-bold text-2xl md:text-3xl text-white">80%</span>
                    <p className="text-[10px] text-soft-gray mt-1">Of Raw Micro Agris</p>
                  </div>
                  <div className="border-r border-white/5 last:border-0 pr-4 pl-0 md:pl-4">
                    <span className="block text-xs font-mono text-gold-accent uppercase tracking-wider mb-1">NGX Dividend</span>
                    <span className="font-display font-bold text-2xl md:text-3xl text-emerald-accent">₦65.50</span>
                    <p className="text-[10px] text-soft-gray mt-1">Ticker: GUINNESS</p>
                  </div>
                  <div className="p-0 pl-0 md:pl-4">
                    <span className="block text-xs font-mono text-gold-accent uppercase tracking-wider mb-1">Society 2030</span>
                    <span className="font-display font-bold text-2xl md:text-3xl text-white">Net-Zero</span>
                    <p className="text-[10px] text-soft-gray mt-1">Target Carbon Goal</p>
                  </div>
                </motion.div>

                {/* Floating scroll indicator */}
                <div className="mt-12 text-zinc-500 font-mono text-[10px] uppercase tracking-[0.2em] animate-bounce">
                  <span>↓↓ Scroll downward to unlock the legacy ↓↓</span>
                </div>

              </div>
            </section>

            {/* TRUST & SOCIAL PROOF: CORPORATE AWARDS LIST */}
            <section className="bg-deep-charcoal py-16 px-4 md:px-8 border-b border-white/5 relative">
              <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
                
                <div className="max-w-md">
                  <span className="font-mono text-xs text-gold-accent uppercase tracking-widest block mb-2">Corporate Authority</span>
                  <h2 className="font-display font-bold text-2xl md:text-3xl text-white tracking-tight leading-snug">
                    Nigeria’s Most Honored Beverage Institution
                  </h2>
                  <p className="text-soft-gray text-xs mt-3 leading-relaxed">
                    Under direct corporate governance, we operate twin ultra-modern brewing facilities in Ikeja, Lagos and Benin City, Edo, certified by ISO standard audits.
                  </p>
                </div>

                <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 shrink-0 w-full md:w-auto">
                  <div className="p-4 bg-black border border-white/5 rounded-xl">
                    <Award className="text-gold-accent mb-2" size={24} />
                    <span className="font-display font-semibold text-xs text-cream-white block">MAN Brand of the Year</span>
                    <span className="text-[10px] text-zinc-500">Manufacturers Association</span>
                  </div>
                  <div className="p-4 bg-black border border-white/5 rounded-xl">
                    <Leaf className="text-emerald-accent mb-2" size={24} />
                    <span className="font-display font-semibold text-xs text-cream-white block">ESG Champion 2025</span>
                    <span className="text-[10px] text-zinc-500">Corporate Green Awards</span>
                  </div>
                  <div className="p-4 bg-black border border-white/5 rounded-xl col-span-2 lg:col-span-1">
                    <ShieldCheck className="text-gold-accent mb-2" size={24} />
                    <span className="font-display font-semibold text-xs text-cream-white block">NIS Gold Standard</span>
                    <span className="text-[10px] text-zinc-500">Industrial Standards Org.</span>
                  </div>
                </div>

              </div>
            </section>

            {/* BRAND IMMERSION BANNER */}
            <section className="px-4 py-20 md:px-8 max-w-7xl mx-auto">
              <div className="flex flex-col md:flex-row items-baseline justify-between mb-12">
                <div>
                  <span className="font-mono text-xs uppercase text-gold-accent tracking-widest">Our Legacy In Bottles</span>
                  <h2 className="font-display font-bold text-3xl md:text-5xl text-white mt-1">Featured Brands Portfolio</h2>
                </div>
                <div className="flex flex-wrap gap-2 mt-4 md:mt-0">
                  {["All", "Stout", "Non-Alcoholic", "Herbal Blend", "RTD", "Spirits"].map(cat => (
                    <button
                      key={cat}
                      onClick={() => setActiveBrandFilter(cat)}
                      className={`px-4 py-1.5 rounded-full text-xs font-mono uppercase tracking-wider transition-all duration-300 ${
                        activeBrandFilter === cat 
                          ? "bg-gold-accent text-black font-semibold"
                          : "bg-neutral-900 text-soft-gray hover:text-white"
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>

              {/* Grid of cinematic cards */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {PRODUCTS_DATA.filter(p => activeBrandFilter === "All" || p.category === activeBrandFilter).map(prod => (
                  <motion.div
                    key={prod.id}
                    layoutOnMount
                    className="relative group bg-deep-charcoal border border-white/5 rounded-2xl p-6 overflow-hidden transition-all duration-300 hover:border-gold-accent hover:shadow-[0_0_20px_rgba(214,175,55,0.05)]"
                  >
                    {/* Color Accent Splash Overlay */}
                    <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br opacity-5 group-hover:opacity-10 transition-opacity rounded-bl-full filter blur-xl" />

                    <div className="flex items-center justify-between mb-4">
                      <span className="px-2.5 py-1 bg-stone-900 border border-white/10 rounded-md text-[10px] font-mono text-gold-accent uppercase tracking-widest">
                        {prod.category}
                      </span>
                      <span className="font-mono text-xs text-soft-gray">{prod.abv}</span>
                    </div>

                    <h3 className="font-display font-bold text-2xl text-white group-hover:text-gold-accent transition-colors">
                      {prod.name}
                    </h3>
                    <p className="text-xs text-gold-accent/90 italic font-mono mt-1 mb-4">{prod.tagline}</p>
                    <p className="text-soft-gray text-xs mb-6 line-clamp-3 leading-relaxed">
                      {prod.description}
                    </p>

                    <div className="flex flex-col gap-2.5 bg-black/40 p-4 rounded-xl border border-white/5 mb-6">
                      <span className="font-mono text-[10px] text-amber-500 uppercase tracking-widest block">Tasting Highlights</span>
                      <div className="flex flex-wrap gap-1.5">
                        {prod.tastingNotes.slice(0, 2).map((note, i) => (
                          <span key={i} className="text-[10px] font-sans px-2 py-0.5 bg-zinc-900 text-cream-white rounded-md">
                            🍃 {note}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="flex items-center justify-between mt-auto pt-4 border-t border-white/5">
                      <button
                        onClick={() => {
                          setTastingProduct(prod);
                          setCurrentTab("brands");
                        }}
                        className="text-xs font-mono text-white group-hover:text-gold-accent transition-colors flex items-center gap-1"
                      >
                        <span>View Taste Notes</span>
                        <ArrowUpRight size={14} />
                      </button>
                      <span className="text-[10px] font-mono text-zinc-500 uppercase">{prod.serveTemp}</span>
                    </div>
                  </motion.div>
                ))}
              </div>
            </section>

            {/* INTERACTIVE COMPONENT: VIRTUAL SOMMELIER PREVIEW SECTION */}
            <section className="bg-deep-charcoal/90 py-20 px-4 md:px-8 border-y border-white/5 relative">
              <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                
                {/* Left: Sommelier Visual simulator */}
                <div className="lg:col-span-5 relative flex justify-center">
                  <div className="absolute inset-0 bg-gradient-to-tr from-amber-500/10 to-transparent rounded-full filter blur-3xl pulse-glow pointer-events-none"></div>
                  
                  {/* Glassmorphism barrel frame */}
                  <div className="relative glass-panel rounded-3xl p-8 max-w-sm w-full text-center border-gold-accent/30 shadow-2xl">
                    <span className="text-4xl block mb-2">⚜️</span>
                    <span className="font-mono text-[9px] text-gold-accent tracking-widest uppercase">Brewhouse Lab Profile</span>
                    <h3 className="font-display font-medium text-xl text-white mt-1 mb-8">Ingredients & Character</h3>

                    {/* Highly stylized SVG bottle layout to simulate a gorgeous award-winning responsive visualization */}
                    <div className="h-64 my-6 flex items-center justify-center relative">
                      <div className="absolute inset-x-0 bottom-0 top-12 bg-neutral-900 border border-gold-accent/30 rounded-3xl overflow-hidden shadow-inner">
                        <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-amber-800 to-black h-3/4 flex flex-col justify-end p-4">
                          <span className="text-white text-xs font-mono select-none tracking-widest opacity-40">LAGOS BREWED</span>
                        </div>
                        {/* Dynamic fluid bubble simulator */}
                        <div className="absolute top-1/2 left-1/4 w-3 h-3 rounded-full bg-amber-500/30 animate-ping"></div>
                        <div className="absolute top-1/3 right-1/4 w-2.5 h-2.5 rounded-full bg-amber-400/20 animate-pulse delay-500"></div>
                      </div>
                      <div className="absolute top-0 w-12 h-14 bg-amber-700/85 border border-gold-accent/40 rounded-t-xl z-10 flex items-center justify-center shadow-lg">
                        <span className="text-[10px] font-mono text-black font-bold">1801</span>
                      </div>
                    </div>

                    <p className="text-xs text-stone-300 font-mono italic mt-4">
                      "{tastingProduct.name}"
                    </p>
                  </div>
                </div>

                {/* Right: Tasting attributes selectors */}
                <div className="lg:col-span-7">
                  <span className="font-mono text-xs text-gold-accent uppercase tracking-widest">Interactive Brew Master</span>
                  <h2 className="font-display font-bold text-3xl md:text-5xl text-white mt-1 mb-6 leading-tight">
                    Analyze the Tasting Notes & Craft
                  </h2>
                  <p className="text-soft-gray text-sm md:text-base mb-8 max-w-xl leading-relaxed">
                    Choose one of our premium products below to view its master ingredients matrix. Our beers are brewed with pride using locally sourced high-nitrogen sorghums from smallholder Nigerian grain cooperatives.
                  </p>

                  {/* Horizontal brand selector */}
                  <div className="flex flex-wrap gap-2.5 mb-8">
                    {PRODUCTS_DATA.map(p => (
                      <button
                        key={p.id}
                        onClick={() => setTastingProduct(p)}
                        className={`text-xs px-3.5 py-1.5 border rounded-lg transition-all duration-300 ${
                          tastingProduct.id === p.id
                            ? "bg-stone-900 border-gold-accent text-gold-accent font-semibold"
                            : "bg-transparent border-white/10 text-soft-gray hover:text-white"
                        }`}
                      >
                        {p.name}
                      </button>
                    ))}
                  </div>

                  {/* Sommelier specification panel */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-black/60 p-6 rounded-2xl border border-white/5">
                    <div>
                      <span className="text-xs text-zinc-500 font-mono uppercase block mb-1">Ingredients:</span>
                      <ul className="space-y-1 text-xs">
                        {tastingProduct.ingredients.map((ing, i) => (
                          <li key={i} className="flex items-center gap-1.5 text-cream-white/90">
                            <span className="text-gold-accent">✔</span> {ing}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <span className="text-xs text-zinc-500 font-mono uppercase block mb-1">Sommelier Notes:</span>
                      <ul className="space-y-1 text-xs">
                        {tastingProduct.tastingNotes.map((note, i) => (
                          <li key={i} className="flex items-center gap-1.5 text-cream-white/90">
                            <span className="text-amber-500">⚜</span> {note}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="col-span-1 md:col-span-2 pt-4 border-t border-white/5 flex items-center justify-between text-xs font-mono">
                      <span>Serving Guidelines: <strong className="text-amber-500">{tastingProduct.serveTemp}</strong></span>
                      <span className="text-gold-accent/80 font-bold">{tastingProduct.abv}</span>
                    </div>
                  </div>
                </div>

              </div>
            </section>

            {/* INVESTOR METRICS PREVIEW PANEL */}
            <section className="py-20 px-4 md:px-8 max-w-7xl mx-auto">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                
                <div className="lg:col-span-6">
                  <span className="font-mono text-xs text-gold-accent uppercase tracking-widest">Global Competitiveness</span>
                  <h2 className="font-display font-bold text-3xl md:text-5xl text-white mt-1 mb-6 leading-tight">
                    Robust Shareholder Value & Transparency
                  </h2>
                  <p className="text-soft-gray text-sm md:text-base mb-8 max-w-xl leading-relaxed">
                    Traded transparently on the Nigerian Stock Exchange (NGX) as <strong className="text-white">GUINNESS</strong>. Our fiscal strategy balances investment in automation and premium portfolio growth with deep societal impact.
                  </p>

                  <div className="grid grid-cols-3 gap-4 mb-8">
                    <div className="p-4 bg-deep-charcoal border border-white/5 rounded-xl">
                      <span className="text-[10px] text-zinc-500 uppercase block font-mono">NGX Price</span>
                      <span className="text-lg md:text-xl font-display font-extrabold text-white">₦{stockPrice}</span>
                    </div>
                    <div className="p-4 bg-deep-charcoal border border-white/5 rounded-xl">
                      <span className="text-[10px] text-zinc-500 uppercase block font-mono">Change</span>
                      <span className={`text-lg md:text-xl font-display font-extrabold ${stockChange >= 0 ? "text-emerald-accent" : "text-amber-accent"}`}>
                        {stockChange >= 0 ? "+" : ""}{stockChange}%
                      </span>
                    </div>
                    <div className="p-4 bg-deep-charcoal border border-white/5 rounded-xl">
                      <span className="text-[10px] text-zinc-500 uppercase block font-mono">Diageo Stake</span>
                      <span className="text-lg md:text-xl font-display font-extrabold text-gold-accent">50.4%</span>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <button
                      onClick={() => setCurrentTab("investors")}
                      className="px-6 py-3 bg-neutral-900 hover:bg-neutral-800 border border-white/10 hover:border-gold-accent rounded-lg text-xs font-mono uppercase tracking-wider flex items-center gap-1.5 transition-all text-white"
                    >
                      <FileText size={14} />
                      <span>Financial Dashboard</span>
                    </button>
                    <button
                      onClick={() => setCurrentTab("partnership")}
                      className="px-6 py-3 bg-transparent text-gold-accent hover:underline text-xs font-mono uppercase tracking-wider"
                    >
                      <span>Review Governance Charter &rarr;</span>
                    </button>
                  </div>
                </div>

                {/* Right: Live Stock Quote chart simulation */}
                <div className="lg:col-span-6 bg-deep-charcoal border border-gold-accent/20 rounded-2xl p-6 shadow-xl relative">
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center gap-2">
                      <div className="w-2.5 h-2.5 rounded-full bg-emerald-accent animate-pulse"></div>
                      <span className="font-mono text-xs uppercase tracking-wider text-soft-gray">LIVE EX-QUOTATION (NGX)</span>
                    </div>
                    <span className="text-[10px] text-zinc-500 font-mono">Simulated 8s Intervals</span>
                  </div>

                  {/* Stock grid lines visual */}
                  <div className="h-44 relative flex items-end justify-between border-b border-white/10 pb-2">
                    <div className="absolute inset-y-0 left-0 right-0 flex flex-col justify-between pointer-events-none opacity-20">
                      <div className="border-t border-dashed border-white"></div>
                      <div className="border-t border-dashed border-white"></div>
                      <div className="border-t border-dashed border-white"></div>
                    </div>

                    {/* Chart points */}
                    {stockDataPoints.map((pt, idx) => {
                      const minPt = 62;
                      const maxPt = 67;
                      const pct = Math.max(10, Math.min(95, ((pt - minPt) / (maxPt - minPt)) * 100));
                      return (
                        <div key={idx} className="flex flex-col items-center w-full group relative">
                          {/* Pulsing glow over the active final point */}
                          {idx === stockDataPoints.length - 1 && (
                            <div className="absolute w-3 h-3 bg-gold-accent rounded-full -translate-y-1.5 animate-ping" style={{ bottom: `${pct}%` }}></div>
                          )}
                          <div 
                            className="w-2 rounded-t bg-gradient-to-t from-gold-accent/10 to-gold-accent transition-all duration-500" 
                            style={{ height: `${pct}%`, minHeight: "15px" }}
                          ></div>
                          <span className="text-[9px] font-mono mt-2 text-zinc-500">₦{pt}</span>
                        </div>
                      );
                    })}
                  </div>

                  <p className="text-[10px] text-zinc-500 mt-4 text-center leading-relaxed font-mono">
                    Past performance does not predict future cash distribution rates. Audited records updated inside the Investor section.
                  </p>
                </div>

              </div>
            </section>

            {/* POWERFUL HIGHLIGHT: ESG SOCIETY 2030 PREVIEW */}
            <section className="bg-gradient-to-b from-stone-950 to-black py-20 px-4 md:px-8 border-t border-white/5">
              <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                
                <div className="lg:col-span-5 relative order-last lg:order-first">
                  {/* Infographic with customizable numbers */}
                  <div className="bg-deep-charcoal border border-emerald-accent/20 p-6 rounded-2xl">
                    <div className="flex items-center gap-3 mb-6">
                      <Sprout className="text-emerald-accent" size={28} />
                      <h3 className="font-display font-semibold text-lg text-emerald-accent">National Impact Calculator</h3>
                    </div>

                    <p className="text-xs text-soft-gray mb-6">
                      Simulate the environmental outcome of upscaling our bio-water recycling facilities across local Enugu communities:
                    </p>

                    <div className="mb-6">
                      <label className="text-xs font-mono text-zinc-400 flex justify-between mb-2">
                        <span>UPSCALED RECYCLING GOAL</span>
                        <span className="text-emerald-accent font-bold">{customWaterMetric} Million Liters</span>
                      </label>
                      <input 
                        type="range" 
                        min="5" 
                        max="50" 
                        value={customWaterMetric} 
                        onChange={(e) => setCustomWaterMetric(Number(e.target.value))} 
                        className="w-full h-1 bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-emerald-500"
                      />
                    </div>

                    <div className="space-y-3 bg-black/60 p-4 rounded-xl border border-white/5">
                      <div className="flex justify-between items-baseline text-xs">
                        <span className="text-zinc-500">Clean Drinking Water Access</span>
                        <span className="font-mono text-emerald-accent font-bold">{customWaterMetric * 14000} rural citizens</span>
                      </div>
                      <div className="flex justify-between items-baseline text-xs">
                        <span className="text-zinc-500">Offsetting Local CO₂ Emissions</span>
                        <span className="font-mono text-emerald-accent font-bold">{(customWaterMetric * 1.8).toFixed(1)} Metric Tons</span>
                      </div>
                      <div className="flex justify-between items-baseline text-xs">
                        <span className="text-zinc-500">Sorghum Crop Yield Increase</span>
                        <span className="font-mono text-emerald-accent font-bold">+{customWaterMetric * 4}% local profit</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-7">
                  <span className="font-mono text-xs text-emerald-accent uppercase tracking-widest">Sustainability & Communities</span>
                  <h2 className="font-display font-bold text-3xl md:text-5xl text-white mt-1 mb-6 leading-tight">
                    Pioneering ESG Society 2030 targets in Africa
                  </h2>
                  <p className="text-soft-gray text-sm md:text-base mb-8 max-w-xl leading-relaxed">
                    Our carbon strategy is clear. We are gradually removing standard industrial fossil fuels from our process lines, switching entirely to custom biomass combustion and solar panel integration.
                  </p>

                  <div className="space-y-4">
                    <div className="flex gap-4">
                      <div className="w-10 h-10 rounded-lg bg-emerald-accent/10 flex items-center justify-center shrink-0 border border-emerald-accent/20">
                        <Leaf size={18} className="text-emerald-accent" />
                      </div>
                      <div>
                        <h4 className="font-display font-semibold text-sm text-white">Biomass Energy Transition</h4>
                        <p className="text-xs text-soft-gray mt-0.5 max-w-lg">Our Benin brewery functions on renewable agricultural wooden shavings, cutting carbon emission profiles by 40% immediately.</p>
                      </div>
                    </div>

                    <div className="flex gap-4">
                      <div className="w-10 h-10 rounded-lg bg-emerald-accent/10 flex items-center justify-center shrink-0 border border-emerald-accent/20">
                        <Droplet size={18} className="text-emerald-accent" />
                      </div>
                      <div>
                        <h4 className="font-display font-semibold text-sm text-white">The Water for Life Blueprint</h4>
                        <p className="text-xs text-soft-gray mt-0.5 max-w-lg">Providing clean, community-scale boreholes and digital filtration infrastructure to over 40 underserved local communities.</p>
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={() => setCurrentTab("sustainability")}
                    className="mt-8 px-6 py-3 bg-emerald-700 hover:bg-emerald-600 text-white font-mono text-xs uppercase tracking-wider rounded-lg transition-all"
                  >
                    View Sustainability Hub
                  </button>
                </div>

              </div>
            </section>

            {/* LATEST NEWS & PRESS MEDIA GRIDS */}
            <section className="py-20 px-4 md:px-8 max-w-7xl mx-auto">
              <div className="flex flex-col md:flex-row items-baseline justify-between mb-12 border-b border-white/5 pb-6">
                <div>
                  <span className="font-mono text-xs text-gold-accent uppercase tracking-widest">Global Announcements</span>
                  <h2 className="font-display font-bold text-3xl md:text-5xl text-white mt-1">Heritage Newsroom</h2>
                </div>
                <div className="flex flex-wrap gap-2 mt-4 md:mt-0">
                  {["all", "sustainability", "brand", "financial", "community"].map(cat => (
                    <button
                      key={cat}
                      onClick={() => setSelectedNewsCategory(cat)}
                      className={`text-xs px-3.5 py-1 rounded-full uppercase tracking-widest font-mono transition-all ${
                        selectedNewsCategory === cat 
                          ? "bg-amber-600 text-white" 
                          : "bg-neutral-900 text-soft-gray hover:text-white"
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {filteredNews.map(item => (
                  <article key={item.id} className="bg-deep-charcoal border border-white/5 hover:border-gold-accent/40 rounded-xl overflow-hidden transition-all duration-300 flex flex-col h-full group">
                    <div className="h-40 overflow-hidden relative">
                      <img 
                        src={item.imageBg} 
                        alt={item.title} 
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 filter brightness-90"
                      />
                      <span className="absolute top-3 left-3 px-2 py-0.5 bg-black/85 text-[9px] font-mono uppercase tracking-widest text-gold-accent rounded">
                        {item.category}
                      </span>
                    </div>
                    <div className="p-4 flex flex-col flex-grow">
                      <span className="text-[10px] text-zinc-500 font-mono block mb-2">{item.date}</span>
                      <h3 className="font-display font-bold text-sm text-white group-hover:text-gold-accent transition-colors line-clamp-3">
                        {item.title}
                      </h3>
                      <p className="text-zinc-400 text-xs mt-2 line-clamp-4 leading-relaxed flex-grow">
                        {item.summary}
                      </p>
                      <button
                        onClick={() => alert("Direct press release logging is limited to authorized news bureaus. Please contact corporate relations at +234 (1) 270 9100.")}
                        className="text-[10px] uppercase tracking-wider font-mono text-gold-accent hover:underline mt-4 text-left"
                      >
                        Read Release &rarr;
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            </section>

            {/* CONVERSION BOTTOM CTA BANNER */}
            <section className="bg-gradient-to-r from-amber-950 via-zinc-950 to-black py-20 px-4 md:px-8 border-t border-white/5 text-center relative overflow-hidden">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-32 bg-gold-accent/5 filter blur-3xl pointer-events-none"></div>
              
              <div className="max-w-3xl mx-auto select-none relative z-10">
                <span className="text-3xl block mb-2">⚜️</span>
                <span className="font-mono text-xs text-gold-accent uppercase tracking-[0.25em] mb-4 block">
                  Join Guinness Nigeria PLC
                </span>
                <h2 className="font-display font-extrabold text-3xl md:text-5xl text-white tracking-tight leading-tight mb-6">
                  Ready to partner, invest, or drive career excellence?
                </h2>
                <p className="text-soft-gray text-xs md:text-sm max-w-xl mx-auto leading-relaxed mb-10">
                  Whether you seek authorized high-volume distribution status, investor reports, or a rewarding workspace under Diageo supervision, choose your portal below.
                </p>

                <div className="flex flex-wrap gap-4 justify-center">
                  <button
                    onClick={() => setCurrentTab("partnership")}
                    className="px-8 py-3.5 bg-gold-accent hover:bg-gold-hover text-black font-display font-bold text-xs uppercase tracking-widest rounded-lg transition-all"
                  >
                    Apply as Distributor
                  </button>
                  <button
                    onClick={() => setCurrentTab("careers")}
                    className="px-8 py-3.5 bg-zinc-900 hover:bg-zinc-800 text-white border border-white/15 rounded-lg text-xs font-mono uppercase tracking-wider"
                  >
                    View Careers Portal
                  </button>
                  <button
                    onClick={() => setAiChatOpen(true)}
                    className="px-6 py-3.5 bg-neutral-950 border border-gold-accent/30 text-gold-accent text-xs font-mono rounded-lg transition-all"
                  >
                    Ask AI Concierge
                  </button>
                </div>
              </div>
            </section>
          </div>
        )}

        {/* ==================== SCREEN: PORTFOLIO / BRANDS ==================== */}
        {currentTab === "brands" && (
          <section className="max-w-7xl mx-auto px-4 py-12 md:px-8">
            <div className="max-w-3xl mb-12">
              <span className="font-mono text-xs text-gold-accent uppercase tracking-widest block mb-2">
                Pure Distilled Power & Yeast Magic
              </span>
              <h1 className="font-display font-bold text-4xl md:text-5xl text-white mb-4">
                The Master Drink Portfolio
              </h1>
              <p className="text-soft-gray text-sm md:text-base">
                We manufacture and market Nigeria's most trusted brands. From our iconic Foreign Extra Stout to zero-alcohol Malta Guinness and botanical traditional Orijin herbal brews.
              </p>
            </div>

            {/* Interactive filtering & display boards */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              
              {/* Left Column: Side Selector */}
              <div className="lg:col-span-4 flex flex-col gap-3">
                <span className="text-xs uppercase font-mono tracking-widest text-zinc-500 mb-2">Select Beverage for Master Tasting Specs</span>
                {PRODUCTS_DATA.map((prod) => (
                  <button
                    key={prod.id}
                    onClick={() => setTastingProduct(prod)}
                    className={`w-full text-left p-4 rounded-xl border transition-all flex flex-col ${
                      tastingProduct.id === prod.id
                        ? "bg-stone-900 border-gold-accent text-gold-accent shadow-lg"
                        : "bg-deep-charcoal border-white/5 text-soft-gray hover:text-white"
                    }`}
                  >
                    <div className="flex justify-between items-baseline w-full">
                      <span className="font-display font-bold text-sm tracking-tight">{prod.name}</span>
                      <span className="text-[10px] font-mono font-bold">{prod.abv}</span>
                    </div>
                    <span className="text-[10px] text-zinc-500 font-mono mt-1 lowercase tracking-normal">{prod.tagline}</span>
                  </button>
                ))}
              </div>

              {/* Right Column: High-End Cinematic Showcase Card */}
              <div className="lg:col-span-8 bg-deep-charcoal border border-gold-accent/20 rounded-2xl p-6 md:p-8 relative overflow-hidden flex flex-col justify-between shadow-2xl">
                
                {/* Dynamic visual badge */}
                <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-bl from-gold-accent/5 to-transparent filter blur-3xl pointer-events-none"></div>

                <div>
                  <div className="flex items-center justify-between mb-8">
                    <span className="px-3 py-1 bg-black text-gold-accent text-[10px] font-mono uppercase tracking-widest rounded-md border border-gold-accent/20">
                      OFFICIAL SOMMELIER LEDGER
                    </span>
                    <span className="text-xs font-mono text-zinc-500">IKEJA / BENIN BREWHOUSES</span>
                  </div>

                  <h2 className="font-display font-bold text-3xl md:text-4xl text-white tracking-tight">
                    {tastingProduct.name}
                  </h2>
                  <p className="text-sm font-mono text-gold-accent/80 italic mt-1.5 mb-6">{tastingProduct.tagline}</p>
                  
                  <blockquote className="bg-black/35 py-3.5 px-4 rounded-xl border-l-4 border-gold-accent text-xs italic text-stone-200 mb-6 font-sans">
                    "{tastingProduct.heroHighlight}"
                  </blockquote>

                  <p className="text-soft-gray text-xs md:text-sm leading-relaxed mb-8">
                    {tastingProduct.longDescription}
                  </p>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-black/60 p-6 rounded-2xl border border-white/5">
                    <div>
                      <span className="text-xs font-mono text-zinc-500 block mb-2 font-semibold">THE FLAVOR SPECTRUM (TASTING NOTES)</span>
                      <div className="flex flex-wrap gap-2">
                        {tastingProduct.tastingNotes.map((note, idx) => (
                          <span key={idx} className="text-xs bg-stone-900 border border-white/5 px-2.5 py-1 text-cream-white rounded-md">
                            🍃 {note}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div>
                      <span className="text-xs font-mono text-zinc-500 block mb-2 font-semibold">GRAIN & WATER INTEGRITY</span>
                      <div className="flex flex-wrap gap-2">
                        {tastingProduct.ingredients.map((ing, idx) => (
                          <span key={idx} className="text-xs bg-zinc-950 border border-emerald-accent/20 px-2.5 py-1 text-emerald-300 rounded-md">
                            ✔ {ing}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-8 pt-6 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
                  <div className="flex items-center gap-6">
                    <div>
                      <span className="text-[10px] text-zinc-500 font-mono block">STRENGTH</span>
                      <span className="text-sm font-display font-bold text-white">{tastingProduct.abv}</span>
                    </div>
                    <div>
                      <span className="text-[10px] text-zinc-500 font-mono block">SERVE PRESSURE</span>
                      <span className="text-sm font-display font-bold text-gold-accent">{tastingProduct.serveTemp}</span>
                    </div>
                  </div>

                  <button
                    onClick={() => {
                      setPartnerForm(prev => ({
                        ...prev,
                        message: `Hi, I am interested in mass wholesale distribution options and shipping rates for ${tastingProduct.name}.`
                      }));
                      setCurrentTab("partnership");
                    }}
                    className="px-6 py-2.5 bg-gold-accent hover:bg-gold-hover text-black text-xs font-display font-semibold tracking-wider rounded-lg uppercase"
                  >
                    Order Supply Distribution Info
                  </button>
                </div>

              </div>
            </div>
          </section>
        )}

        {/* ==================== SCREEN: ABOUT & LEADERSHIP ==================== */}
        {currentTab === "about" && (
          <section className="max-w-7xl mx-auto px-4 py-12 md:px-8">
            
            {/* HERITAGE & MISSION */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-20">
              <div className="lg:col-span-7">
                <span className="font-mono text-xs text-gold-accent uppercase tracking-widest block mb-2">Our Foundation Since 1950</span>
                <h1 className="font-display font-extrabold text-4xl md:text-6xl text-white mb-6 tracking-tight">
                  Born In Dublin, <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold-accent to-amber-600">Perfected</span> in Lagos.
                </h1>
                <p className="text-soft-gray text-sm md:text-base leading-relaxed mb-6">
                  Guinness Nigeria PLC sits proudly as one of the jewel assets of Diageo's global portfolio. Ours is an emotional story of industrial grit, launching the first brewery outside Great Britain in Ikeja, 1962.
                </p>
                <p className="text-soft-gray text-sm md:text-base leading-relaxed mb-6">
                  Through national structural changes, local macro-economics, and demographic evolutions, our purpose remains solid: We celebrate authentic African craftsmanship, encourage inclusion on every factory floor, and brew state-of-the-art beverages under absolute safety matrices.
                </p>

                <div className="border-t border-white/5 pt-6 grid grid-cols-2 md:grid-cols-3 gap-6">
                  <div>
                    <span className="text-2xl font-display font-extrabold text-gold-accent block">₦100B+</span>
                    <span className="text-[10px] text-zinc-500 font-mono uppercase">Local Capital Sourcing Assets</span>
                  </div>
                  <div>
                    <span className="text-2xl font-display font-extrabold text-white block">1.5M+</span>
                    <span className="text-[10px] text-zinc-500 font-mono uppercase">Farmers Impacted Nationally</span>
                  </div>
                  <div className="col-span-2 md:col-span-1">
                    <span className="text-2xl font-display font-extrabold text-white block">ISO 9001</span>
                    <span className="text-[10px] text-zinc-500 font-mono uppercase">Standard Quality Certification</span>
                  </div>
                </div>
              </div>

              {/* Mission & Vision sidebar panel */}
              <div className="lg:col-span-5 bg-deep-charcoal border border-gold-accent/20 p-8 rounded-2xl shadow-xl">
                <div className="mb-8">
                  <div className="flex items-center gap-2 mb-3">
                    <span className="text-gold-accent text-xl">🎯</span>
                    <h3 className="font-display font-bold text-sm text-white uppercase tracking-wider">Our Chief Corporate Purpose</h3>
                  </div>
                  <p className="text-xs text-zinc-400 leading-relaxed">
                    "To celebrate life, every day, everywhere." We strive to guide our consumers toward drinking beautifully and responsibly, creating premium brands that build cultural movements.
                  </p>
                </div>

                <div className="mb-8">
                  <div className="flex items-center gap-2 mb-3">
                    <span className="text-emerald-accent text-xl">🌱</span>
                    <h3 className="font-display font-bold text-sm text-white uppercase tracking-wider">Our Environmental Mandate</h3>
                  </div>
                  <p className="text-xs text-zinc-400 leading-relaxed">
                    To transition every single manufacturing line in Nigeria into an eco-certified system. Achieving 100% water restoration in water-stressed basins and 100% reusable glass circularity by 2030.
                  </p>
                </div>

                <div>
                  <div className="flex items-center gap-2 mb-3">
                    <span className="text-gold-accent text-xl">⚖️</span>
                    <h3 className="font-display font-bold text-sm text-white uppercase tracking-wider">Uncompromising Governance</h3>
                  </div>
                  <p className="text-xs text-zinc-400 leading-relaxed">
                    We maintain legal and financial audits under the Diageo Code of Business Conduct, securing optimal shareholder returns on the Nigerian Stock Exchange.
                  </p>
                </div>
              </div>
            </div>

            {/* TIMELINE INTERACTIVE LIST */}
            <div className="mb-24">
              <div className="text-center mb-12">
                <span className="font-mono text-xs text-gold-accent uppercase tracking-widest">History Log Timeline</span>
                <h2 className="font-display font-bold text-3xl text-white mt-1">Our Heritage Timeline</h2>
              </div>

              <div className="relative border-l border-white/10 ml-4 md:ml-32 md:pl-8 space-y-12">
                {TIMELINE_DATA.map((item, idx) => (
                  <div key={idx} className="relative group pl-6">
                    {/* Visual node */}
                    <div className="absolute -left-[33px] top-1.5 w-4 h-4 rounded-full bg-black border-2 border-gold-accent group-hover:bg-gold-accent transition-colors"></div>

                    {/* Timeline date label left-aligned on desktop */}
                    <span className="hidden md:block absolute -left-36 top-1 font-display font-extrabold text-xl text-gold-accent/80 text-right w-24">
                      {item.year}
                    </span>

                    <div className="max-w-3xl bg-deep-charcoal border border-white/5 p-6 rounded-xl hover:border-gold-accent/20 transition-all">
                      <span className="inline-block md:hidden font-mono font-bold text-sm text-gold-accent mb-2">{item.year}</span>
                      <div className="flex justify-between items-baseline mb-2">
                        <h4 className="font-display font-bold text-base text-cream-white">{item.title}</h4>
                        {item.stat && (
                          <span className="text-[10px] font-mono text-zinc-500 uppercase font-bold">{item.stat}</span>
                        )}
                      </div>
                      <p className="text-xs text-soft-gray leading-relaxed">{item.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* BOARD OF DIRECTORS & EXECUTIVE LEADERSHIP */}
            <div>
              <div className="text-center mb-12">
                <span className="font-mono text-xs text-gold-accent uppercase tracking-widest">Diageo West Africa Management</span>
                <h2 className="font-display font-bold text-3xl text-white mt-1">Our Lead Executive Team</h2>
                <p className="text-soft-gray text-xs mt-2">Globally trained industrial administrators managing over 2000 Nigerian operators.</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {LEADERSHIP_DATA.map((member) => (
                  <div key={member.id} className="bg-deep-charcoal border border-white/5 rounded-2xl p-6 hover:border-gold-accent/40 transition-all flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between mb-4">
                        <span className="px-2 py-0.5 bg-black text-[9px] font-mono uppercase text-gold-accent rounded-md">
                          {member.roleType}
                        </span>
                        <span className="text-[9px] font-mono text-zinc-500">DIAGEO SUITE</span>
                      </div>
                      <h3 className="font-display font-extrabold text-lg text-white">{member.name}</h3>
                      <p className="text-xs text-gold-accent font-mono mt-0.5 mb-4">{member.title}</p>
                      <p className="text-xs text-zinc-400 leading-relaxed mb-6">
                        {member.bio}
                      </p>
                    </div>

                    {member.quote && (
                      <div className="pt-4 border-t border-white/5 text-[11px] italic text-zinc-500 font-mono">
                        "{member.quote}"
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

          </section>
        )}

        {/* ==================== SCREEN: SOCIETY 2030 (ESG) ==================== */}
        {currentTab === "sustainability" && (
          <section className="max-w-7xl mx-auto px-4 py-12 md:px-8">
            <div className="max-w-3xl mb-12">
              <span className="font-mono text-xs text-emerald-accent uppercase tracking-widest block mb-2">
                SOCIETY 2030: SPIRIT OF PROGRESS
              </span>
              <h1 className="font-display font-extrabold text-4xl md:text-5xl text-white mb-4">
                Sustainability & National Local Impact
              </h1>
              <p className="text-soft-gray text-sm md:text-base">
                In alignment with Diageo's global 10-year action plan, Guinness Nigeria PLC is actively tackling heavy carbon dependency, promoting water stewardship, and advocating moderation.
              </p>
            </div>

            {/* Three key pillars */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
              
              <div className="bg-deep-charcoal border border-emerald-accent/20 p-6 rounded-2xl flex flex-col justify-between">
                <div>
                  <div className="w-12 h-12 rounded-xl bg-emerald-accent/10 flex items-center justify-center border border-emerald-accent/20 mb-6">
                    <Droplet className="text-emerald-accent" size={24} />
                  </div>
                  <h3 className="font-display font-bold text-lg text-white mb-3">1. Water Stewardship</h3>
                  <p className="text-xs text-soft-gray leading-relaxed mb-6">
                    Water is precious. Our breweries in Lagos and Benin have optimized high-efficiency waste-water treatment loops, filtering and returning over 50% of utilized manufacturing fluids back to the local ecosystem.
                  </p>
                </div>
                <div className="text-[10px] font-mono text-emerald-accent bg-emerald-950/20 py-2 px-3 rounded-lg border border-emerald-500/10">
                  Target: 100% Water Replenishment by 2030
                </div>
              </div>

              <div className="bg-deep-charcoal border border-amber-accent/20 p-6 rounded-2xl flex flex-col justify-between">
                <div>
                  <div className="w-12 h-12 rounded-xl bg-amber-accent/10 flex items-center justify-center border border-amber-accent/20 mb-6">
                    <Sprout className="text-amber-accent" size={24} />
                  </div>
                  <h3 className="font-display font-bold text-lg text-white mb-3">2. 80% Local Grain Sourcing</h3>
                  <p className="text-xs text-soft-gray leading-relaxed mb-6">
                    We support over 25,000 smallholder Nigerian farmers. By sourcing local sorghum, maize, and cassava inside Kaduna, Kano, and Enugu, we inject massive liquidity directly into the interior agricultural grid.
                  </p>
                </div>
                <div className="text-[10px] font-mono text-amber-accent bg-amber-950/20 py-2 px-3 rounded-lg border border-amber-500/10">
                  ₦12 Billion paid directly to farmers in 2025
                </div>
              </div>

              <div className="bg-deep-charcoal border border-gold-accent/20 p-6 rounded-2xl flex flex-col justify-between">
                <div>
                  <div className="w-12 h-12 rounded-xl bg-gold-accent/10 flex items-center justify-center border border-gold-accent/20 mb-6">
                    <ShieldCheck className="text-gold-accent" size={24} />
                  </div>
                  <h3 className="font-display font-bold text-lg text-white mb-3">3. Responsible Drinking</h3>
                  <p className="text-xs text-soft-gray leading-relaxed mb-6">
                    We host the national "Wrong Side of the Road" campaigns, educating thousands of high-traffic drivers on the hazards of alcohol abuse. Our premium non-alcoholic option, Malta Guinness, serves as an active catalyst.
                  </p>
                </div>
                <div className="text-[10px] font-mono text-gold-accent bg-amber-950/20 py-2 px-3 rounded-lg border border-gold-accent/10">
                  Educated over 2.5 Million citizens
                </div>
              </div>

            </div>

            {/* INTERACTIVE CALCULATION BOARD */}
            <div className="bg-gradient-to-r from-stone-900 to-black border border-white/5 p-8 rounded-3xl mb-16">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                
                <div className="lg:col-span-7">
                  <span className="font-mono text-xs text-emerald-accent uppercase tracking-widest block mb-1">Interactive Simulation Tool</span>
                  <h3 className="font-display font-bold text-2xl text-white mb-4">Calculate Agricultural Impact</h3>
                  <p className="text-xs text-zinc-400 leading-relaxed mb-6">
                    Draughting water to local communities not only ensures hygiene but scales internal agricultural outputs. Shift the metric slider below to see how our Water For Life borehole program catalyzes the surrounding Nigerian sorghum farms.
                  </p>

                  <div className="mb-6">
                    <label className="text-xs font-mono text-zinc-400 flex justify-between mb-2">
                      <span>BOREHOLES OR MINI-WATER UTILITIES COMMISSIONED</span>
                      <span className="text-emerald-accent font-bold">{customWaterMetric} Community Projects</span>
                    </label>
                    <input 
                      type="range" 
                      min="5" 
                      max="50" 
                      value={customWaterMetric} 
                      onChange={(e) => setCustomWaterMetric(Number(e.target.value))} 
                      className="w-full h-1 bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-emerald-500"
                    />
                  </div>
                </div>

                <div className="lg:col-span-5 bg-black/60 p-6 rounded-2xl border border-white/5">
                  <span className="text-[10px] text-zinc-500 font-mono uppercase block mb-3">Simulated ESG Outcomes:</span>
                  <div className="space-y-4">
                    <div>
                      <span className="text-[11px] text-zinc-400 block font-mono">CLEAN WATER BENEFICIARY REACH</span>
                      <span className="text-2xl font-display font-extrabold text-white">{customWaterMetric * 15000} Citizens</span>
                    </div>
                    <div>
                      <span className="text-[11px] text-zinc-400 block font-mono">ESTIMATED WATER RESTORED IN BASINS</span>
                      <span className="text-xl font-display font-bold text-emerald-accent">{customWaterMetric * 1.5} Million Liters</span>
                    </div>
                    <div>
                      <span className="text-[11px] text-zinc-400 block font-mono">MICRO-FARM CROP SUSTAINABILITY</span>
                      <span className="text-xs text-white">Up to <strong className="text-emerald-accent">+{customWaterMetric * 2.5}%</strong> production yields in Enugu state due to irrigated sorghum fields.</span>
                    </div>
                  </div>
                </div>

              </div>
            </div>

            {/* BIO-GAS RECYCLING DETAIL */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center bg-deep-charcoal border border-white/5 rounded-3xl p-8">
              <div>
                <span className="text-xs text-amber-500 font-mono tracking-widest uppercase block mb-2">Zero-Waste-To-Landfill Engineering</span>
                <h3 className="font-display font-bold text-2xl text-cream-white mb-4">Circular Packaging Solutions</h3>
                <p className="text-xs text-soft-gray leading-relaxed mb-4">
                  Did you know? Up to <strong className="text-white">95% of our beverage containers</strong> are fully returned glass bottles. Our reverse distribution network operates dynamically across every Nigerian state, rewarding wholesale networks who recycle.
                </p>
                <p className="text-xs text-soft-gray leading-relaxed">
                  Additionally, our spent grain from industrial brewing mash filters are dried and repackaged as organic animal feeds, creating zero landfill impact at Ikeja.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4 shrink-0">
                <div className="p-4 bg-black/40 rounded-xl border border-white/5">
                  <span className="text-2xl font-display font-extrabold text-white">95%</span>
                  <p className="text-[10px] text-zinc-500 font-mono uppercase">Reusable Glass Bottle Circle</p>
                </div>
                <div className="p-4 bg-black/40 rounded-xl border border-white/5">
                  <span className="text-2xl font-display font-extrabold text-white">40%</span>
                  <p className="text-[10px] text-zinc-500 font-mono uppercase">CO₂ Cut at Benin Biomass Plant</p>
                </div>
                <div className="p-4 bg-black/40 rounded-xl border border-white/5">
                  <span className="text-2xl font-display font-extrabold text-emerald-accent">Zero</span>
                  <p className="text-[10px] text-zinc-500 font-mono uppercase">Waste-to-Landfill at Ikeja</p>
                </div>
                <div className="p-4 bg-black/40 rounded-xl border border-white/5">
                  <span className="text-2xl font-display font-extrabold text-white">100%</span>
                  <p className="text-[10px] text-zinc-500 font-mono uppercase">Diageo Code Compliance</p>
                </div>
              </div>
            </div>

          </section>
        )}

        {/* ==================== SCREEN: INVESTOR HUB ==================== */}
        {currentTab === "investors" && (
          <section className="max-w-7xl mx-auto px-4 py-12 md:px-8">
            
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-baseline mb-12">
              <div className="lg:col-span-8">
                <span className="font-mono text-xs text-gold-accent uppercase tracking-widest block mb-2">
                  NIGERIAN EXCHANGE LISTING (NGX: GUINNESS)
                </span>
                <h1 className="font-display font-extrabold text-4xl md:text-5xl text-white mb-4">
                  Shareholder Relations & Capital Hub
                </h1>
                <p className="text-soft-gray text-sm md:text-base leading-relaxed">
                  We are committed to delivering long-term, sustainable capital appreciation. Review active stock indexes, corporate governance ethical compliance logs, and download audited annual reports.
                </p>
              </div>

              <div className="lg:col-span-4 bg-deep-charcoal p-6 rounded-2xl border border-gold-accent/20 w-full">
                <div className="flex justify-between items-center mb-2">
                  <span className="font-mono text-xs uppercase text-zinc-500">Live NGX Ticker</span>
                  <span className="px-2 py-0.5 bg-emerald-950 text-emerald-400 text-[9px] font-mono rounded">GUINNESS</span>
                </div>
                <div className="flex items-baseline gap-2">
                  <span className="text-3xl font-display font-extrabold text-white">₦{stockPrice}</span>
                  <span className={`text-xs ml-1 font-mono font-bold ${stockChange >= 0 ? "text-emerald-accent" : "text-amber-accent"}`}>
                    {stockChange >= 0 ? "▲ +" : "▼ "}{stockChange}%
                  </span>
                </div>
                <span className="text-[9px] text-zinc-500 font-mono block mt-1">Simulated 8s Lag • Currency is Nigerian Naira</span>
              </div>
            </div>

            {/* KEY FINANCIAL RATIOS MAPS */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
              <div className="p-6 bg-deep-charcoal border border-white/5 rounded-2xl">
                <span className="text-[10px] text-zinc-500 font-mono uppercase block mb-1">TOTAL ASSETS</span>
                <span className="text-xl md:text-2xl font-display font-bold text-white">₦162.4 Billion</span>
                <p className="text-[9px] text-emerald-accent mt-1">Steady Capital Growth</p>
              </div>

              <div className="p-6 bg-deep-charcoal border border-white/5 rounded-2xl">
                <span className="text-[10px] text-zinc-500 font-mono uppercase block mb-1">Q3 2025 REVENUE</span>
                <span className="text-xl md:text-2xl font-display font-bold text-white">₦228.3 Billion</span>
                <p className="text-[9px] text-emerald-accent mt-1">▲ +12% YoY Performance</p>
              </div>

              <div className="p-6 bg-deep-charcoal border border-white/5 rounded-2xl">
                <span className="text-[10px] text-zinc-500 font-mono uppercase block mb-1">DIVIDEND DECLARED</span>
                <span className="text-xl md:text-2xl font-display font-bold text-gold-accent">₦3.45 / share</span>
                <p className="text-[9px] text-zinc-500 mt-1">Subject to Shareholder Approval</p>
              </div>

              <div className="p-6 bg-deep-charcoal border border-white/5 rounded-2xl">
                <span className="text-[10px] text-zinc-500 font-mono uppercase block mb-1">BOARD INDEPENDENCY</span>
                <span className="text-xl md:text-2xl font-display font-bold text-white">75% Independent</span>
                <p className="text-[9px] text-emerald-accent mt-1">Premium Governance Compliance</p>
              </div>
            </div>

            {/* ARCHIVE DOWNLOADS MODULE */}
            <div className="bg-deep-charcoal border border-white/5 rounded-3xl p-6 md:p-8">
              <div className="flex flex-col sm:flex-row items-baseline justify-between mb-8 border-b border-white/5 pb-4">
                <div>
                  <h3 className="font-display font-bold text-xl text-white">Download Audited Financial Records</h3>
                  <p className="text-xs text-zinc-500 mt-1">Uncompromising transparency for funds managers and retail stakeholders.</p>
                </div>
                <span className="text-[10px] font-mono text-zinc-500 uppercase mt-2 sm:mt-0">SEC & NGX Filing Regulations</span>
              </div>

              <div className="space-y-3.5">
                {FINANCIAL_REPORTS.map((report) => (
                  <div key={report.id} className="p-4 bg-black/60 hover:bg-stone-900 border border-white/5 rounded-xl flex items-center justify-between gap-4 transition-all group">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded bg-gold-accent/10 flex items-center justify-center shrink-0 border border-gold-accent/20">
                        <FileText size={18} className="text-gold-accent" />
                      </div>
                      <div>
                        <span className="text-[10px] bg-neutral-900 border border-white/10 px-1.5 py-0.5 font-mono text-gold-accent uppercase rounded">
                          {report.year} filing
                        </span>
                        <h4 className="font-display font-bold text-xs md:text-sm text-white mt-1 group-hover:text-gold-accent transition-colors">
                          {report.title}
                        </h4>
                      </div>
                    </div>

                    <div className="flex items-center gap-4">
                      <span className="hidden sm:inline font-mono text-[10px] text-zinc-500">
                        {report.size}
                      </span>
                      <button
                        onClick={() => alert(`Your download for '${report.title}' has been successfully logged. For security audits, files are delivered directly to authorized email requests: investor.relations@diageo.com`)}
                        className="py-1.5 px-3 bg-neutral-900 group-hover:bg-gold-accent group-hover:text-black border border-white/10 text-xs font-mono rounded text-soft-gray transition-all flex items-center gap-1 shrink-0"
                      >
                        <Download size={12} />
                        <span className="hidden md:inline">Download PDF</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </section>
        )}

        {/* ==================== SCREEN: CAREERS PORTAL ==================== */}
        {currentTab === "careers" && (
          <section className="max-w-7xl mx-auto px-4 py-12 md:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-16">
              
              <div className="lg:col-span-7">
                <span className="font-mono text-xs text-gold-accent uppercase tracking-widest block mb-2">
                  PEOPLE & WORKSPACE IN NIGERIA
                </span>
                <h1 className="font-display font-extrabold text-4xl md:text-5xl text-white mb-6">
                  Forge Premium Paths With Us
                </h1>
                <p className="text-soft-gray text-sm md:text-base leading-relaxed mb-6">
                  We recruit the boldest minds. Across our engineering operations in Oba Akran (Ikeja), our supply chains, our digital brand hubs in Lagos, or regional distribution networks.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="p-4 bg-deep-charcoal border-l-4 border-gold-accent rounded-r-xl">
                    <span className="font-display font-bold text-sm text-white block">Continuous Coaching</span>
                    <p className="text-xs text-zinc-500 mt-1">Multi-level mentorship frameworks directly synced with Diageo’s talent databases in Dublin and London.</p>
                  </div>
                  <div className="p-4 bg-deep-charcoal border-l-4 border-emerald-accent rounded-r-xl">
                    <span className="font-display font-bold text-sm text-white block">Inclusion & Belonging</span>
                    <p className="text-xs text-zinc-500 mt-1">Recognized as West Africa's leading employer championing female mechatronics and operations leaders.</p>
                  </div>
                </div>
              </div>

              {/* Recruitment testimonial card layout */}
              <div className="lg:col-span-5 bg-deep-charcoal border border-gold-accent/20 rounded-3xl p-8 relative shadow-xl">
                <span className="text-2xl block mb-2">🌸</span>
                <blockquote className="text-xs italic text-stone-200 leading-relaxed mb-6 font-sans">
                  "Starting as a Graduate Brewer Trainee in Benin city, I was entrusted with the SCADA PLC overhaul within months. Today, under the senior Diageo talent rotation, I lead the automation process lines. Guinness Nigeria is an intense, rewarding ecosystem."
                </blockquote>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gold-accent/10 border border-gold-accent/30 flex items-center justify-center font-display text-sm text-gold-accent font-bold">
                    FO
                  </div>
                  <div>
                    <strong className="text-xs text-white block">Funmi Ojo-Oloyede</strong>
                    <span className="text-[10px] text-zinc-500 font-mono uppercase">Lead Automation Engineer, Ikeja</span>
                  </div>
                </div>
              </div>

            </div>

            {/* OPEN HOUSES / CURRENT OPEN POSITIONS */}
            <div className="mb-16">
              <div className="flex justify-between items-baseline mb-8 border-b border-white/5 pb-4">
                <div>
                  <h3 className="font-display font-bold text-2xl text-white">Current Open Roles</h3>
                  <p className="text-xs text-zinc-500 mt-1">Explore our high-level career specifications in corporate relations, mechatronics, and supply chain.</p>
                </div>
                <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest font-bold">4 active openings</span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {CAREERS_DATA.map((job) => (
                  <div key={job.id} className="p-6 bg-deep-charcoal border border-white/5 hover:border-gold-accent/40 rounded-2xl flex flex-col justify-between transition-all group">
                    <div>
                      <div className="flex items-center justify-between mb-4">
                        <span className="px-2 py-0.5 bg-black border border-white/5 text-[9px] font-mono uppercase text-gold-accent rounded">
                          {job.department}
                        </span>
                        <span className="text-[9px] font-mono text-zinc-500">{job.location}</span>
                      </div>

                      <h4 className="font-display font-bold text-base text-white group-hover:text-gold-accent transition-colors">
                        {job.title}
                      </h4>
                      <span className="text-[10px] text-zinc-400 font-mono uppercase tracking-wider block mt-1.5 mb-4">{job.type}</span>

                      <p className="text-xs text-stone-300 leading-relaxed mb-6 line-clamp-3">
                        {job.description}
                      </p>

                      <div className="mb-6 space-y-2">
                        <span className="text-[10px] font-mono text-zinc-500 block uppercase font-bold">Primary Scope Requirements:</span>
                        <ul className="space-y-1 text-[11px] text-zinc-400">
                          {job.requirements.slice(0, 2).map((req, idx) => (
                            <li key={idx} className="flex items-start gap-1">
                              <span className="text-gold-accent shrink-0">&#8226;</span>
                              <span>{req}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <button
                      onClick={() => {
                        setSelectedJob(job);
                        setCareerResult(null);
                        setCareerForm({
                          fullName: "",
                          email: "",
                          experience: "3-5 Years",
                          linkedin: "",
                          coverletter: ""
                        });
                      }}
                      className="w-full py-2.5 bg-neutral-900 hover:bg-gold-accent hover:text-black border border-white/10 hover:border-transparent text-xs font-mono uppercase tracking-wider text-cream-white rounded-lg transition-all"
                    >
                      Apply For Role
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* APPLICATION MODAL DRAWER OVERLAY */}
            <AnimatePresence>
              {selectedJob && (
                <motion.div
                  id="career-app-modal"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md"
                >
                  <motion.div
                    initial={{ scale: 0.95 }}
                    animate={{ scale: 1 }}
                    exit={{ scale: 0.95 }}
                    className="max-w-xl w-full bg-deep-charcoal border border-gold-accent/30 p-8 rounded-2xl shadow-2xl max-h-[90vh] overflow-y-auto"
                  >
                    <div className="flex justify-between items-start mb-6">
                      <div>
                        <span className="text-[10px] uppercase font-mono text-gold-accent">{selectedJob.department}</span>
                        <h3 className="font-display font-bold text-xl text-white mt-1">{selectedJob.title}</h3>
                        <span className="text-[10px] text-zinc-500 font-mono uppercase block mt-1">{selectedJob.location} • {selectedJob.type}</span>
                      </div>
                      <button
                        onClick={() => setSelectedJob(null)}
                        className="p-1 px-2.5 bg-black/40 text-soft-gray hover:text-white rounded-md text-xs font-mono uppercase border border-white/10"
                      >
                        Close
                      </button>
                    </div>

                    {!careerResult ? (
                      <form onSubmit={handleCareerSubmit} className="space-y-4">
                        <div>
                          <label className="text-xs font-mono text-zinc-400 block mb-1">FULL NAME *</label>
                          <input 
                            type="text"
                            required
                            placeholder="Adebayo Chukwu"
                            value={careerForm.fullName}
                            onChange={(e) => setCareerForm({ ...careerForm, fullName: e.target.value })}
                            className="w-full p-2.5 bg-black border border-white/10 rounded-lg text-xs font-sans text-white focus:border-gold-accent outline-none"
                          />
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div>
                            <label className="text-xs font-mono text-zinc-400 block mb-1">EMAIL ADDRESS *</label>
                            <input 
                              type="email"
                              required
                              placeholder="adebayo@gmail.com"
                              value={careerForm.email}
                              onChange={(e) => setCareerForm({ ...careerForm, email: e.target.value })}
                              className="w-full p-2.5 bg-black border border-white/10 rounded-lg text-xs font-sans text-white focus:border-gold-accent outline-none"
                            />
                          </div>
                          <div>
                            <label className="text-xs font-mono text-zinc-400 block mb-1">RELEVANT EXPERIENCE</label>
                            <select 
                              value={careerForm.experience}
                              onChange={(e) => setCareerForm({ ...careerForm, experience: e.target.value })}
                              className="w-full p-2.5 bg-black border border-white/10 rounded-lg text-xs font-sans text-white focus:border-gold-accent outline-none"
                            >
                              <option value="entry">0-2 Years (Graduate trainee)</option>
                              <option value="mid">3-5 Years</option>
                              <option value="senior">5+ Years (Lead / Director)</option>
                            </select>
                          </div>
                        </div>

                        <div>
                          <label className="text-xs font-mono text-zinc-400 block mb-1">LINKEDIN URL / PORTFOLIO LINK</label>
                          <input 
                            type="url"
                            placeholder="https://linkedin.com/in/adebayochukwu"
                            value={careerForm.linkedin}
                            onChange={(e) => setCareerForm({ ...careerForm, linkedin: e.target.value })}
                            className="w-full p-2.5 bg-black border border-white/10 rounded-lg text-xs font-sans text-white focus:border-gold-accent outline-none"
                          />
                        </div>

                        <div>
                          <label className="text-xs font-mono text-zinc-400 block mb-1">COVER LETTER / HIGHLIGHT STATEMENT</label>
                          <textarea 
                            rows={3}
                            placeholder="Describe how your profile fits Diageo's high-performance goals."
                            value={careerForm.coverletter}
                            onChange={(e) => setCareerForm({ ...careerForm, coverletter: e.target.value })}
                            className="w-full p-2.5 bg-black border border-white/10 rounded-lg text-xs font-sans text-white focus:border-gold-accent outline-none"
                          ></textarea>
                        </div>

                        <button
                          type="submit"
                          disabled={careerSubmitting}
                          className="w-full py-3 bg-gold-accent hover:bg-gold-hover disabled:bg-zinc-800 text-black font-display font-bold text-xs uppercase tracking-widest rounded-lg transition-all mt-4"
                        >
                          {careerSubmitting ? "Ingesting Application..." : "Submit Formal Profile File"}
                        </button>
                      </form>
                    ) : (
                      <div className="text-center py-8 space-y-4 bg-black/40 border border-gold-accent/20 rounded-xl p-4">
                        <span className="text-3xl block">🏆</span>
                        <h4 className="font-display font-bold text-lg text-white">Application Successfully Submitted</h4>
                        <p className="text-xs text-soft-gray max-w-sm mx-auto leading-relaxed">
                          {careerResult.message}
                        </p>
                        <div className="inline-block px-4 py-2 bg-neutral-900 border border-white/10 rounded-md font-mono text-[10px] text-gold-accent">
                          SYSTEM REFERENCE ID: {careerResult.applicantId}
                        </div>
                        <button
                          onClick={() => {
                            setSelectedJob(null);
                            setCareerResult(null);
                          }}
                          className="w-full py-2 bg-white/5 hover:bg-white/10 text-xs font-mono uppercase tracking-wider text-cream-white rounded-lg mt-4 block"
                        >
                          Finish Application Entry
                        </button>
                      </div>
                    )}
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>

          </section>
        )}

        {/* ==================== SCREEN: DISTRIBUTORS & CONTACT ==================== */}
        {currentTab === "partnership" && (
          <section className="max-w-7xl mx-auto px-4 py-12 md:px-8">
            
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-16">
              
              {/* Left Column: Contact details and simulated map endpoints */}
              <div className="lg:col-span-5">
                <span className="font-mono text-xs text-gold-accent uppercase tracking-widest block mb-2">
                  AUTHORIZED REVENUE NETWORKS
                </span>
                <h1 className="font-display font-extrabold text-4xl text-white mb-6 tracking-tight">
                  Commercial Partnerships
                </h1>
                <p className="text-soft-gray text-xs md:text-sm leading-relaxed mb-8">
                  We secure a massive logistics footprint. To keep our high-velocity inventory of Foreign Extra Stout and Malta Guinness available everywhere, we partner with fully licensed logistics distributors in 36 states.
                </p>

                {/* Office locations list with interactive numbers */}
                <div className="space-y-4 mb-8">
                  <div className="p-4 bg-deep-charcoal border border-white/5 rounded-xl">
                    <span className="text-[10px] font-mono text-gold-accent uppercase block">Lagos Head Office</span>
                    <strong className="text-sm text-white block mt-0.5">24, Oba Akran Avenue, Ikeja, Lagos</strong>
                    <span className="text-xs text-zinc-500 font-mono block mt-1">Tel: +234 (1) 270 9100</span>
                  </div>

                  <div className="p-4 bg-deep-charcoal border border-white/5 rounded-xl">
                    <span className="text-[10px] font-mono text-gold-accent uppercase block">Benin Town Brewery</span>
                    <strong className="text-sm text-white block mt-0.5">Ikpoba Hill, Benin City, Edo State</strong>
                    <span className="text-xs text-zinc-500 font-mono block mt-1">Operational SCADA Center</span>
                  </div>

                  <div className="p-4 bg-deep-charcoal border border-white/5 rounded-xl">
                    <span className="text-[10px] font-mono text-gold-accent uppercase block">Regional Inquiries</span>
                    <strong className="text-sm text-white block mt-0.5">Customer Support Helpline</strong>
                    <span className="text-xs text-zinc-500 font-mono block mt-1">Tel: 0800-GUINNESS (0800-48466377)</span>
                  </div>
                </div>

                {/* Simulated SVG Interactive Logistics Map of Nigeria */}
                <div className="bg-deep-charcoal/80 border border-white/10 rounded-2xl p-6 shadow-md">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-[10px] font-mono text-zinc-500 uppercase">NATIONAL FREIGHT NETWORK (SIMULATION)</span>
                    <span className="w-2 h-2 rounded-full bg-emerald-accent animate-ping"></span>
                  </div>
                  {/* Nigeria layout vector placeholder */}
                  <div className="h-44 bg-black/40 border border-zinc-800 rounded-xl relative flex items-center justify-center p-4">
                    <ActivityOverlay />
                    <span className="text-cream-white text-xs font-mono font-bold select-none absolute top-4 left-4 z-10 text-gold-accent">GN Freight Matrix</span>
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 border border-gold-accent/10 rounded-full flex items-center justify-center pointer-events-none">
                      <div className="w-20 h-20 border border-gold-accent/20 rounded-full animate-pulse"></div>
                    </div>
                    {/* Active city markers */}
                    <span className="absolute top-1/3 left-[45%] text-[9px] font-mono text-white bg-black/80 px-1.5 py-0.5 rounded border border-white/10">● Lagos Operations</span>
                    <span className="absolute bottom-1/3 right-[30%] text-[9px] font-mono text-white bg-black/80 px-1.5 py-0.5 rounded border border-white/10">● Benin Brewery</span>
                  </div>
                </div>

              </div>

              {/* Right Column: High-End Distributor Proposal Submission Form */}
              <div className="lg:col-span-7 bg-deep-charcoal border border-gold-accent/20 p-8 rounded-2xl shadow-xl">
                <span className="font-mono text-xs text-gold-accent uppercase tracking-widest block mb-1">Authorized Wholesalers Portal</span>
                <h3 className="font-display font-bold text-2xl text-white mb-6">Partner Inquiry Form</h3>
                
                {!partnerResult ? (
                  <form onSubmit={handlePartnerSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="text-xs font-mono text-zinc-400 block mb-1">PROPOSAL CONTACT FULL NAME *</label>
                        <input 
                          type="text"
                          required
                          value={partnerForm.fullName}
                          onChange={(e) => setPartnerForm({ ...partnerForm, fullName: e.target.value })}
                          placeholder="Chief Emeka Johnson"
                          className="w-full p-3 bg-black border border-white/10 rounded-lg text-xs font-sans text-white focus:border-gold-accent outline-none"
                        />
                      </div>

                      <div>
                        <label className="text-xs font-mono text-zinc-400 block mb-1">CORPORATE ENTITY EMAIL *</label>
                        <input 
                          type="email"
                          required
                          value={partnerForm.email}
                          onChange={(e) => setPartnerForm({ ...partnerForm, email: e.target.value })}
                          placeholder="emeka@johnsonbeverages.com.ng"
                          className="w-full p-3 bg-black border border-white/10 rounded-lg text-xs font-sans text-white focus:border-gold-accent outline-none"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="text-xs font-mono text-zinc-400 block mb-1">OPERATIONAL MOBILE PHONE *</label>
                        <input 
                          type="tel"
                          required
                          value={partnerForm.phone}
                          onChange={(e) => setPartnerForm({ ...partnerForm, phone: e.target.value })}
                          placeholder="+234 (80) 555-0921"
                          className="w-full p-3 bg-black border border-white/10 rounded-lg text-xs font-sans text-white focus:border-gold-accent outline-none"
                        />
                      </div>

                      <div>
                        <label className="text-xs font-mono text-zinc-400 block mb-1">NIGERIAN STATE OF OPERATION COVERAGE</label>
                        <select 
                          value={partnerForm.state}
                          onChange={(e) => setPartnerForm({ ...partnerForm, state: e.target.value })}
                          className="w-full p-3 bg-black border border-white/10 rounded-lg text-xs font-sans text-cream-white focus:border-gold-accent outline-none"
                        >
                          <option value="Lagos">Lagos State (Ikeja Hub)</option>
                          <option value="Edo">Edo State (Benin Brewery Hub)</option>
                          <option value="FCT">Federal Capital Territory (Abuja)</option>
                          <option value="Kaduna">Kaduna State</option>
                          <option value="Enugu">Enugu State</option>
                          <option value="Rivers">Rivers State (Port Harcourt)</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="text-xs font-mono text-zinc-400 block mb-1">LIQUID INVESTMENT CAPACITY (₦)</label>
                      <select 
                        value={partnerForm.investmentCapacity}
                        onChange={(e) => setPartnerForm({ ...partnerForm, investmentCapacity: e.target.value })}
                        className="w-full p-3 bg-black border border-white/10 rounded-lg text-xs font-sans text-cream-white focus:border-gold-accent outline-none"
                      >
                        <option value="Tier 1">Tier 1 (₦50m+ Liquid Core Assets)</option>
                        <option value="Tier 2">Tier 2 (₦30m - ₦50m Liquid Assets)</option>
                        <option value="Tier 3">Tier 3 (₦10m - ₦30m Liquid Assets)</option>
                      </select>
                    </div>

                    <div>
                      <label className="text-xs font-mono text-zinc-400 block mb-1">EXPERIENCE STATEMENT & ROUTE-TO-MARKET LOGISTICS CAPACITY</label>
                      <textarea 
                        rows={4}
                        value={partnerForm.message}
                        onChange={(e) => setPartnerForm({ ...partnerForm, message: e.target.value })}
                        placeholder="Please elaborate on your active warehousing square-footage, distribution trucks fleet, and wholesale FMCG track records."
                        className="w-full p-3 bg-black border border-white/10 rounded-lg text-xs font-sans text-white focus:border-gold-accent outline-none"
                      ></textarea>
                    </div>

                    <button
                      type="submit"
                      disabled={partnerSubmitting}
                      className="w-full py-4 bg-gold-accent hover:bg-gold-hover text-black disabled:bg-zinc-800 font-display font-bold text-xs uppercase tracking-widest rounded-lg transition-all"
                    >
                      {partnerSubmitting ? "Submitting Proposal File..." : "Submit Proposal File for Commercial Audit"}
                    </button>
                  </form>
                ) : (
                  <div className="text-center py-10 space-y-4 bg-black/40 border border-gold-accent/20 rounded-xl p-6">
                    <span className="text-4xl block">⚜️</span>
                    <h4 className="font-display font-extrabold text-xl text-white">Proposal Ingested Successfully</h4>
                    <p className="text-xs text-soft-gray leading-relaxed max-w-md mx-auto">
                      {partnerResult.message}
                    </p>
                    <div className="inline-block p-2.5 bg-neutral-900 border border-white/10 rounded font-mono text-xs text-gold-accent uppercase">
                      Reference tracking code: {partnerResult.referenceCode}
                    </div>
                    <button
                      onClick={() => setPartnerResult(null)}
                      className="w-full py-2 bg-white/5 hover:bg-white/10 text-xs font-mono uppercase tracking-wider text-cream-white rounded-lg mt-6 block border border-white/5"
                    >
                      Submit Another Commercial Inquest
                    </button>
                  </div>
                )}
              </div>

            </div>

            {/* FREQUENTLY ASKED CORPORATE LAWS FAQS */}
            <div>
              <div className="text-center mb-10">
                <span className="font-mono text-xs text-gold-accent uppercase tracking-widest">Help Room Answers</span>
                <h3 className="font-display font-bold text-2xl text-cream-white mt-1">Frequently Inquired Information</h3>
              </div>

              <div className="max-w-4xl mx-auto space-y-4">
                {FAQ_DATA.map((faq) => (
                  <div key={faq.id} className="p-4 bg-deep-charcoal border border-white/5 rounded-xl">
                    <span className="px-2 py-0.5 bg-neutral-950 border border-white/10 text-[9px] font-mono text-gold-accent uppercase rounded">
                      {faq.category}
                    </span>
                    <h4 className="font-display font-bold text-base text-white mt-2 mb-1">{faq.question}</h4>
                    <p className="text-xs text-soft-gray leading-relaxed">{faq.answer}</p>
                  </div>
                ))}
              </div>
            </div>

          </section>
        )}

      </div>

      {/* FOOTER BAR FOR DIAGEO-LEVEL ACCREDITATIONS & DRINK responsibly warnings */}
      <footer className="bg-black border-t border-white/10 pt-16 pb-8 px-4 md:px-8 mt-24">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 mb-12">
          
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-2">
              <span className="text-gradient font-display text-2xl select-none text-gold-accent">⚜️</span>
              <div>
                <span className="font-display font-extrabold tracking-widest text-base block text-white">GUINNESS</span>
                <span className="text-[10px] font-mono tracking-[0.35em] text-gold-accent block -mt-1 uppercase">Nigeria PLC</span>
              </div>
            </div>
            
            <p className="text-[11px] text-zinc-500 leading-relaxed max-w-sm">
              Incorporated in Nigeria in 1950, Guinness Nigeria PLC is the supreme West African subsidiary of Diageo PLC. We operate precision brewing arrays with strict adherence to industrial food product safety boards.
            </p>

            <div className="text-[10px] text-amber-500 font-mono py-2 px-3 bg-amber-500/5 rounded-lg border border-amber-500/10 flex items-center gap-1">
              <span className="shrink-0">🔞</span>
              <span>UNDER-AGE DRINKING IS STRICTLY PROHIBITED. DRINK RESPONSIBLY.</span>
            </div>
          </div>

          <div className="lg:col-span-2">
            <h5 className="font-display font-semibold text-xs text-white uppercase tracking-wider mb-4">Corporate Portals</h5>
            <ul className="space-y-2 text-[11px] text-zinc-500 font-sans">
              <li><button onClick={() => setCurrentTab("home")} className="hover:text-gold-accent transition-colors">Heritage Home</button></li>
              <li><button onClick={() => setCurrentTab("brands")} className="hover:text-gold-accent transition-colors">Premium Brands</button></li>
              <li><button onClick={() => setCurrentTab("about")} className="hover:text-gold-accent transition-colors">Board & CEO Biographics</button></li>
              <li><button onClick={() => setCurrentTab("sustainability")} className="hover:text-gold-accent transition-colors">Society 2030 targets</button></li>
              <li><button onClick={() => setCurrentTab("investors")} className="hover:text-gold-accent transition-colors">NGX Shareholders Ticker</button></li>
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h5 className="font-display font-semibold text-xs text-white uppercase tracking-wider mb-4">Talent & Supply</h5>
            <ul className="space-y-2 text-[11px] text-zinc-500 font-sans">
              <li><button onClick={() => setCurrentTab("careers")} className="hover:text-gold-accent transition-colors">Mechatronics Positions</button></li>
              <li><button onClick={() => setCurrentTab("careers")} className="hover:text-gold-accent transition-colors">Join Graduate Breweries</button></li>
              <li><button onClick={() => setCurrentTab("partnership")} className="hover:text-gold-accent transition-colors">Distributor Licensing</button></li>
              <li><button onClick={() => setCurrentTab("partnership")} className="hover:text-gold-accent transition-colors">Retail Partnerships</button></li>
              <li><button onClick={() => setAiChatOpen(true)} className="hover:text-gold-accent transition-colors">Interactive AI Support</button></li>
            </ul>
          </div>

          <div className="lg:col-span-4">
            <h5 className="font-display font-semibold text-xs text-white uppercase tracking-wider mb-4">Newsletter Digest</h5>
            <p className="text-[11px] text-zinc-500 leading-relaxed mb-4">
              Enter your email below to subscribe to the official quarterly Diageo shareholder briefings.
            </p>
            <div className="flex gap-2">
              <input 
                type="email" 
                placeholder="news@diageotrust.com"
                className="flex-grow p-2.5 bg-stone-900 border border-white/10 rounded-lg text-xs font-sans text-white focus:border-gold-accent outline-none"
              />
              <button 
                onClick={() => alert("Successfully joined the shareholder newsletter ledger.")}
                className="px-4 bg-gold-accent hover:bg-gold-hover text-black transition-all rounded-lg text-xs font-display font-bold uppercase"
              >
                Join
              </button>
            </div>
            <p className="text-[9px] text-zinc-600 mt-2">By entering, you certify compliance with general cookie laws.</p>
          </div>

        </div>

        <div className="max-w-7xl mx-auto pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] text-zinc-600 font-mono">
          <div>
            &copy; {new Date().getFullYear()} Guinness Nigeria PLC. A Diageo Group Company. All rights trade reserved.
          </div>
          <div className="flex gap-4">
            <a href="https://www.diageo.com" target="_blank" rel="noreferrer" className="hover:text-gold-accent hover:underline">DIAGEO PORTAL</a>
            <a href="https://www.drinkiq.com" target="_blank" rel="noreferrer" className="hover:text-gold-accent hover:underline">DRINKIQ CO-REGULATION</a>
            <span>STRICT ACCESSIBILITY CONTRAST SECURED</span>
          </div>
        </div>
      </footer>

      {/* ==================== SCREEN: INTERACTIVE FLOATING AI ROOM CONSOLE ==================== */}
      <AnimatePresence>
        {aiChatOpen && (
          <motion.div
            id="ai-console-drawer"
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 100 }}
            className="fixed right-0 top-0 bottom-0 z-50 w-full sm:max-w-lg bg-deep-charcoal border-l border-gold-accent/20 flex flex-col justify-between shadow-2xl glass-panel-heavy"
          >
            
            {/* Header branding */}
            <div className="p-6 border-b border-white/5 bg-black flex justify-between items-center">
              <div className="flex items-center gap-2">
                <span className="text-gold-accent text-xl">⚜️</span>
                <div>
                  <h3 className="font-display font-extrabold text-sm text-white tracking-wide uppercase">AI Corporate Spokesperson</h3>
                  <span className="text-[9px] text-gold-accent font-mono tracking-widest block uppercase">Gemini Grounded Intelligence</span>
                </div>
              </div>
              <button
                onClick={() => setAiChatOpen(false)}
                className="p-1.5 px-3 bg-zinc-900 hover:bg-zinc-800 text-xs font-mono uppercase tracking-widest text-soft-gray rounded-md transition-all border border-white/10"
              >
                Exit Chat
              </button>
            </div>

            {/* Simulated scroll container */}
            <div className="flex-grow p-6 overflow-y-auto space-y-4 flex flex-col">
              
              {aiHistory.map((h, i) => (
                <div 
                  key={i} 
                  className={`max-w-[85%] p-4 rounded-xl text-xs leading-relaxed flex flex-col ${
                    h.role === "ai" 
                      ? "bg-stone-900/90 border border-gold-accent/25 text-cream-white self-start" 
                      : "bg-gold-accent text-black self-end font-semibold shadow-lg"
                  }`}
                >
                  <span className="text-[8px] font-mono uppercase tracking-wider mb-1 block opacity-50">
                    {h.role === "ai" ? "⚜️ spokesperson" : "user inquiry"}
                  </span>
                  
                  {/* Handle pre-formatted Markdown styling gracefully in code */}
                  <div className="space-y-1.5 font-sans">
                    {h.content.split("\n\n").map((para, pIdx) => {
                      if (para.startsWith("###")) {
                        return <h4 key={pIdx} className="font-display font-bold text-sm text-gold-accent pt-1">{para.replace("###", "")}</h4>;
                      }
                      if (para.startsWith("* ")) {
                        return (
                          <ul key={pIdx} className="list-disc pl-4 space-y-1">
                            {para.split("\n").map((li, lIdx) => (
                              <li key={lIdx}>{li.replace("* ", "")}</li>
                            ))}
                          </ul>
                        );
                      }
                      return <p key={pIdx}>{para}</p>;
                    })}
                  </div>
                </div>
              ))}

              {aiLoading && (
                <div className="flex items-center gap-2 text-[10px] font-mono text-gold-accent animate-pulse">
                  <div className="relative w-2 h-2 rounded-full bg-gold-accent">
                    <span className="absolute inset-0 rounded-full bg-gold-accent animate-ping"></span>
                  </div>
                  <span>Grounded LLM synthesising response...</span>
                </div>
              )}
            </div>

            {/* Bottom prompt suggestions and form input */}
            <div className="p-6 bg-black border-t border-white/5 space-y-4">
              
              <div className="space-y-2">
                <span className="text-[9px] text-zinc-500 font-mono uppercase tracking-wider block">Suggested Inquiries:</span>
                <div className="flex flex-wrap gap-1.5 max-h-24 overflow-y-auto">
                  {promptIdeas.map((idea, idx) => (
                    <button
                      key={idx}
                      onClick={() => setAiQuery(idea)}
                      className="text-[9px] font-mono text-soft-gray hover:text-white bg-zinc-900 border border-white/5 rounded px-2 py-0.5 text-left"
                    >
                      {idea}
                    </button>
                  ))}
                </div>
              </div>

              <form onSubmit={handleAISubmit} className="flex gap-2 relative">
                <input 
                  type="text"
                  required
                  value={aiQuery}
                  onChange={(e) => setAiQuery(e.target.value)}
                  placeholder="Inquire about history, stock price, local farmers..."
                  className="flex-grow p-3 bg-stone-900 border border-white/10 rounded-xl text-xs font-sans text-white focus:border-gold-accent outline-none pr-10"
                />
                <button
                  type="submit"
                  className="absolute right-2 top-1.5 p-1.5 text-gold-accent hover:text-white transition-colors"
                  title="Send"
                >
                  <Send size={16} />
                </button>
              </form>

              <div className="text-[9px] text-zinc-650 text-center font-mono uppercase">
                Grounded Knowledge Base • Diageo PLC Nigeria Chapter
              </div>
            </div>

          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}

// Decorative graphic animations to feel like premium Nike/Webflow experiences
function ActivityOverlay() {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-25">
      <div className="absolute w-[1px] h-full bg-gradient-to-b from-transparent via-gold-accent to-transparent left-1/4 animate-pulse duration-1000"></div>
      <div className="absolute w-[1px] h-full bg-gradient-to-b from-transparent via-emerald-accent to-transparent left-3/4 animate-pulse duration-3000"></div>
      <div className="absolute h-[1px] w-full bg-gradient-to-r from-transparent via-gold-accent/40 to-transparent top-1/2 animate-pulse duration-2000"></div>
    </div>
  );
}
