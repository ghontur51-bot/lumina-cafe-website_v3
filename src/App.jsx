import React, { useState, useEffect, useMemo, useRef } from 'react';
import { 
  ShoppingBag, 
  Menu as MenuIcon, 
  X, 
  Plus, 
  Minus, 
  Clock, 
  MapPin, 
  Phone, 
  Calendar, 
  Users, 
  Coffee,
  CheckCircle,
  ArrowRight,
  ChevronRight,
  Sparkles,
  Search,
  Wand2,
  Loader2,
  PartyPopper,
  Utensils,
  Music,
  Map as MapIcon,
  Mic2
} from 'lucide-react';

const COLORS = {
  coffee: '#6F4E37',
  deepBrown: '#3E2F2F',
  cream: '#FDFBD4',
  mutedGreen: '#ADEBB3',
  softGold: '#EFBF04',
  white: '#FFFFFF',
};

const MENU_ITEMS = [
  { id: 1, category: 'Coffee', name: 'Signature Latte', desc: 'Double shot espresso with velvety steamed milk.', price: 5.50, tag: 'Bestseller', img: 'https://images.unsplash.com/photo-1541167760496-1628856ab772?auto=format&fit=crop&q=80&w=400' },
  { id: 2, category: 'Coffee', name: 'Cold Brew Vanilla', desc: '12-hour steeped coffee with house-made vanilla.', price: 6.00, tag: 'Refreshing', img: 'https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?auto=format&fit=crop&q=80&w=400' },
  { id: 3, category: 'Tea', name: 'Golden Chai', desc: 'Warm spices, black tea, and honey drizzle.', price: 5.00, tag: 'Comforting', img: 'https://images.unsplash.com/photo-1594631252845-29fc458695d1?auto=format&fit=crop&q=80&w=400' },
  { id: 4, category: 'Breakfast', name: 'Avocado Sourdough', desc: 'Mashed avocado, chili flakes, and poached egg.', price: 12.50, tag: 'Hearty', img: 'https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&q=80&w=400' },
  { id: 5, category: 'Desserts', name: 'Warm Cinnamon Roll', desc: 'Freshly baked with cream cheese frosting.', price: 4.50, tag: 'Freshly Baked', img: 'https://images.unsplash.com/photo-1509365465985-25d11c17e812?auto=format&fit=crop&q=80&w=400' },
  { id: 6, category: 'Snacks', name: 'Truffle Fries', desc: 'Crispy fries with parmesan and truffle oil.', price: 8.00, tag: 'Premium', img: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&q=80&w=400' },
  { id: 7, category: 'Specials', name: 'Garden Quiche', desc: 'Seasonal vegetables in a buttery crust.', price: 11.00, tag: 'Seasonal', img: 'https://images.unsplash.com/photo-1623341214825-9f4f963727da?auto=format&fit=crop&q=80&w=400' },
  { id: 8, category: 'Coffee', name: 'Cortado', desc: 'Equal parts espresso and warm milk.', price: 4.25, tag: 'Pure', img: 'https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?auto=format&fit=crop&q=80&w=400' },
];

const CATEGORIES = ['All', 'Coffee', 'Tea', 'Desserts', 'Breakfast', 'Snacks', 'Specials', 'AI Suggestions'];

const Section = ({ id, children, className = "" }) => {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) setIsVisible(true);
    }, { threshold: 0.1 });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section 
      ref={ref}
      id={id} 
      className={`py-16 md:py-24 px-4 md:px-12 lg:px-24 transition-all duration-1000 transform ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'} ${className}`}
    >
      {children}
    </section>
  );
};

const Button = ({ children, variant = 'primary', className = "", onClick, type = "button", disabled = false }) => {
  const base = "px-6 py-3 md:px-8 md:py-3 rounded-full font-medium transition-all duration-500 transform active:scale-95 flex items-center justify-center gap-2 group overflow-hidden relative disabled:opacity-50 disabled:cursor-not-allowed text-sm md:text-base";
  const styles = {
    primary: `bg-[#EFBF04] text-[#3E2F2F] hover:shadow-[0_10px_30px_-10px_rgba(239,191,4,0.5)]`,
    secondary: `bg-white border-2 border-[#6F4E37] text-[#6F4E37] hover:bg-[#6F4E37] hover:text-white`,
    ghost: `text-[#3E2F2F] hover:bg-black/5`,
    magic: `bg-gradient-to-r from-[#6F4E37] to-[#3E2F2F] text-white hover:shadow-[0_10px_30px_-10px_rgba(111,78,55,0.5)]`
  };
  return (
    <button type={type} onClick={onClick} disabled={disabled} className={`${base} ${styles[variant]} ${className}`}>
      <span className="relative z-10 flex items-center gap-2">{children}</span>
      <div className="absolute inset-0 bg-white/20 transform translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
    </button>
  );
};

const Loader = ({ onFinish }) => {
  useEffect(() => {
    const timer = setTimeout(onFinish, 2500);
    return () => clearTimeout(timer);
  }, [onFinish]);

  return (
    <div className="fixed inset-0 z-[1000] bg-[#3E2F2F] flex flex-col items-center justify-center overflow-hidden">
      <div className="relative">
        <div className="w-16 h-16 md:w-24 md:h-24 border-t-4 border-[#EFBF04] rounded-full animate-spin mb-8" />
        <Coffee className="absolute top-4 left-4 md:top-7 md:left-7 text-[#EFBF04] animate-pulse" size={32} />
      </div>
      <div className="overflow-hidden h-10 px-4 text-center">
        <h2 className="text-2xl md:text-3xl font-serif text-white animate-entrance">Lumina Café</h2>
      </div>
      <div className="mt-4 w-32 md:w-48 h-1 bg-white/10 rounded-full overflow-hidden">
        <div className="h-full bg-[#EFBF04] animate-loading-bar" />
      </div>
    </div>
  );
};

export default function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeTab, setActiveTab] = useState('All');
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [feedback, setFeedback] = useState(null);
  const [bookingType, setBookingType] = useState('table'); // 'table' or 'restaurant'
  
  // AI State
  const [aiPrompt, setAiPrompt] = useState("");
  const [isAiLoading, setIsAiLoading] = useState(false);
  const [aiSuggestions, setAiSuggestions] = useState([]);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleAiSuggestion = async () => {
    if (!aiPrompt.trim()) return;
    setIsAiLoading(true);
    const apiKey = ""; 
    
    const systemPrompt = `You are a world-class culinary AI assistant for "Lumina Café". 
    Your goal is to perfectly understand user cravings, moods, and dietary needs.
    Based ONLY on the menu below, suggest exactly 2-4 items that exceed their expectations.
    
    Menu:
    ${MENU_ITEMS.map(i => `- ID: ${i.id}, Name: ${i.name}, Category: ${i.category}, Description: ${i.desc}`).join('\n')}

    Rules:
    - If user asks for caffeine/morning: suggest Coffee.
    - If user asks for something sweet/treat: suggest Desserts.
    - If user is hungry/lunch/salty: suggest Breakfast or Snacks.
    - Return ONLY a JSON array of item IDs. No text. Example: [1, 4]`;

    try {
      const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-09-2025:generateContent?key=${apiKey}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{ parts: [{ text: aiPrompt }] }],
          systemInstruction: { parts: [{ text: systemPrompt }] },
          generationConfig: { 
            responseMimeType: "application/json",
            temperature: 0.1 
          }
        })
      });
      
      const result = await response.json();
      const textResponse = result.candidates?.[0]?.content?.parts?.[0]?.text || "[]";
      const parsedIds = JSON.parse(textResponse);
      
      setAiSuggestions(parsedIds);
      setActiveTab('AI Suggestions');
      setFeedback("Hand-picked for your vibe... ✨");
      setTimeout(() => setFeedback(null), 3000);
    } catch (e) {
      setFeedback("The AI is still brewing. Try again!");
    } finally {
      setIsAiLoading(false);
    }
  };

  const addToCart = (item) => {
    setCart(prev => {
      const existing = prev.find(i => i.id === item.id);
      if (existing) return prev.map(i => i.id === item.id ? { ...i, qty: i.qty + 1 } : i);
      return [...prev, { ...item, qty: 1 }];
    });
    setFeedback(`Added ${item.name}!`);
    setTimeout(() => setFeedback(null), 2000);
  };

  const updateQty = (id, delta) => {
    setCart(prev => prev.map(item => {
      if (item.id === id) {
        const newQty = Math.max(0, item.qty + delta);
        return newQty === 0 ? null : { ...item, qty: newQty };
      }
      return item;
    }).filter(Boolean));
  };

  const cartTotal = useMemo(() => cart.reduce((acc, item) => acc + (item.price * item.qty), 0), [cart]);
  const cartCount = useMemo(() => cart.reduce((acc, item) => acc + item.qty, 0), [cart]);
  
  const filteredItems = useMemo(() => {
    if (activeTab === 'AI Suggestions') return MENU_ITEMS.filter(i => aiSuggestions.includes(i.id));
    return activeTab === 'All' ? MENU_ITEMS : MENU_ITEMS.filter(i => i.category === activeTab);
  }, [activeTab, aiSuggestions]);

  if (isLoading) return <Loader onFinish={() => setIsLoading(false)} />;

  return (
    <div className="min-h-screen font-sans selection:bg-[#ADEBB3] selection:text-[#3E2F2F] relative w-full overflow-x-hidden" style={{ backgroundColor: COLORS.cream }}>
      
      {/* --- NAVBAR --- */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-700 ${isScrolled ? 'bg-white/90 backdrop-blur-xl shadow-lg py-3' : 'bg-transparent py-4'}`}>
        <div className="max-w-7xl mx-auto px-4 md:px-6 flex items-center justify-between">
          <div className="flex items-center gap-2 group cursor-pointer" onClick={() => window.scrollTo({top:0, behavior:'smooth'})}>
            <div className="w-9 h-9 md:w-10 md:h-10 bg-[#6F4E37] rounded-xl flex items-center justify-center text-white rotate-3 group-hover:rotate-0 transition-all">
              <Coffee size={20} />
            </div>
            <span className="text-xl md:text-2xl font-serif font-bold text-[#3E2F2F]">Lumina</span>
          </div>

          <div className="hidden md:flex items-center gap-8">
            {['Home', 'Menu', 'Book'].map(link => (
              <a key={link} href={`#${link.toLowerCase()}`} className="text-[#3E2F2F] font-medium hover:text-[#6F4E37] transition-all">{link}</a>
            ))}
          </div>

          <div className="flex items-center gap-2 md:gap-4">
            <button onClick={() => setIsCartOpen(true)} className="relative p-2 text-[#3E2F2F] hover:bg-black/5 rounded-full transition-all">
              <ShoppingBag size={22} />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-[#EFBF04] text-[#3E2F2F] text-[9px] font-bold w-4 h-4 rounded-full flex items-center justify-center">{cartCount}</span>
              )}
            </button>
            <button className="md:hidden p-2 text-[#3E2F2F]" onClick={() => setIsMobileMenuOpen(true)}>
              <MenuIcon size={24} />
            </button>
            <Button variant="primary" className="hidden md:flex" onClick={() => document.getElementById('menu').scrollIntoView({behavior: 'smooth'})}>Order Now</Button>
          </div>
        </div>
      </nav>

      {/* --- HERO --- */}
      <section id="home" className="relative min-h-[90vh] md:h-screen flex items-center pt-20 overflow-hidden">
        <div className="absolute inset-0 z-0">
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-black/20 md:bg-gradient-to-r md:from-black/70 md:via-black/30 md:to-transparent z-10" />
            <img 
              src="https://images.unsplash.com/photo-1442512595331-e89e73853f31?auto=format&fit=crop&q=80&w=2000" 
              alt="Café" 
              className="w-full h-full object-cover animate-subtle-zoom"
            />
        </div>
        
        <div className="relative z-10 px-6 md:px-12 lg:px-24 max-w-4xl text-white">
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md border border-white/20 px-3 py-1 rounded-full text-[10px] md:text-sm font-medium mb-6 animate-in slide-in-from-bottom-4">
             <Sparkles size={14} className="text-[#EFBF04]" /> Fine art of slow living
          </div>
          <h1 className="text-4xl md:text-8xl font-serif font-bold mb-4 md:mb-6 leading-tight">
            Brewing <br /><span className="text-[#EFBF04] italic">Magic</span> Daily.
          </h1>
          <p className="text-base md:text-xl text-white/80 mb-8 md:mb-10 max-w-md">
            Handcrafted beans and handcrafted vibes. Your sanctuary in the city.
          </p>
          <div className="flex flex-col sm:flex-row gap-3">
            <Button variant="primary" className="w-full sm:w-auto text-base py-4" onClick={() => document.getElementById('menu').scrollIntoView({behavior: 'smooth'})}>
              Order Delivery
            </Button>
          </div>
        </div>
      </section>

      {/* --- MENU SECTION --- */}
      <Section id="menu">
        <div className="text-center mb-8 md:mb-12">
          <h2 className="text-3xl md:text-6xl font-serif font-bold text-[#3E2F2F] mb-4">Our Craft Menu</h2>
          <div className="w-16 md:w-24 h-1 bg-[#6F4E37] mx-auto rounded-full" />
        </div>

        {/* --- AI SEARCH BAR AREA --- */}
        <div className="max-w-2xl mx-auto mb-10 md:mb-16 px-2">
          <div className="relative group">
            <div className={`absolute -inset-1 bg-gradient-to-r from-[#EFBF04] to-[#6F4E37] rounded-3xl blur opacity-20 transition-all duration-1000 ${isAiLoading ? 'animate-pulse opacity-60' : ''}`}></div>
            <div className="relative bg-white rounded-2xl p-1.5 flex flex-row items-center shadow-xl border border-gray-100 overflow-hidden">
              <div className="flex-1 flex items-center px-4 md:px-6">
                <Search className="text-[#6F4E37]/30 mr-2 shrink-0" size={18} />
                <input 
                  type="text" 
                  value={aiPrompt}
                  onChange={(e) => setAiPrompt(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleAiSuggestion()}
                  placeholder="Tell me what you're craving..." 
                  className="w-full bg-transparent border-none outline-none text-[#3E2F2F] font-medium placeholder:text-gray-300 py-3 text-sm md:text-base"
                />
              </div>
              <button 
                onClick={handleAiSuggestion}
                disabled={isAiLoading || !aiPrompt}
                className={`flex items-center justify-center gap-1.5 px-3 md:px-5 py-2.5 rounded-xl bg-[#3E2F2F] text-white font-bold text-[10px] md:text-xs transition-all duration-300 active:scale-95 disabled:opacity-50 hover:bg-[#6F4E37] ${isAiLoading ? 'bg-[#EFBF04] animate-ai-pulse scale-105 shadow-[0_0_20px_rgba(239,191,4,0.4)]' : 'hover:shadow-lg'}`}
              >
                {isAiLoading ? (
                  <Loader2 className="animate-spin" size={14} />
                ) : (
                  <>
                    <Sparkles size={12} className="text-[#EFBF04]" />
                    <span>AI Suggest</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* TABS */}
        <div className="flex overflow-x-auto gap-2 pb-6 no-scrollbar -mx-4 px-4 md:justify-center md:flex-wrap md:mx-0">
          {CATEGORIES.map(cat => {
            if (cat === 'AI Suggestions' && aiSuggestions.length === 0) return null;
            return (
              <button
                key={cat}
                onClick={() => setActiveTab(cat)}
                className={`whitespace-nowrap px-6 py-2.5 rounded-full transition-all text-xs md:text-sm font-bold border-2 ${activeTab === cat ? 'bg-[#3E2F2F] text-white border-[#3E2F2F] shadow-lg' : 'bg-white text-[#3E2F2F] border-transparent'}`}
              >
                {cat}
              </button>
            )
          })}
        </div>

        {/* Menu Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-8">
          {filteredItems.map((item) => (
            <div key={item.id} className="group bg-white rounded-3xl p-4 shadow-sm flex flex-col relative animate-in slide-in-from-bottom-4">
              <div className="w-full aspect-square bg-gray-50 rounded-2xl mb-4 overflow-hidden relative">
                <img src={item.img} alt={item.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                <div className="absolute top-2 left-2 bg-white/90 backdrop-blur-md px-2 py-0.5 rounded-lg text-[10px] font-bold text-[#6F4E37]">{item.tag}</div>
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-serif font-bold text-[#3E2F2F] mb-1">{item.name}</h3>
                <p className="text-[11px] text-gray-400 mb-4 line-clamp-2">{item.desc}</p>
              </div>
              <div className="flex items-center justify-between pt-3 border-t border-gray-50">
                <span className="text-xl font-serif font-bold text-[#6F4E37]">${item.price.toFixed(2)}</span>
                <button onClick={() => addToCart(item)} className="bg-[#EFBF04] text-[#3E2F2F] p-2.5 rounded-xl active:bg-[#3E2F2F] transition-all transform hover:rotate-6">
                  <Plus size={18} />
                </button>
              </div>
              {activeTab === 'AI Suggestions' && (
                <div className="absolute inset-0 pointer-events-none rounded-3xl border-2 border-[#EFBF04]/30 animate-pulse-slow shadow-[inset_0_0_20px_rgba(239,191,4,0.1)]" />
              )}
            </div>
          ))}
        </div>
      </Section>

      {/* --- BOOKING SECTION (IMPROVED DIFFERENTIATION) --- */}
      <Section id="book" className="bg-[#F9F7E8]">
        <div className="max-w-6xl mx-auto space-y-10 lg:space-y-0 lg:grid lg:grid-cols-5 lg:gap-16 lg:items-center">
          
          <div className="lg:col-span-2 space-y-6 text-center lg:text-left">
            <h2 className="text-4xl md:text-6xl font-serif font-bold text-[#3E2F2F]">Reserved for <br className="hidden lg:block" /> Excellence</h2>
            <p className="text-[#6F4E37] text-sm md:text-lg max-w-sm mx-auto lg:mx-0">
              {bookingType === 'table' 
                ? "Choose your favorite spot for an intimate coffee or dinner experience." 
                : "Looking for a grand stage? Book our entire venue for your special event."}
            </p>
            
            <div className="flex flex-wrap justify-center lg:justify-start gap-3 pt-4">
              {bookingType === 'table' ? (
                <>
                  <div className="flex items-center gap-2 text-[10px] md:text-xs font-bold text-[#3E2F2F] bg-white px-4 py-2 rounded-full shadow-sm border border-[#EFBF04]/20">
                    <MapIcon size={14} className="text-[#EFBF04]" /> Choose Seating
                  </div>
                  <div className="flex items-center gap-2 text-[10px] md:text-xs font-bold text-[#3E2F2F] bg-white px-4 py-2 rounded-full shadow-sm border border-[#EFBF04]/20">
                    <Clock size={14} className="text-[#EFBF04]" /> 2-Hour Slots
                  </div>
                </>
              ) : (
                <>
                  <div className="flex items-center gap-2 text-[10px] md:text-xs font-bold text-[#3E2F2F] bg-white px-4 py-2 rounded-full shadow-sm border border-[#EFBF04]/20">
                    <Music size={14} className="text-[#EFBF04]" /> Audio Setup
                  </div>
                  <div className="flex items-center gap-2 text-[10px] md:text-xs font-bold text-[#3E2F2F] bg-white px-4 py-2 rounded-full shadow-sm border border-[#EFBF04]/20">
                    <CheckCircle size={14} className="text-[#EFBF04]" /> Full Catering
                  </div>
                </>
              )}
            </div>
          </div>

          <div className="lg:col-span-3">
            <div className="bg-white p-6 md:p-10 rounded-[2.5rem] shadow-2xl border border-white relative overflow-hidden min-h-[580px] flex flex-col">
              {/* Form Toggle Switch */}
              <div className="flex bg-[#F9F7E8] p-1.5 rounded-2xl mb-8 relative z-20">
                <button 
                  onClick={() => setBookingType('table')}
                  className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl font-bold text-xs md:text-sm transition-all duration-500 relative z-10 ${bookingType === 'table' ? 'text-white' : 'text-[#3E2F2F]/60'}`}
                >
                  <Utensils size={16} /> Table
                  {bookingType === 'table' && <div className="absolute inset-0 bg-[#3E2F2F] rounded-xl -z-10 animate-in fade-in zoom-in-95" />}
                </button>
                <button 
                  onClick={() => setBookingType('restaurant')}
                  className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl font-bold text-xs md:text-sm transition-all duration-500 relative z-10 ${bookingType === 'restaurant' ? 'text-white' : 'text-[#3E2F2F]/60'}`}
                >
                  <PartyPopper size={16} /> Full Venue
                  {bookingType === 'restaurant' && <div className="absolute inset-0 bg-[#3E2F2F] rounded-xl -z-10 animate-in fade-in zoom-in-95" />}
                </button>
              </div>

              {/* Form Area with slide-fade transition */}
              <div className="flex-1 overflow-hidden relative">
                <div 
                  key={bookingType} 
                  className="animate-in slide-in-from-right-10 fade-in duration-500"
                >
                  <div className="flex items-center gap-3 mb-6">
                    <div className="p-3 bg-[#F9F7E8] rounded-2xl text-[#6F4E37]">
                      {bookingType === 'table' ? <Utensils size={24} /> : <PartyPopper size={24} />}
                    </div>
                    <div>
                      <h4 className="text-xl md:text-2xl font-serif font-bold text-[#3E2F2F]">
                        {bookingType === 'table' ? 'Book a Cozy Table' : 'Request Venue Buyout'}
                      </h4>
                      <p className="text-[10px] uppercase tracking-widest text-[#6F4E37]/50 font-bold">
                        {bookingType === 'table' ? 'Real-time table assignment' : 'Special events and inquiries'}
                      </p>
                    </div>
                  </div>
                  
                  <form className="space-y-4" onSubmit={e => e.preventDefault()}>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-1">
                         <label className="text-[10px] font-bold text-[#6F4E37] ml-2">YOUR NAME</label>
                         <input type="text" placeholder="John Doe" className="w-full bg-gray-50 border-2 border-transparent focus:border-[#EFBF04] focus:bg-white rounded-2xl p-4 text-sm outline-none transition-all" />
                      </div>
                      <div className="space-y-1">
                         <label className="text-[10px] font-bold text-[#6F4E37] ml-2">MOBILE</label>
                         <input type="tel" placeholder="+1 234 567 890" className="w-full bg-gray-50 border-2 border-transparent focus:border-[#EFBF04] focus:bg-white rounded-2xl p-4 text-sm outline-none transition-all" />
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <label className="text-[10px] font-bold text-[#6F4E37] ml-2">DATE</label>
                        <div className="relative">
                          <Calendar size={14} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#6F4E37]/40" />
                          <input type="date" className="w-full bg-gray-50 border-2 border-transparent focus:border-[#EFBF04] focus:bg-white rounded-2xl p-4 pl-10 text-xs outline-none transition-all" />
                        </div>
                      </div>
                      <div className="space-y-1">
                        <label className="text-[10px] font-bold text-[#6F4E37] ml-2">TIME</label>
                        <div className="relative">
                          <Clock size={14} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#6F4E37]/40" />
                          <input type="time" className="w-full bg-gray-50 border-2 border-transparent focus:border-[#EFBF04] focus:bg-white rounded-2xl p-4 pl-10 text-xs outline-none transition-all" />
                        </div>
                      </div>
                    </div>

                    {/* DYNAMIC FIELDS START HERE */}
                    {bookingType === 'table' ? (
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 animate-in slide-in-from-bottom-2">
                        <div className="space-y-1">
                          <label className="text-[10px] font-bold text-[#6F4E37] ml-2">PARTY SIZE</label>
                          <div className="relative">
                            <Users size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#6F4E37]/40" />
                            <select className="w-full bg-gray-50 border-2 border-transparent focus:border-[#EFBF04] focus:bg-white rounded-2xl p-4 pl-10 text-sm outline-none transition-all appearance-none">
                              <option>2 Persons</option>
                              <option>3 Persons</option>
                              <option>4 Persons</option>
                              <option>5+ (Call us)</option>
                            </select>
                          </div>
                        </div>
                        <div className="space-y-1">
                          <label className="text-[10px] font-bold text-[#6F4E37] ml-2">PREFERENCE</label>
                          <div className="relative">
                            <MapIcon size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#6F4E37]/40" />
                            <select className="w-full bg-gray-50 border-2 border-transparent focus:border-[#EFBF04] focus:bg-white rounded-2xl p-4 pl-10 text-sm outline-none transition-all appearance-none">
                              <option>No Preference</option>
                              <option>Window Seat</option>
                              <option>Outdoor Patio</option>
                              <option>Cozy Corner</option>
                            </select>
                          </div>
                        </div>
                      </div>
                    ) : (
                      <div className="space-y-4 animate-in slide-in-from-bottom-2">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                           <div className="space-y-1">
                              <label className="text-[10px] font-bold text-[#6F4E37] ml-2">EVENT TYPE</label>
                              <div className="relative">
                                <Sparkles size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#6F4E37]/40" />
                                <select className="w-full bg-gray-50 border-2 border-transparent focus:border-[#EFBF04] focus:bg-white rounded-2xl p-4 pl-10 text-sm outline-none transition-all appearance-none">
                                  <option>Corporate Party</option>
                                  <option>Wedding/Engagement</option>
                                  <option>Birthday Bash</option>
                                  <option>Other Event</option>
                                </select>
                              </div>
                           </div>
                           <div className="space-y-1">
                              <label className="text-[10px] font-bold text-[#6F4E37] ml-2">DURATION</label>
                              <div className="relative">
                                <Clock size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#6F4E37]/40" />
                                <select className="w-full bg-gray-50 border-2 border-transparent focus:border-[#EFBF04] focus:bg-white rounded-2xl p-4 pl-10 text-sm outline-none transition-all appearance-none">
                                  <option>3 Hours</option>
                                  <option>5 Hours</option>
                                  <option>Full Day</option>
                                </select>
                              </div>
                           </div>
                        </div>
                        <div className="space-y-1">
                           <label className="text-[10px] font-bold text-[#6F4E37] ml-2">REQUIREMENTS (EQUIPMENT, MUSIC, ETC.)</label>
                           <textarea placeholder="e.g. Projector needed, specific playlist, 40 guests expected..." className="w-full bg-gray-50 border-2 border-transparent focus:border-[#EFBF04] focus:bg-white rounded-2xl p-4 text-sm outline-none transition-all h-24 resize-none" />
                        </div>
                      </div>
                    )}
                    {/* DYNAMIC FIELDS END */}
                    
                    <Button variant="primary" className="w-full py-5 font-bold text-lg shadow-xl shadow-[#EFBF04]/20 mt-4 transition-all hover:scale-[1.02]">
                      {bookingType === 'table' ? 'Secure My Table' : 'Send Venue Inquiry'}
                    </Button>
                  </form>
                </div>
              </div>

              {/* Decorative elements */}
              <div className="absolute -bottom-20 -right-20 w-64 h-64 bg-[#EFBF04]/10 rounded-full blur-3xl pointer-events-none" />
              <div className="absolute -top-10 -left-10 w-32 h-32 bg-[#6F4E37]/5 rounded-full blur-xl pointer-events-none" />
            </div>
          </div>
        </div>
      </Section>

      {/* --- FOOTER --- */}
      <footer className="bg-[#3E2F2F] text-white py-16 px-6 relative overflow-hidden">
         <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 relative z-10">
            <div className="col-span-1 md:col-span-2 space-y-6">
               <div className="flex items-center gap-2">
                  <div className="w-10 h-10 bg-[#EFBF04] rounded-xl flex items-center justify-center text-[#3E2F2F]">
                    <Coffee size={24} />
                  </div>
                  <span className="text-3xl font-serif font-bold">Lumina</span>
               </div>
               <p className="text-white/50 max-w-sm text-sm leading-relaxed">
                 Crafting moments and brewing perfection since 2010. Join us for a cup of excellence in the heart of the city.
               </p>
               <div className="flex gap-4">
                  {[MapPin, Phone, Clock].map((Icon, idx) => (
                    <div key={idx} className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-[#EFBF04] hover:text-[#3E2F2F] transition-all cursor-pointer">
                      <Icon size={18} />
                    </div>
                  ))}
               </div>
            </div>

            <div className="space-y-6">
               <h4 className="font-serif font-bold text-xl text-[#EFBF04]">Opening Hours</h4>
               <ul className="text-sm space-y-3 text-white/60">
                  <li className="flex justify-between"><span>Mon — Thu</span> <span>07:00 - 21:00</span></li>
                  <li className="flex justify-between font-bold text-white"><span>Fri — Sat</span> <span>07:00 - 23:00</span></li>
                  <li className="flex justify-between"><span>Sunday</span> <span>09:00 - 20:00</span></li>
               </ul>
            </div>

            <div className="space-y-6">
               <h4 className="font-serif font-bold text-xl text-[#EFBF04]">Visit Us</h4>
               <p className="text-sm text-white/60 leading-relaxed">
                 123 Serenity Lane, <br />
                 West End Garden District, <br />
                 Brookfield, BK 5432
               </p>
               <Button variant="ghost" className="p-0 text-[#EFBF04] hover:text-white flex items-center gap-2">
                 Get Directions <ArrowRight size={16} />
               </Button>
            </div>
         </div>

         <div className="max-w-7xl mx-auto mt-16 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-[10px] text-white/20 uppercase font-bold tracking-[0.2em]">
              &copy; {new Date().getFullYear()} Lumina Café Culture. All Rights Reserved.
            </p>
            <div className="flex gap-8 text-[10px] text-white/20 uppercase font-bold tracking-widest">
               <a href="#" className="hover:text-[#EFBF04]">Privacy</a>
               <a href="#" className="hover:text-[#EFBF04]">Terms</a>
            </div>
         </div>

         <div className="absolute top-0 right-0 w-96 h-96 bg-[#6F4E37]/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
      </footer>

      {/* --- CART PANEL --- */}
      {isCartOpen && (
        <div className="fixed inset-0 z-[100] flex justify-end">
          <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={() => setIsCartOpen(false)} />
          <div className="relative w-full md:max-w-md bg-white h-full flex flex-col animate-in slide-in-from-right">
            <div className="p-6 border-b flex items-center justify-between">
              <div className="flex items-center gap-2">
                <ShoppingBag size={20} className="text-[#6F4E37]" />
                <h3 className="text-xl font-serif font-bold">Your Order</h3>
              </div>
              <button onClick={() => setIsCartOpen(false)} className="p-2 hover:bg-black/5 rounded-full"><X size={24}/></button>
            </div>
            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              {cart.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center space-y-4">
                  <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center text-gray-200">
                    <ShoppingBag size={40} />
                  </div>
                  <p className="text-gray-400 italic font-serif">Your coffee bag is feeling light...</p>
                  <Button variant="secondary" onClick={() => setIsCartOpen(false)}>Start Shopping</Button>
                </div>
              ) : (
                cart.map(item => (
                  <div key={item.id} className="flex gap-4 items-center bg-[#FDFBD4]/30 p-3 rounded-2xl animate-in fade-in">
                    <img src={item.img} className="w-20 h-20 bg-gray-100 rounded-xl object-cover" />
                    <div className="flex-1">
                      <h4 className="font-bold text-sm text-[#3E2F2F]">{item.name}</h4>
                      <p className="text-xs text-[#6F4E37] font-bold mb-2">${item.price.toFixed(2)}</p>
                      <div className="flex items-center gap-3">
                        <button onClick={() => updateQty(item.id, -1)} className="w-6 h-6 rounded-md bg-white border border-gray-100 flex items-center justify-center text-[#3E2F2F]"><Minus size={12}/></button>
                        <span className="text-sm font-bold w-4 text-center">{item.qty}</span>
                        <button onClick={() => updateQty(item.id, 1)} className="w-6 h-6 rounded-md bg-white border border-gray-100 flex items-center justify-center text-[#3E2F2F]"><Plus size={12}/></button>
                      </div>
                    </div>
                    <div className="text-right font-serif font-bold text-[#3E2F2F]">
                      ${(item.price * item.qty).toFixed(2)}
                    </div>
                  </div>
                ))
              )}
            </div>
            {cart.length > 0 && (
              <div className="p-6 bg-white border-t space-y-4 shadow-[0_-10px_40px_rgba(0,0,0,0.05)]">
                <div className="flex justify-between items-center text-lg font-serif font-bold">
                  <span>Total Amount</span>
                  <span className="text-[#6F4E37]">${cartTotal.toFixed(2)}</span>
                </div>
                <Button variant="primary" className="w-full py-4 text-lg font-bold">Proceed to Checkout</Button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* TOAST */}
      {feedback && (
        <div className="fixed bottom-6 left-4 right-4 md:left-auto md:right-10 md:w-80 z-[200] bg-white border-2 border-[#3E2F2F] px-6 py-4 rounded-2xl shadow-2xl flex items-center gap-3 animate-in slide-in-from-bottom-10">
          <div className="w-8 h-8 bg-[#ADEBB3] rounded-full flex items-center justify-center text-[#3E2F2F]">
            <CheckCircle size={18} />
          </div>
          <span className="text-xs font-bold text-[#3E2F2F]">{feedback}</span>
        </div>
      )}

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700&family=Inter:wght@400;500;700;800&display=swap');
        body { font-family: 'Inter', sans-serif; -webkit-tap-highlight-color: transparent; scroll-behavior: smooth; }
        .font-serif { font-family: 'Playfair Display', serif; }
        .no-scrollbar::-webkit-scrollbar { display: none; }
        
        @keyframes aiPulse {
          0% { box-shadow: 0 0 0 0 rgba(239, 191, 4, 0.4); transform: scale(1.05); }
          70% { box-shadow: 0 0 0 10px rgba(239, 191, 4, 0); transform: scale(1.08); }
          100% { box-shadow: 0 0 0 0 rgba(239, 191, 4, 0); transform: scale(1.05); }
        }
        .animate-ai-pulse { animation: aiPulse 1.2s infinite ease-out; }

        @keyframes pulseSlow {
          0%, 100% { opacity: 0.3; }
          50% { opacity: 0.8; }
        }
        .animate-pulse-slow { animation: pulseSlow 3s infinite ease-in-out; }

        @keyframes fadeIn { 
          from { opacity: 0; transform: translateY(20px); } 
          to { opacity: 1; transform: translateY(0); } 
        }
        .animate-in { animation: fadeIn 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards; }
        
        @keyframes subtle-zoom { from { transform: scale(1); } to { transform: scale(1.1); } }
        .animate-subtle-zoom { animation: subtle-zoom 20s infinite alternate; }

        @keyframes loading-bar { 0% { width: 0%; } 100% { width: 100%; } }
        .animate-loading-bar { animation: loading-bar 2.5s ease-in-out forwards; }
      `}</style>
    </div>
  );
}
