import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Copy, 
  Check, 
  ExternalLink, 
  Globe, 
  Coins, 
  Flame, 
  TrendingUp, 
  Layers, 
  Users, 
  ArrowRight, 
  Calculator, 
  ShieldCheck, 
  Twitter, 
  Send, 
  Menu, 
  X, 
  Sparkles, 
  PiggyBank, 
  Zap,
  ArrowRightLeft
} from 'lucide-react';
import { translationData } from './data';
import upepeLogo from './assets/images/upepe_logo_1782368041410.jpg';

export default function App() {
  const [lang, setLang] = useState<'en' | 'zh'>('en');
  const [copied, setCopied] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<'distribution' | 'narrative'>('distribution');
  
  // Calculator States
  const [dailyVolume, setDailyVolume] = useState<number>(100000); // Default $100k
  const [lpPercent, setLpPercent] = useState<number>(0.5); // Default 0.5%
  
  const content = translationData[lang];
  const contractAddress = "0xBE9142312E965C87e617dE48AAf1C0475C809747";

  const copyToClipboard = () => {
    navigator.clipboard.writeText(contractAddress);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // Calculator outputs based on tax logic
  // 1% of daily volume goes to LP holders, 1% of volume goes to LP reflow
  const dailyTotalDividends = dailyVolume * 0.01;
  const userDailyDividend = dailyTotalDividends * (lpPercent / 100);
  const userMonthlyDividend = userDailyDividend * 30;
  
  const dailyPoolReflow = dailyVolume * 0.01; // 1% reflows to deepen LP
  const dailyPermanentDeflation = dailyVolume * 0.005; // Equivalent deflationary support

  const handlePresetVolume = (vol: number) => {
    setDailyVolume(vol);
  };

  const handlePresetLp = (percent: number) => {
    setLpPercent(percent);
  };

  return (
    <div className="min-h-screen bg-[#FCFAF2] text-stone-800 font-sans selection:bg-amber-200 selection:text-amber-950 overflow-x-hidden">
      {/* Background Ornaments / Soft Amber Glows */}
      <div className="absolute top-0 left-0 w-full overflow-hidden pointer-events-none z-0">
        <div className="absolute -top-40 left-[10%] w-[500px] h-[500px] bg-amber-200/30 rounded-full blur-[120px]" />
        <div className="absolute top-[20%] right-[5%] w-[600px] h-[600px] bg-emerald-100/20 rounded-full blur-[140px]" />
        <div className="absolute top-[60%] left-[-10%] w-[600px] h-[600px] bg-orange-100/30 rounded-full blur-[150px]" />
      </div>

      {/* Copy Alert Toast */}
      <AnimatePresence>
        {copied && (
          <motion.div 
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            className="fixed bottom-6 right-6 z-50 flex items-center gap-3 bg-stone-900 text-amber-100 px-5 py-4 rounded-2xl shadow-xl border border-stone-800 backdrop-blur-md"
            id="copy-toast"
          >
            <div className="bg-emerald-500 text-stone-950 p-1.5 rounded-full">
              <Check className="w-4 h-4" />
            </div>
            <span className="font-medium text-sm">{content.copySuccess}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* HEADER */}
      <header className="sticky top-0 z-40 bg-[#FCFAF2]/80 backdrop-blur-md border-b border-amber-100/60 transition-all duration-300" id="main-header">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <motion.div 
              whileHover={{ rotate: 10, scale: 1.05 }}
              className="w-12 h-12 rounded-xl overflow-hidden border border-amber-200 shadow-md shadow-amber-900/5 bg-white flex items-center justify-center p-0.5"
            >
              <img 
                src={upepeLogo} 
                alt="UPEPE Logo" 
                className="w-full h-full object-cover rounded-lg"
                referrerPolicy="no-referrer"
              />
            </motion.div>
            <div className="flex flex-col">
              <span className="font-display font-bold text-xl tracking-tight text-amber-950 leading-none">UPEPE</span>
              <span className="text-[10px] font-semibold text-emerald-700 tracking-wider font-mono">BSC ECOSYSTEM</span>
            </div>
          </div>

          {/* Desktop Nav Links */}
          <nav className="hidden md:flex items-center gap-8 text-sm font-semibold text-stone-600">
            <a href="#about" className="hover:text-amber-600 transition-colors">{content.navAbout}</a>
            <a href="#tokenomics" className="hover:text-amber-600 transition-colors">{content.navTokenomics}</a>
            <a href="#tax" className="hover:text-amber-600 transition-colors">{content.navTax}</a>
            <a href="#calculator" className="hover:text-amber-600 transition-colors">{content.calcTitle}</a>
            <a href="#roadmap" className="hover:text-amber-600 transition-colors">{content.navRoadmap}</a>
            <a href="#community" className="hover:text-amber-600 transition-colors">{content.navCommunity}</a>
          </nav>

          {/* Action Area */}
          <div className="hidden md:flex items-center gap-4">
            {/* Language Switcher */}
            <div className="flex items-center bg-amber-100/50 rounded-xl p-1 border border-amber-200/50">
              <button 
                onClick={() => setLang('en')}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${lang === 'en' ? 'bg-amber-500 text-stone-950 shadow-sm' : 'text-stone-600 hover:text-stone-950'}`}
                id="lang-btn-en"
              >
                EN
              </button>
              <button 
                onClick={() => setLang('zh')}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${lang === 'zh' ? 'bg-amber-500 text-stone-950 shadow-sm' : 'text-stone-600 hover:text-stone-950'}`}
                id="lang-btn-zh"
              >
                中文
              </button>
            </div>

            {/* PancakeSwap CTA */}
            <motion.a 
              href="https://pancakeswap.finance"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="bg-amber-500 hover:bg-amber-600 text-stone-950 font-bold px-5 py-2.5 rounded-xl shadow-md shadow-amber-500/10 transition-all flex items-center gap-2 text-sm"
              id="header-buy-btn"
            >
              <Coins className="w-4 h-4" />
              <span>{lang === 'en' ? 'Trade' : '交易 UPEPE'}</span>
            </motion.a>
          </div>

          {/* Mobile Menu Trigger */}
          <div className="flex items-center gap-3 md:hidden">
            {/* Lang switcher on mobile header */}
            <button 
              onClick={() => setLang(lang === 'en' ? 'zh' : 'en')}
              className="flex items-center gap-1 bg-amber-100/80 px-2.5 py-1.5 rounded-xl border border-amber-200/50 text-xs font-bold text-stone-700"
              id="mobile-lang-btn"
            >
              <Globe className="w-3.5 h-3.5" />
              <span>{lang === 'en' ? '中文' : 'EN'}</span>
            </button>

            <button 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 bg-amber-100/40 rounded-xl border border-amber-200/40 text-stone-800"
              id="mobile-menu-trigger"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden bg-[#FCFAF2] border-t border-amber-100/80 overflow-hidden"
              id="mobile-nav"
            >
              <div className="px-4 pt-3 pb-6 space-y-3 flex flex-col font-semibold">
                <a 
                  href="#about" 
                  onClick={() => setMobileMenuOpen(false)}
                  className="px-3 py-2 rounded-xl hover:bg-amber-50 text-stone-700"
                >
                  {content.navAbout}
                </a>
                <a 
                  href="#tokenomics" 
                  onClick={() => setMobileMenuOpen(false)}
                  className="px-3 py-2 rounded-xl hover:bg-amber-50 text-stone-700"
                >
                  {content.navTokenomics}
                </a>
                <a 
                  href="#tax" 
                  onClick={() => setMobileMenuOpen(false)}
                  className="px-3 py-2 rounded-xl hover:bg-amber-50 text-stone-700"
                >
                  {content.navTax}
                </a>
                <a 
                  href="#calculator" 
                  onClick={() => setMobileMenuOpen(false)}
                  className="px-3 py-2 rounded-xl hover:bg-amber-50 text-stone-700"
                >
                  {content.calcTitle}
                </a>
                <a 
                  href="#roadmap" 
                  onClick={() => setMobileMenuOpen(false)}
                  className="px-3 py-2 rounded-xl hover:bg-amber-50 text-stone-700"
                >
                  {content.navRoadmap}
                </a>
                <a 
                  href="#community" 
                  onClick={() => setMobileMenuOpen(false)}
                  className="px-3 py-2 rounded-xl hover:bg-amber-50 text-stone-700"
                >
                  {content.navCommunity}
                </a>
                
                <div className="pt-3 border-t border-amber-100/60 flex flex-col gap-2">
                  <a 
                    href="https://pancakeswap.finance"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full text-center bg-amber-500 text-stone-950 py-3 rounded-xl font-bold flex items-center justify-center gap-2"
                  >
                    <Coins className="w-5 h-5" />
                    <span>{content.buyBtn}</span>
                  </a>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* HERO SECTION */}
      <section className="relative pt-8 pb-16 md:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10" id="hero">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Hero text side */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            {/* Sparkle Badge */}
            <div className="inline-flex items-center gap-2 bg-emerald-50 border border-emerald-200/60 px-4 py-2 rounded-full text-xs font-bold text-emerald-800 shadow-sm shadow-emerald-900/5 mx-auto lg:mx-0">
              <Sparkles className="w-4 h-4 text-amber-500 animate-pulse" />
              <span className="tracking-wide">UPEPE & JPEPE Protocol Synergy</span>
            </div>

            <h1 className="font-display font-bold text-4xl sm:text-5xl lg:text-6xl tracking-tight text-amber-950 leading-tight">
              {content.heroTitle}
            </h1>

            <p className="text-stone-600 text-base sm:text-lg max-w-2xl mx-auto lg:mx-0 leading-relaxed font-sans font-medium">
              {content.heroSubtitle}
            </p>

            {/* CONTRACT BOX */}
            <div className="max-w-xl mx-auto lg:mx-0 bg-white/90 backdrop-blur-md rounded-2xl p-5 border border-amber-100 shadow-xl shadow-amber-900/5">
              <span className="block text-xs font-bold tracking-wider text-amber-800 uppercase mb-2">
                {content.contractTitle}
              </span>
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                <div className="flex-1 bg-stone-50 border border-stone-200 px-4 py-3 rounded-xl font-mono text-xs sm:text-sm text-stone-700 font-bold select-all break-all flex items-center justify-center sm:justify-start">
                  {contractAddress}
                </div>
                <button 
                  onClick={copyToClipboard}
                  className="bg-amber-100 hover:bg-amber-200 border border-amber-200/60 hover:border-amber-300 text-amber-950 font-bold px-5 py-3 rounded-xl transition-all flex items-center justify-center gap-2 text-sm shadow-sm"
                  id="copy-address-btn"
                >
                  {copied ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4 text-amber-800" />}
                  <span>{content.copyBtn}</span>
                </button>
              </div>
            </div>

            {/* Primary Action Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
              <motion.a 
                href="https://pancakeswap.finance"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.03, y: -2 }}
                whileTap={{ scale: 0.98 }}
                className="w-full sm:w-auto bg-stone-900 hover:bg-stone-950 text-amber-100 font-bold px-8 py-4 rounded-xl shadow-lg shadow-stone-950/10 flex items-center justify-center gap-3 text-base transition-all border border-stone-800"
              >
                <Coins className="w-5 h-5 text-amber-400" />
                <span>{content.buyBtn}</span>
              </motion.a>
              <motion.a 
                href="https://t.me/UPEPE_JPEPE"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.03, y: -2 }}
                whileTap={{ scale: 0.98 }}
                className="w-full sm:w-auto bg-amber-100 hover:bg-amber-200 text-amber-950 font-bold px-8 py-4 rounded-xl flex items-center justify-center gap-3 text-base transition-all border border-amber-200"
              >
                <Send className="w-5 h-5 text-amber-600" />
                <span>{content.telegramBtn}</span>
              </motion.a>
            </div>
          </div>

          {/* Hero Image / Animated Brand Showcase */}
          <div className="lg:col-span-5 flex justify-center items-center">
            <div className="relative w-72 sm:w-96 h-72 sm:h-96">
              {/* Outer halo orbits */}
              <div className="absolute inset-0 bg-gradient-to-tr from-amber-400/20 to-emerald-400/20 rounded-full animate-spin [animation-duration:15s] blur-md" />
              <div className="absolute -inset-4 border border-dashed border-amber-300/40 rounded-full animate-spin [animation-duration:25s]" />
              <div className="absolute inset-8 border border-emerald-300/30 rounded-full" />
              
              {/* Main glowing container */}
              <motion.div 
                animate={{ y: [0, -10, 0] }}
                transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
                className="absolute inset-2 bg-white rounded-[40px] border-4 border-amber-200/80 shadow-2xl shadow-amber-900/10 flex items-center justify-center overflow-hidden p-3"
              >
                <img 
                  src={upepeLogo} 
                  alt="UPEPE Golden Frog Logo" 
                  className="w-full h-full object-cover rounded-[32px] select-none pointer-events-none"
                  referrerPolicy="no-referrer"
                />
              </motion.div>

              {/* Decorative tags */}
              <div className="absolute -bottom-2 -right-2 bg-amber-500 text-stone-950 text-xs font-bold px-4 py-2 rounded-2xl shadow-lg border border-amber-400 flex items-center gap-1.5">
                <Flame className="w-4 h-4 text-orange-950" />
                <span>24% Burned</span>
              </div>

              <div className="absolute -top-2 -left-2 bg-white text-emerald-800 text-xs font-bold px-4 py-2 rounded-2xl shadow-lg border border-emerald-100 flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                <span>LP Locked 100%</span>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* NARRATIVE SECTION */}
      <section className="py-16 bg-gradient-to-b from-transparent to-amber-50/50 relative border-t border-amber-100/50" id="about">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center space-y-4 mb-12">
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-amber-950">
              {content.narrativeTitle}
            </h2>
            <div className="w-16 h-1 bg-amber-400 mx-auto rounded-full" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
            
            {/* Visual concept of narrative */}
            <div className="lg:col-span-5 bg-white/80 border border-amber-100 p-8 rounded-3xl shadow-xl shadow-amber-900/5 flex flex-col justify-between">
              <div className="space-y-6">
                <span className="text-xs font-bold tracking-wider text-emerald-800 uppercase font-mono">ECO-PHILOSOPHY</span>
                <h3 className="font-display font-bold text-2xl text-stone-900 leading-snug">
                  {lang === 'en' ? 'Built on Liquidity Co-Creation & Self-Circulation' : '以流动性共建为底盘，实现真正的自循环'}
                </h3>
                <p className="text-stone-600 text-sm leading-relaxed">
                  {lang === 'en' 
                    ? "Instead of aiming for artificial high-slippage pumps and crash-and-burn hype cycles, UPEPE grows continuously from active, decentralized trading fees. The thicker the pool, the safer the foundation."
                    : "不同于传统依靠短期情绪操盘的项目，UPEPE的所有底盘都源自全网去中心化交易的自动化税收累计。交易不息，底池增厚不止。"}
                </p>
              </div>

              {/* Small graphic list of key values */}
              <div className="mt-8 pt-6 border-t border-amber-100/60 grid grid-cols-3 gap-2 text-center">
                <div className="p-3 bg-amber-50/50 rounded-xl">
                  <span className="block font-mono font-bold text-lg text-amber-600 leading-none">0%</span>
                  <span className="text-[10px] font-semibold text-stone-500">{lang === 'en' ? 'Private Allocation' : '团队预留'}</span>
                </div>
                <div className="p-3 bg-amber-50/50 rounded-xl">
                  <span className="block font-mono font-bold text-lg text-amber-600 leading-none">100%</span>
                  <span className="text-[10px] font-semibold text-stone-500">{lang === 'en' ? 'Decentralized' : '去中心化'}</span>
                </div>
                <div className="p-3 bg-amber-50/50 rounded-xl">
                  <span className="block font-mono font-bold text-lg text-emerald-700 leading-none">Dual</span>
                  <span className="text-[10px] font-semibold text-stone-500">{lang === 'en' ? 'Token Ecosystem' : '双币联动'}</span>
                </div>
              </div>
            </div>

            {/* Narrative detail panels */}
            <div className="lg:col-span-7 flex flex-col justify-center gap-6">
              <div className="bg-[#FAF6EC] border border-amber-200/40 p-6 sm:p-8 rounded-3xl relative overflow-hidden">
                <div className="absolute top-0 right-0 p-4 opacity-5">
                  <Coins className="w-32 h-32" />
                </div>
                <p className="text-stone-700 text-sm sm:text-base leading-relaxed font-sans font-medium whitespace-pre-line">
                  {content.narrativeP1}
                </p>
              </div>

              <div className="bg-emerald-50/40 border border-emerald-100 p-6 sm:p-8 rounded-3xl relative overflow-hidden">
                <div className="absolute top-0 right-0 p-4 opacity-5 text-emerald-700">
                  <Users className="w-32 h-32" />
                </div>
                <p className="text-stone-700 text-sm sm:text-base leading-relaxed font-sans font-medium whitespace-pre-line">
                  {content.narrativeP2}
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* TOKENOMICS SECTION */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" id="tokenomics">
        <div className="max-w-3xl mx-auto text-center space-y-4 mb-16">
          <span className="text-xs font-bold tracking-wider text-amber-800 uppercase font-mono bg-amber-100/60 px-3.5 py-1.5 rounded-full">
            {lang === 'en' ? 'SCARCITY & ALLOCATION' : '稀缺机制 & 代币分配'}
          </span>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-amber-950">
            {content.supplyTitle}
          </h2>
          <p className="text-stone-600 text-sm sm:text-base max-w-xl mx-auto">
            {content.supplySubtitle}
          </p>
          <div className="w-16 h-1 bg-amber-400 mx-auto rounded-full" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Allocation details cards */}
          <div className="lg:col-span-7 space-y-4">
            <div className="bg-white border border-amber-100 p-5 rounded-2xl shadow-md shadow-amber-900/5">
              <span className="text-sm font-bold text-amber-700 font-mono tracking-wide">{content.supplyTotal}</span>
            </div>

            {content.supplyItems.map((item, index) => (
              <div 
                key={index} 
                className="bg-white hover:bg-[#FCFAF2] transition-colors border border-stone-200/80 p-6 rounded-2xl flex items-start gap-5 shadow-sm relative group"
              >
                {/* Visual marker */}
                <div 
                  className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0 shadow-sm font-bold text-white font-mono text-sm"
                  style={{ backgroundColor: item.color }}
                >
                  {item.percent}
                </div>

                <div className="space-y-1">
                  <div className="flex items-center gap-3">
                    <h3 className="font-display font-bold text-lg text-stone-900">{item.title}</h3>
                    <span className="text-xs font-bold text-stone-500 font-mono bg-stone-100 px-2 py-0.5 rounded-md">{item.amount}</span>
                  </div>
                  <p className="text-stone-600 text-sm leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}

            <div className="p-5 bg-amber-50/50 border border-amber-200/50 rounded-2xl text-xs text-amber-900 font-medium">
              💡 {content.supplyNote}
            </div>
          </div>

          {/* Allocation visual infographic (Custom premium SVG layout) */}
          <div className="lg:col-span-5 flex flex-col items-center justify-center bg-white border border-amber-100/60 p-8 rounded-3xl shadow-xl shadow-amber-900/5">
            <span className="text-xs font-bold tracking-wider text-stone-500 uppercase mb-6 font-mono">{lang === 'en' ? 'ALLOCATION PIE' : '代币份额比例'}</span>
            
            <div className="relative w-64 h-64 flex items-center justify-center">
              {/* Premium custom SVG Donut Chart */}
              <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                {/* Category 1: JPEPE Ecosystem - 38.1% (Stroke-dasharray: 38.1 61.9, offset: 0) */}
                <circle
                  cx="50"
                  cy="50"
                  r="40"
                  fill="transparent"
                  stroke="#E2A13D"
                  strokeWidth="14"
                  strokeDasharray="38.1 61.9"
                  strokeDashoffset="0"
                  className="transition-all duration-500 hover:stroke-[16] cursor-pointer"
                />
                {/* Category 2: Burned - 23.8% (Stroke-dasharray: 23.8 76.2, offset: -38.1) */}
                <circle
                  cx="50"
                  cy="50"
                  r="40"
                  fill="transparent"
                  stroke="#D95D39"
                  strokeWidth="14"
                  strokeDasharray="23.8 76.2"
                  strokeDashoffset="-38.1"
                  className="transition-all duration-500 hover:stroke-[16] cursor-pointer"
                />
                {/* Category 3: Circulating - 38.1% (Stroke-dasharray: 38.1 61.9, offset: -61.9) */}
                <circle
                  cx="50"
                  cy="50"
                  r="40"
                  fill="transparent"
                  stroke="#1B4332"
                  strokeWidth="14"
                  strokeDasharray="38.1 61.9"
                  strokeDashoffset="-61.9"
                  className="transition-all duration-500 hover:stroke-[16] cursor-pointer"
                />
              </svg>

              {/* Center text of the donut */}
              <div className="absolute flex flex-col items-center justify-center text-center">
                <span className="font-mono font-bold text-2xl text-amber-950">21M</span>
                <span className="text-[10px] font-bold text-stone-500 uppercase tracking-wide">{lang === 'en' ? 'TOTAL SUPPLY' : '发行总量'}</span>
              </div>
            </div>

            {/* Custom Legend */}
            <div className="w-full grid grid-cols-3 gap-2 mt-8 text-center text-xs font-bold text-stone-600">
              <div className="flex flex-col items-center">
                <span className="w-3 h-3 rounded-full bg-[#E2A13D] mb-1.5" />
                <span>38.1%</span>
                <span className="text-[9px] text-stone-400 font-semibold">{lang === 'en' ? 'JPEPE' : '对接JPEPE'}</span>
              </div>
              <div className="flex flex-col items-center">
                <span className="w-3 h-3 rounded-full bg-[#D95D39] mb-1.5" />
                <span>23.8%</span>
                <span className="text-[9px] text-stone-400 font-semibold">{lang === 'en' ? 'Burn' : '永久销毁'}</span>
              </div>
              <div className="flex flex-col items-center">
                <span className="w-3 h-3 rounded-full bg-[#1B4332] mb-1.5" />
                <span>38.1%</span>
                <span className="text-[9px] text-stone-400 font-semibold">{lang === 'en' ? 'Circulation' : '流通'}</span>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* TAX MECHANISMS */}
      <section className="py-20 bg-gradient-to-b from-amber-50/50 to-transparent border-t border-b border-amber-100/50" id="tax">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center space-y-4 mb-16">
            <span className="text-xs font-bold tracking-wider text-emerald-800 uppercase font-mono bg-emerald-50 px-3.5 py-1.5 rounded-full">
              {lang === 'en' ? 'CHAIN REFLOW & DIVIDENDS' : '链上回流 & 社区分红'}
            </span>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-amber-950">
              {content.taxTitle}
            </h2>
            <p className="text-stone-600 text-sm sm:text-base max-w-2xl mx-auto">
              {content.taxSubtitle}
            </p>
            <div className="w-16 h-1 bg-amber-400 mx-auto rounded-full" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {content.taxItems.map((tax, idx) => (
              <div 
                key={idx}
                className="bg-white border border-amber-100 rounded-3xl p-6 sm:p-8 shadow-lg shadow-amber-900/5 flex flex-col justify-between relative overflow-hidden group"
              >
                {/* Decorative background number */}
                <div className="absolute top-2 right-4 font-mono font-black text-6xl text-amber-500/5 select-none leading-none group-hover:scale-110 transition-transform">
                  0{idx+1}
                </div>

                <div className="space-y-6">
                  <div className="flex items-center justify-between border-b border-stone-100 pb-4">
                    <h3 className="font-display font-bold text-xl text-stone-900">{tax.title}</h3>
                    <div className="bg-amber-500 text-stone-950 font-mono font-extrabold text-lg px-3 py-1 rounded-xl">
                      {tax.rate}
                    </div>
                  </div>

                  {/* Flow chart layout inside card */}
                  <div className="space-y-4">
                    {/* Part 1: Reflow */}
                    <div className="flex items-start gap-3">
                      <div className="w-6 h-6 rounded-lg bg-amber-100 text-amber-800 flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">
                        LP
                      </div>
                      <div className="space-y-0.5">
                        <span className="block font-bold text-sm text-stone-800">{tax.sub1}</span>
                        <span className="block text-xs text-stone-500 leading-normal">{tax.sub1Desc}</span>
                      </div>
                    </div>

                    {/* Arrow/connector */}
                    <div className="w-6 flex justify-center py-0.5">
                      <div className="w-[1.5px] h-3 bg-dashed bg-stone-300" />
                    </div>

                    {/* Part 2: Dividends */}
                    <div className="flex items-start gap-3">
                      <div className="w-6 h-6 rounded-lg bg-emerald-50 text-emerald-800 flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">
                        Div
                      </div>
                      <div className="space-y-0.5">
                        <span className="block font-bold text-sm text-stone-800">{tax.sub2}</span>
                        <span className="block text-xs text-stone-500 leading-normal">{tax.sub2Desc}</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-8 pt-4 border-t border-stone-100 flex items-center gap-2 text-xs font-bold text-amber-800">
                  <ArrowRightLeft className="w-4 h-4 text-amber-500 animate-pulse" />
                  <span>100% Retained for Community</span>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 text-center">
            <span className="inline-block text-stone-500 text-xs sm:text-sm font-semibold max-w-lg">
              ℹ️ {content.taxNote}
            </span>
          </div>
        </div>
      </section>

      {/* LP BENEFITS SECTION */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center space-y-4 mb-16">
          <span className="text-xs font-bold tracking-wider text-amber-800 uppercase font-mono bg-amber-100/60 px-3.5 py-1.5 rounded-full">
            {lang === 'en' ? 'FOUR CORE PRIVILEGES' : 'LP持有者四大权益'}
          </span>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-amber-950">
            {content.benefitsTitle}
          </h2>
          <p className="text-stone-600 text-sm sm:text-base max-w-2xl mx-auto">
            {content.benefitsSubtitle}
          </p>
          <div className="w-16 h-1 bg-amber-400 mx-auto rounded-full" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {content.benefitsItems.map((benefit, i) => (
            <motion.div 
              key={i}
              whileHover={{ y: -5 }}
              className="bg-white hover:bg-[#FAF8F0] transition-colors border border-amber-100/80 rounded-3xl p-6 shadow-md shadow-amber-900/5 flex flex-col justify-between"
            >
              <div className="space-y-4">
                {/* Icon wrapper */}
                <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-800 flex items-center justify-center font-mono font-bold text-base">
                  {i + 1}
                </div>

                <h3 className="font-display font-bold text-lg text-stone-900 leading-tight">
                  {benefit.title}
                </h3>
                
                <p className="text-stone-600 text-xs leading-relaxed">
                  {benefit.desc}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-stone-100">
                <span className="inline-block text-[10px] font-bold text-emerald-800 bg-emerald-50 px-2.5 py-1 rounded-md">
                  {benefit.badge}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ESTIMATOR/CALCULATOR SECTION */}
      <section className="py-20 bg-stone-900 text-stone-100 relative overflow-hidden" id="calculator">
        <div className="absolute inset-0 pointer-events-none opacity-[0.03] bg-radial-gradient" />
        <div className="absolute -top-40 right-10 w-96 h-96 bg-amber-500/10 rounded-full blur-[100px] pointer-events-none" />
        <div className="absolute -bottom-40 left-10 w-96 h-96 bg-emerald-500/10 rounded-full blur-[100px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          <div className="max-w-3xl mx-auto text-center space-y-4 mb-16">
            <div className="inline-flex items-center gap-2 bg-amber-500/10 border border-amber-500/30 px-3.5 py-1.5 rounded-full text-xs font-bold text-amber-400">
              <Calculator className="w-3.5 h-3.5" />
              <span className="uppercase tracking-wider">{lang === 'en' ? 'LP ROI FORECAST' : '收益与通缩计算'}</span>
            </div>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-white">
              {content.calcTitle}
            </h2>
            <p className="text-stone-400 text-sm sm:text-base max-w-xl mx-auto">
              {content.calcSubtitle}
            </p>
            <div className="w-16 h-1 bg-amber-500 mx-auto rounded-full" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
            
            {/* Input controls form */}
            <div className="lg:col-span-6 bg-stone-850 border border-stone-800 p-6 sm:p-8 rounded-3xl space-y-6 flex flex-col justify-between shadow-xl">
              <div className="space-y-6">
                
                {/* Volume Slider */}
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <label className="text-sm font-bold text-stone-300">{content.calcVolumeLabel}</label>
                    <span className="font-mono font-extrabold text-amber-400 text-lg bg-stone-800 px-3 py-1 rounded-xl">
                      ${dailyVolume.toLocaleString()}
                    </span>
                  </div>
                  
                  <input 
                    type="range" 
                    min="5000" 
                    max="1000000" 
                    step="5000"
                    value={dailyVolume}
                    onChange={(e) => setDailyVolume(Number(e.target.value))}
                    className="w-full h-2 bg-stone-800 rounded-lg appearance-none cursor-pointer accent-amber-500"
                  />
                  
                  {/* Preset Buttons for Volume */}
                  <div className="flex gap-2">
                    {[50000, 100000, 250000, 500000, 1000000].map((vol) => (
                      <button
                        key={vol}
                        onClick={() => handlePresetVolume(vol)}
                        className={`text-[10px] font-bold px-2.5 py-1 rounded-lg border transition-all ${dailyVolume === vol ? 'bg-amber-500 border-amber-500 text-stone-950 shadow-sm shadow-amber-500/20' : 'bg-stone-800 border-stone-700 text-stone-400 hover:text-stone-200'}`}
                      >
                        ${(vol/1000)}k
                      </button>
                    ))}
                  </div>
                </div>

                {/* LP Ownership Slider */}
                <div className="space-y-3 pt-4 border-t border-stone-800">
                  <div className="flex items-center justify-between">
                    <label className="text-sm font-bold text-stone-300">{content.calcLpLabel}</label>
                    <span className="font-mono font-extrabold text-emerald-400 text-lg bg-stone-800 px-3 py-1 rounded-xl">
                      {lpPercent}%
                    </span>
                  </div>
                  
                  <input 
                    type="range" 
                    min="0.05" 
                    max="10" 
                    step="0.05"
                    value={lpPercent}
                    onChange={(e) => setLpPercent(Number(e.target.value))}
                    className="w-full h-2 bg-stone-800 rounded-lg appearance-none cursor-pointer accent-emerald-500"
                  />

                  {/* Preset Buttons for LP % */}
                  <div className="flex gap-2">
                    {[0.1, 0.5, 1.0, 2.5, 5.0, 10.0].map((p) => (
                      <button
                        key={p}
                        onClick={() => handlePresetLp(p)}
                        className={`text-[10px] font-bold px-2.5 py-1 rounded-lg border transition-all ${lpPercent === p ? 'bg-emerald-500 border-emerald-500 text-stone-950 shadow-sm' : 'bg-stone-800 border-stone-700 text-stone-400 hover:text-stone-200'}`}
                      >
                        {p}%
                      </button>
                    ))}
                  </div>
                </div>

              </div>

              <div className="text-stone-500 text-[10px] sm:text-xs pt-6 leading-relaxed">
                {content.calcDisclaimer}
              </div>
            </div>

            {/* Simulated Live Outputs */}
            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-6 items-stretch">
              
              {/* Daily Dividend Card */}
              <div className="bg-stone-850 border border-stone-800 p-6 rounded-3xl flex flex-col justify-between shadow-lg relative overflow-hidden group">
                <div className="absolute top-2 right-2 opacity-5 text-amber-500">
                  <PiggyBank className="w-24 h-24" />
                </div>
                <span className="block text-xs font-bold text-stone-400 uppercase tracking-wider">{content.calcDailyDiv}</span>
                <div className="my-4">
                  <span className="block font-mono font-black text-3xl sm:text-4xl text-amber-400 leading-none">
                    ${userDailyDividend.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                  </span>
                  <span className="block text-[11px] text-stone-500 mt-1 font-mono">UPEPE token equivalent rewards</span>
                </div>
                <span className="block text-[10px] font-bold text-amber-500/80">★ Real-time contract distribution</span>
              </div>

              {/* Monthly Dividend Card */}
              <div className="bg-stone-850 border border-stone-800 p-6 rounded-3xl flex flex-col justify-between shadow-lg relative overflow-hidden group">
                <div className="absolute top-2 right-2 opacity-5 text-emerald-500">
                  <TrendingUp className="w-24 h-24" />
                </div>
                <span className="block text-xs font-bold text-stone-400 uppercase tracking-wider">{content.calcMonthlyDiv}</span>
                <div className="my-4">
                  <span className="block font-mono font-black text-3xl sm:text-4xl text-emerald-400 leading-none">
                    ${userMonthlyDividend.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                  </span>
                  <span className="block text-[11px] text-stone-500 mt-1 font-mono">Estimated 30-day accumulation</span>
                </div>
                <span className="block text-[10px] font-bold text-emerald-500/80">🚀 Boosted by organic trade activity</span>
              </div>

              {/* LP Pool Growth */}
              <div className="bg-stone-850 border border-stone-800 p-6 rounded-3xl flex flex-col justify-between shadow-lg relative overflow-hidden group sm:col-span-2">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <span className="block text-xs font-bold text-stone-400 uppercase tracking-wider mb-2">
                      {content.calcDailyLp}
                    </span>
                    <span className="font-mono font-extrabold text-xl text-stone-200">
                      +${dailyPoolReflow.toLocaleString()}
                    </span>
                    <span className="block text-[10px] text-stone-500 mt-1">Strengthens token floor depth</span>
                  </div>
                  <div className="pt-4 sm:pt-0 sm:pl-6 sm:border-l border-stone-800">
                    <span className="block text-xs font-bold text-stone-400 uppercase tracking-wider mb-2">
                      {content.calcDailyBurn}
                    </span>
                    <span className="font-mono font-extrabold text-xl text-stone-200">
                      +${dailyPermanentDeflation.toLocaleString()}
                    </span>
                    <span className="block text-[10px] text-stone-500 mt-1">Ecosystem support from protocol linkage</span>
                  </div>
                </div>
              </div>

            </div>

          </div>
        </div>
      </section>

      {/* STRATEGIC ROADMAP SECTION */}
      <section className="py-20 bg-gradient-to-b from-[#FCFAF2] to-amber-50/20 border-b border-amber-100/40" id="roadmap">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="max-w-3xl mx-auto text-center space-y-4 mb-16">
            <span className="text-xs font-bold tracking-wider text-amber-800 uppercase font-mono bg-amber-100 px-3.5 py-1.5 rounded-full">
              {lang === 'en' ? 'STRATEGIC VISION' : '长远规划'}
            </span>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-amber-950">
              {content.roadmapTitle}
            </h2>
            <p className="text-stone-600 text-sm sm:text-base max-w-xl mx-auto">
              {content.roadmapSubtitle}
            </p>
            <div className="w-16 h-1 bg-amber-400 mx-auto rounded-full" />
          </div>

          {/* Timeline Layout */}
          <div className="relative max-w-4xl mx-auto">
            {/* Center spine line */}
            <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-[2px] bg-amber-200 pointer-events-none" />

            <div className="space-y-12">
              {content.roadmapItems.map((step, idx) => {
                const isLeft = idx % 2 === 0;
                return (
                  <div 
                    key={idx} 
                    className={`relative flex flex-col md:flex-row items-stretch ${isLeft ? 'md:flex-row-reverse' : ''}`}
                  >
                    {/* Circle spine node */}
                    <div className="absolute left-4 md:left-1/2 w-6 h-6 rounded-full bg-[#FCFAF2] border-4 border-amber-500 -translate-x-[11px] top-4 z-10" />

                    {/* Content Box */}
                    <div className="w-full md:w-1/2 pl-12 md:pl-0 md:px-8">
                      <div className="bg-white border border-amber-100 p-6 sm:p-8 rounded-3xl shadow-md shadow-amber-900/5 hover:shadow-lg transition-shadow relative">
                        <span className="text-xs font-mono font-bold text-amber-700 tracking-wider block mb-2 uppercase">
                          {step.period}
                        </span>
                        
                        <div className="flex items-center justify-between mb-4">
                          <h3 className="font-display font-bold text-xl text-stone-900">{step.title}</h3>
                          <span className={`text-[10px] font-bold px-2.5 py-1 rounded-full ${idx === 0 ? 'bg-amber-100 text-amber-800 border border-amber-200' : 'bg-stone-100 text-stone-500'}`}>
                            {step.status}
                          </span>
                        </div>

                        <p className="text-stone-600 text-sm leading-relaxed">
                          {step.desc}
                        </p>
                      </div>
                    </div>

                    {/* Empty placeholder to balance timeline */}
                    <div className="hidden md:block w-1/2" />
                  </div>
                );
              })}
            </div>

          </div>
        </div>
      </section>

      {/* COMMUNITY SECTION */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10" id="community">
        <div className="bg-gradient-to-br from-amber-50 to-orange-50 border border-amber-100 rounded-3xl p-8 sm:p-12 lg:p-16 shadow-xl shadow-amber-900/5 relative overflow-hidden text-center space-y-8">
          
          {/* Accent decoration */}
          <div className="absolute -top-12 -right-12 w-40 h-40 bg-emerald-100/40 rounded-full blur-2xl" />
          <div className="absolute -bottom-12 -left-12 w-40 h-40 bg-amber-200/40 rounded-full blur-2xl" />

          <div className="max-w-2xl mx-auto space-y-4 relative z-10">
            <span className="text-xs font-bold tracking-wider text-emerald-800 uppercase font-mono bg-emerald-50 px-3.5 py-1.5 rounded-full inline-block">
              {content.communityJoin}
            </span>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-amber-950">
              {content.communityTitle}
            </h2>
            <p className="text-stone-600 text-sm sm:text-base leading-relaxed">
              {content.communitySubtitle}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 max-w-xl mx-auto relative z-10">
            <motion.a 
              href="https://x.com/UPEPE_BSC"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="w-full sm:w-auto bg-stone-900 hover:bg-stone-950 text-amber-100 font-bold px-8 py-4 rounded-xl flex items-center justify-center gap-3 text-sm shadow-md transition-all border border-stone-850"
            >
              <Twitter className="w-5 h-5 text-amber-400" />
              <span>{content.communityTwitter}</span>
            </motion.a>

            <motion.a 
              href="https://t.me/UPEPE_JPEPE"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="w-full sm:w-auto bg-amber-500 hover:bg-amber-600 text-stone-950 font-bold px-8 py-4 rounded-xl flex items-center justify-center gap-3 text-sm shadow-md transition-all"
            >
              <Send className="w-5 h-5 text-orange-950" />
              <span>{content.communityTelegram}</span>
            </motion.a>
          </div>

        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-stone-900 text-stone-400 py-12 border-t border-stone-800" id="main-footer">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="flex flex-col md:flex-row items-center justify-between gap-6 border-b border-stone-800 pb-8 mb-8">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl overflow-hidden border border-stone-800 p-0.5 bg-stone-850">
                <img 
                  src={upepeLogo} 
                  alt="UPEPE Footer Logo" 
                  className="w-full h-full object-cover rounded-lg"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="text-left">
                <span className="font-display font-extrabold text-lg text-white block leading-none">UPEPE</span>
                <span className="text-[9px] font-mono font-bold text-emerald-500 tracking-wider">DECENTRALIZED MEME ECOSYSTEM</span>
              </div>
            </div>

            <div className="flex items-center gap-6 text-sm font-semibold text-stone-400">
              <a href="#about" className="hover:text-amber-400 transition-colors">{content.navAbout}</a>
              <a href="#tokenomics" className="hover:text-amber-400 transition-colors">{content.navTokenomics}</a>
              <a href="#tax" className="hover:text-amber-400 transition-colors">{content.navTax}</a>
              <a href="#roadmap" className="hover:text-amber-400 transition-colors">{content.navRoadmap}</a>
            </div>
          </div>

          <div className="text-center md:text-left space-y-4">
            <p className="text-xs leading-relaxed text-stone-500 max-w-4xl">
              {content.footerDisclaimer}
            </p>
            <p className="text-xs text-stone-600">
              {content.footerCopyright}
            </p>
          </div>

        </div>
      </footer>
    </div>
  );
}
