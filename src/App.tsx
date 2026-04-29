/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'motion/react';
import { 
  ArrowUpRight, 
  Menu, 
  X, 
  ChevronRight, 
  Instagram, 
  Twitter, 
  Linkedin,
  Facebook,
  Mail,
  Phone,
  FileText,
  Image as LucideImage,
  PenTool,
  Play,
  Package,
  Briefcase,
  Share2,
  Calendar,
  Users,
  CreditCard,
  Square,
  BookOpen,
  Camera,
  MessageCircle,
  Files,
  Quote,
  Sparkles,
  Zap,
  Target,
  Send,
  Loader2,
  Bot,
  Lightbulb,
  CheckCircle2,
  Calculator,
  Plus,
  Minus,
  Activity
} from 'lucide-react';
import { PORTFOLIO_ITEMS, SERVICE_CATEGORIES, CONTACT_INFO, TESTIMONIALS, ABOUT_STORY, CORE_PILLARS } from './constants';
import { GoogleGenAI } from "@google/genai";

// Initialize Gemini API only if key is available
const getAIClient = () => {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === 'placeholder_key_for_demo' || apiKey === 'MY_GEMINI_API_KEY') {
    return null;
  }
  try {
    return new GoogleGenAI({ apiKey });
  } catch (error) {
    console.warn('Failed to initialize AI client:', error);
    return null;
  }
};

const iconMap: Record<string, any> = {
  FileText,
  Image: LucideImage,
  PenTool,
  Play,
  Package,
  Briefcase,
  Share2,
  Calendar,
  Users,
  CreditCard,
  Square,
  BookOpen,
  Camera,
  Files,
  Layers: LucideImage, // Fallback
};

const FloatingParticles = () => {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 1000], [0, -150]);
  const y2 = useTransform(scrollY, [0, 1000], [0, -300]);
  const y3 = useTransform(scrollY, [0, 1000], [0, -50]);

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      <motion.div style={{ y: y1 }} className="absolute top-[20%] left-[10%] w-2 h-2 bg-mustard/40 rounded-full" />
      <motion.div style={{ y: y2 }} className="absolute top-[40%] right-[15%] w-3 h-3 border border-ink/10 rotate-45" />
      <motion.div style={{ y: y3 }} className="absolute bottom-[30%] left-[25%] w-1.5 h-1.5 bg-ink/20 rounded-full" />
      <motion.div style={{ y: y1 }} className="absolute top-[60%] right-[30%] w-4 h-4 border border-mustard/20 rounded-full" />
    </div>
  );
};

const CustomCursor = () => {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });
      const target = e.target as HTMLElement;
      setIsHovering(!!target.closest('a, button, [role="button"], .cursor-pointer'));
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <motion.div
      animate={{
        x: position.x - (isHovering ? 30 : 8),
        y: position.y - (isHovering ? 30 : 8),
        scale: isHovering ? 1 : 0.5,
        backgroundColor: isHovering ? 'rgba(212, 175, 55, 0.2)' : '#0D0D0D'
      }}
      transition={{ type: 'spring', stiffness: 250, damping: 25, mass: 0.5 }}
      className={`fixed top-0 left-0 w-16 h-16 rounded-full pointer-events-none z-[9999] hidden lg:block border ${isHovering ? 'border-mustard' : 'border-transparent'}`}
      style={{ mixBlendMode: isHovering ? 'normal' : 'difference' }}
    />
  );
};

const ServiceModal = ({ item, onClose }: { item: any, onClose: () => void }) => {
  if (!item) return null;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      className="fixed inset-0 z-[200] flex items-center justify-center p-6 bg-ink/95 backdrop-blur-xl"
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.9, opacity: 0, y: 20 }}
        onClick={(e) => e.stopPropagation()}
        className="relative max-w-4xl w-full bg-limestone rounded-3xl overflow-hidden shadow-2xl"
      >
        <button 
          onClick={onClose}
          className="absolute top-6 right-6 w-12 h-12 rounded-full bg-ink/10 flex items-center justify-center hover:bg-mustard hover:text-ink transition-all z-10"
        >
          <X size={20} />
        </button>

        <div className="flex flex-col md:flex-row">
          <div className="md:w-3/5 aspect-square bg-ink/5">
            <img 
              src={item.sampleImage} 
              alt={item.name} 
              className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-1000"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="md:w-2/5 p-12 flex flex-col justify-center">
            <span className="font-sans font-bold text-[10px] tracking-[0.3em] uppercase text-mustard mb-4 block">Sample / {item.name}</span>
            <h3 className="text-4xl font-serif mb-6 italic">{item.name}</h3>
            <div className="flex items-center gap-4 mb-10">
              <span className="text-ink/40 text-xs font-bold uppercase tracking-widest">Pricing Starts at</span>
              <span className="text-xl font-serif font-bold text-mustard">{item.price}</span>
            </div>
            <p className="text-ink/60 text-sm leading-relaxed mb-12">
              Our {item.name.toLowerCase()} designs are crafted to capture attention and communicate your message with precision. This sample represents the quality and aesthetic standard we maintain for all projects.
            </p>
            <a 
              href={`https://wa.me/${CONTACT_INFO.whatsapp}?text=I'm interested in ordering a ${item.name}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary inline-flex justify-center"
            >
              Order Now
            </a>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

const AIConsultant = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<{ role: 'user' | 'bot'; text: string }[]>([
    { role: 'bot', text: "Greetings! I am the AI Creative Consultant for The Mustard Graphics. We specialize in bringing brands to life through professional logos, posters, flyers, video ads, and full social media management. How can I assist you with your design or branding needs today?" }
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMessage = input;
    setMessages(prev => [...prev, { role: 'user', text: userMessage }]);
    setInput("");
    setIsTyping(true);

    try {
      const aiClient = getAIClient();
      if (!aiClient) {
        setMessages(prev => [...prev, { role: 'bot', text: "I'm currently offline for maintenance. Please reach out via WhatsApp for direct support!" }]);
        return;
      }

      const prompt = `You are the AI Creative Consultant for "The Mustard Graphics", a professional design studio based in Kenya. 
      The store offers: Flyers, Posters, Logos, Video Ads, Social Media Management, and professional branding packages.
      Tone: Professional, innovative, creative, and polite. 
      Context: The user is asking about design services or advice.
      Guidelines: Be concise. If the user asks for pricing, refer to the "Services" section. 
      Client's WhatsApp: ${CONTACT_INFO.whatsapp}.
      
      User Message: ${userMessage}`;

      const result = await aiClient.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: prompt,
      });
      const text = result.text;

      setMessages(prev => [...prev, { role: 'bot', text }]);
    } catch (error) {
      setMessages(prev => [...prev, { role: 'bot', text: "I'm sorry, I'm having trouble connecting right now. Please reach out via WhatsApp for direct support!" }]);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-[100]">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            className="mb-4 w-[350px] md:w-[400px] h-[500px] bg-white border border-ink/10 shadow-2xl rounded-2xl flex flex-col overflow-hidden"
          >
            {/* Header */}
            <div className="bg-ink p-6 text-limestone flex justify-between items-center">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-mustard flex items-center justify-center text-ink">
                  <Bot size={20} />
                </div>
                <div>
                  <h4 className="font-serif font-bold text-lg">Creative AI</h4>
                  <p className="text-[10px] font-sans font-bold uppercase tracking-widest text-mustard">The Mustard Graphics Consultant</p>
                </div>
              </div>
              <button onClick={() => setIsOpen(false)} className="hover:text-mustard transition-colors">
                <X size={20} />
              </button>
            </div>

            {/* Chat Area */}
            <div className="flex-1 overflow-y-auto p-6 space-y-4 bg-limestone/20">
              {messages.length === 0 && (
                <div className="text-center py-10">
                  <p className="text-ink/40 text-sm italic">"Ask me about branding, flyers, or how to elevate your visual presence."</p>
                </div>
              )}
              {messages.map((m, i) => (
                <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[80%] p-4 rounded-2xl text-sm ${m.role === 'user' ? 'bg-mustard text-ink rounded-tr-none' : 'bg-white border border-ink/5 text-ink/80 rounded-tl-none'}`}>
                    {m.text.replace(/[#*]/g, '')}
                  </div>
                </div>
              ))}
              {isTyping && (
                <div className="flex justify-start">
                  <div className="bg-white border border-ink/5 p-4 rounded-2xl rounded-tl-none flex items-center gap-2">
                    <Loader2 size={14} className="animate-spin text-mustard" />
                    <span className="text-xs text-ink/40 font-bold uppercase tracking-widest">Thinking...</span>
                  </div>
                </div>
              )}
            </div>

            {/* Input Area */}
            <div className="p-4 bg-white border-t border-ink/5 flex gap-2">
              <input 
                type="text" 
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                placeholder="Ask your design question..."
                className="flex-1 bg-limestone/50 px-4 py-3 rounded-full text-sm outline-none focus:ring-1 focus:ring-mustard transition-all"
              />
              <button 
                onClick={handleSend}
                disabled={!input.trim() || isTyping}
                className="w-11 h-11 rounded-full bg-ink text-limestone flex items-center justify-center hover:bg-mustard hover:text-ink transition-all disabled:opacity-50"
              >
                <Send size={18} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => setIsOpen(!isOpen)}
        className="w-16 h-16 rounded-full bg-mustard text-ink flex items-center justify-center shadow-lg relative group overflow-hidden"
      >
        <motion.div 
          animate={{ scale: [1, 1.2, 1] }} 
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute inset-0 bg-ink opacity-0 group-hover:opacity-10"
        />
        {isOpen ? <X size={24} /> : <MessageCircle size={24} />}
      </motion.button>
    </div>
  );
};

const StudioPulse = () => {
  const activities = [
    "Crafting a minimalist logo for a tech startup in Nairobi",
    "Designing flyer concepts for an upcoming art gala",
    "Editing a cinematic social media ad for a lifestyle brand",
    "Developing brand guidelines for a boutique hotel in Mombasa",
    "Generating 3D motion graphics for a FinTech app",
    "Refining packaging designs for organic tea"
  ];
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % activities.length);
    }, 6000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="fixed bottom-6 left-6 z-[80] hidden md:block">
      <motion.div 
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        className="flex items-center gap-4 bg-white/80 backdrop-blur-md border border-ink/5 p-4 rounded-full shadow-lg"
      >
        <div className="relative">
          <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse" />
          <div className="absolute inset-0 w-3 h-3 bg-red-500 rounded-full animate-ping opacity-75" />
        </div>
        <div className="flex flex-col">
          <span className="text-[8px] font-sans font-bold uppercase tracking-[0.2em] text-ink/40 mb-1">Studio Pulse</span>
          <AnimatePresence mode="wait">
            <motion.p 
              key={current}
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -5 }}
              className="text-[10px] font-sans font-bold text-ink whitespace-nowrap"
            >
              {activities[current]}
            </motion.p>
          </AnimatePresence>
        </div>
      </motion.div>
    </div>
  );
};

const MustardTouchSlider = () => {
  const [sliderPos, setSliderPos] = useState(50);

  const handleMove = (e: React.MouseEvent | React.TouchEvent) => {
    const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
    const x = 'touches' in e ? (e as React.TouchEvent).touches[0].clientX : (e as React.MouseEvent).clientX;
    const position = ((x - rect.left) / rect.width) * 100;
    setSliderPos(Math.min(Math.max(position, 0), 100));
  };

  return (
    <section className="py-32 bg-ink relative overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 text-center mb-20">
        <span className="font-sans font-bold tracking-[0.3em] uppercase text-[10px] text-mustard mb-6 block">Proof of Concept</span>
        <h2 className="text-4xl md:text-7xl font-serif leading-[0.9] tracking-tight text-white italic">
          The <span className="text-mustard">Mustard</span> Touch
        </h2>
      </div>

      <div className="max-w-5xl mx-auto px-6">
        <div 
          className="relative h-[400px] md:h-[600px] rounded-3xl overflow-hidden cursor-ew-resize group select-none"
          onMouseMove={handleMove}
          onTouchMove={handleMove}
        >
          {/* After image (Mustard Graphics) */}
          <div className="absolute inset-0 grayscale-0">
            <img 
              src="https://images.unsplash.com/photo-1626785774573-4b799315345d?auto=format&fit=crop&q=80&w=1200" 
              className="w-full h-full object-cover" 
              alt="Mustard Design"
              referrerPolicy="no-referrer"
            />
            <div className="absolute bottom-10 right-10 z-20">
              <span className="px-6 py-2 bg-mustard text-ink font-sans font-bold text-xs uppercase tracking-widest rounded-full">After — Mustard Graphics</span>
            </div>
          </div>

          {/* Before image (Generic) */}
          <div 
            className="absolute inset-0 z-10 border-r-2 border-mustard"
            style={{ width: `${sliderPos}%`, overflow: 'hidden' }}
          >
            <div className="w-[89vw] h-full grayscale opacity-50 contrast-75 brightness-75 bg-ink">
              <img 
                src="https://images.unsplash.com/photo-1626785774573-4b799315345d?auto=format&fit=crop&q=80&w=1200" 
                className="w-full h-full object-cover" 
                alt="Basic Design"
                referrerPolicy="no-referrer"
              />
              <div className="absolute bottom-10 left-10">
                <span className="px-6 py-2 bg-white text-ink font-sans font-bold text-xs uppercase tracking-widest rounded-full">Before — Generic</span>
              </div>
            </div>
          </div>

          {/* Slider Line Handle */}
          <div 
            className="absolute top-0 bottom-0 z-20 pointer-events-none"
            style={{ left: `${sliderPos}%` }}
          >
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 bg-mustard rounded-full flex items-center justify-center shadow-xl">
              <div className="flex gap-1">
                <div className="w-1.5 h-1.5 bg-ink rounded-full" />
                <div className="w-1.5 h-1.5 bg-ink rounded-full" />
              </div>
            </div>
          </div>
        </div>
        <p className="mt-12 text-limestone/40 text-center text-sm font-medium italic">
          Slide to see how we transform a basic idea into a professional visual asset.
        </p>
      </div>
    </section>
  );
};

const PackageBuilder = () => {
  const [items, setItems] = useState<Record<string, number>>({
    'Flyer': 0,
    'Poster': 0,
    'Logo': 0,
    'Video Ad': 0
  });

  const basePrices: Record<string, number> = {
    'Flyer': 150,
    'Poster': 200,
    'Logo': 400,
    'Video Ad': 400
  };

  const updateItem = (name: string, delta: number) => {
    setItems(prev => ({
      ...prev,
      [name]: Math.max(0, prev[name] + delta)
    }));
  };

  const totalItems: number = (Object.values(items) as number[]).reduce((a: number, b: number) => a + b, 0);
  const subtotal = Object.entries(items).reduce((acc: number, [_, qty]) => {
    const quantity = qty as number;
    const price = basePrices[_] || 0;
    return acc + (quantity * price);
  }, 0);
  const discount = totalItems >= 5 ? Math.floor(subtotal * 0.15) : 0;
  const total = subtotal - discount;

  const orderString = Object.entries(items)
    .filter(([_, qty]) => (qty as number) > 0)
    .map(([name, qty]) => `${qty}x ${name}`)
    .join(', ');

  return (
    <section id="packages" className="py-32 bg-limestone">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 flex flex-col lg:flex-row gap-20">
        <div className="lg:w-1/2">
          <span className="font-sans font-bold tracking-[0.3em] uppercase text-[10px] text-mustard mb-6 block">Dynamic Pricing</span>
          <h2 className="text-5xl md:text-8xl font-serif leading-[0.9] tracking-tighter mb-12 text-ink">
            Build Your <br />
            <span className="italic font-light text-mustard">Own Bundle</span>
          </h2>
          <p className="text-ink/60 text-lg mb-12 max-w-lg">
            Mix and match services to suit your campaign needs. We automatically apply a 15% discount for bundles of 5 or more items.
          </p>

          <div className="space-y-6 max-w-md">
            {Object.keys(items).map(name => (
              <div key={name} className="flex items-center justify-between p-6 bg-white border border-ink/5 rounded-2xl group hover:border-mustard/30 transition-all">
                <div className="flex flex-col">
                  <span className="font-sans font-bold text-xs uppercase tracking-widest text-ink">{name}</span>
                  <span className="text-[10px] text-ink/40 font-medium">KES {basePrices[name]} each</span>
                </div>
                <div className="flex items-center gap-6">
                  <button onClick={() => updateItem(name, -1)} className="w-8 h-8 rounded-full bg-ink/5 flex items-center justify-center hover:bg-red-500 hover:text-white transition-all text-ink">
                    <Minus size={14} />
                  </button>
                  <span className="font-serif italic font-bold text-xl w-6 text-center text-ink">{items[name]}</span>
                  <button onClick={() => updateItem(name, 1)} className="w-8 h-8 rounded-full bg-ink/5 flex items-center justify-center hover:bg-mustard hover:text-ink transition-all text-ink">
                    <Plus size={14} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:w-1/2">
          <motion.div 
            className="sticky top-32 p-12 bg-ink text-limestone rounded-3xl shadow-2xl relative overflow-hidden"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
          >
            <div className="absolute top-0 right-0 p-8 opacity-10">
              <Calculator size={120} />
            </div>
            
            <h4 className="font-sans font-bold text-[10px] tracking-[0.3em] uppercase text-mustard mb-12 block">Bundle Estimate</h4>
            
            <div className="space-y-6 mb-12">
              <div className="flex justify-between items-center text-limestone/40 text-sm">
                <span>Subtotal</span>
                <span className="font-serif italic font-bold line-through">KES {subtotal}</span>
              </div>
              <div className="flex justify-between items-center text-mustard">
                <span>Bundle Discount (15%)</span>
                <span className="font-serif italic font-bold">- KES {discount}</span>
              </div>
              <div className="h-[1px] bg-limestone/10 my-8" />
              <div className="flex justify-between items-end">
                <div className="flex flex-col">
                  <span className="text-[10px] uppercase tracking-widest text-limestone/40 mb-1">Estimated Total</span>
                  <span className="text-5xl font-serif font-bold italic">KES {total}</span>
                </div>
                <div className="text-[10px] text-limestone/40 uppercase tracking-widest text-right">
                  {totalItems} Items Total
                </div>
              </div>
            </div>

            <a 
              href={`https://wa.me/${CONTACT_INFO.whatsapp}?text=Hi Joen, I've built a custom package: ${orderString}. Estimated total KES ${total}. Can we get started?`}
              target="_blank"
              rel="noopener noreferrer"
              className={`w-full py-6 rounded-full flex items-center justify-center gap-4 transition-all duration-500 font-sans font-bold text-xs uppercase tracking-widest ${(totalItems as number) > 0 ? 'bg-mustard text-ink hover:scale-[1.02]' : 'bg-limestone/10 text-limestone/20 cursor-not-allowed pointer-events-none'}`}
            >
              Get This Quote <MessageCircle size={18} />
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const VibeQuiz = () => {
  const [step, setStep] = useState(0);
  const [choices, setChoices] = useState<number[]>([]);
  const [result, setResult] = useState<any>(null);

  const questions = [
    {
      title: "Choose a Vibe",
      options: [
        { img: "https://images.unsplash.com/photo-1618005198919-d3d4b5a92ead?auto=format&fit=crop&q=80&w=400", label: "Minimal" },
        { img: "https://images.unsplash.com/photo-1621333100201-81765176299d?auto=format&fit=crop&q=80&w=400", label: "Vibrant" }
      ]
    },
    {
      title: "Font Preference",
      options: [
        { img: "https://images.unsplash.com/photo-1542038784456-1ea8e935640e?auto=format&fit=crop&q=80&w=400", label: "Classic Serif" },
        { img: "https://images.unsplash.com/photo-1583315757625-f6306e6710ee?auto=format&fit=crop&q=80&w=400", label: "Bold Sans" }
      ]
    },
    {
      title: "Color Palette",
      options: [
        { img: "https://images.unsplash.com/photo-1572375927902-540e8cca1921?auto=format&fit=crop&q=80&w=400", label: "Monochrome" },
        { img: "https://images.unsplash.com/photo-1567532939604-b6c5b0ad2e01?auto=format&fit=crop&q=80&w=400", label: "Warm Earth" }
      ]
    }
  ];

  const handleChoice = (index: number) => {
    const newChoices = [...choices, index];
    setChoices(newChoices);
    
    if (step < questions.length - 1) {
      setStep(step + 1);
    } else {
      calculateResult(newChoices);
    }
  };

  const calculateResult = (finalChoices: number[]) => {
    const score = finalChoices.reduce((a, b) => a + b, 0);
    if (score === 0) {
      setResult({
        name: "The Sleek Architect",
        desc: "You value precision, whitespace, and sophisticated minimalism.",
        pkg: "Business Pack"
      });
    } else if (score === 1 || score === 2) {
      setResult({
        name: "The Balanced Hybrid",
        desc: "You enjoy modern trends fused with timeless design principles.",
        pkg: "Starter Pack"
      });
    } else {
      setResult({
        name: "The Bold Challenger",
        desc: "You want to break rules and command attention with high-impact visuals.",
        pkg: "Full Branding"
      });
    }
  };

  return (
    <section className="py-32 bg-white relative overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12">
        <div className="text-center mb-20">
          <span className="font-sans font-bold tracking-[0.3em] uppercase text-[10px] text-mustard mb-6 block">Interactive Experience</span>
          <h2 className="text-4xl md:text-7xl font-serif text-ink tracking-tight mb-8">
            Check Your <br />
            <span className="italic font-light text-mustard">Design Vibe</span>
          </h2>
        </div>

        <div className="max-w-4xl mx-auto">
          {!result ? (
            <div className="space-y-12">
              <div className="flex justify-center gap-2 mb-8">
                {questions.map((_, i) => (
                  <div key={i} className={`h-1 rounded-full transition-all duration-500 ${step >= i ? 'w-12 bg-mustard' : 'w-4 bg-ink/10'}`} />
                ))}
              </div>
              <h3 className="text-2xl md:text-4xl font-serif italic text-center mb-12 text-ink">{questions[step].title}</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {questions[step].options.map((opt, i) => (
                  <motion.div
                    key={i}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => handleChoice(i)}
                    className="cursor-pointer group relative rounded-3xl overflow-hidden aspect-video bg-ink/5 border border-ink/5"
                  >
                    <img src={opt.img} className="w-full h-full object-cover grayscale opacity-50 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-700" alt={opt.label} referrerPolicy="no-referrer" />
                    <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-transparent flex items-end p-8">
                      <span className="text-white font-sans font-bold text-xs uppercase tracking-[0.2em]">{opt.label}</span>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          ) : (
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="p-12 md:p-20 bg-limestone rounded-3xl text-center shadow-sm"
            >
              <Sparkles className="mx-auto text-mustard mb-8" size={60} />
              <span className="text-[10px] font-sans font-bold uppercase tracking-[0.3em] text-ink/40 mb-4 block">Your Design Personality</span>
              <h3 className="text-4xl md:text-6xl font-serif italic mb-8 text-ink">{result.name}</h3>
              <p className="text-lg text-ink/60 mb-12 max-w-xl mx-auto">{result.desc}</p>
              <div className="flex flex-col items-center gap-6">
                <span className="text-xs font-sans font-bold uppercase tracking-widest text-ink/40">Recommended Package</span>
                <span className="px-8 py-3 bg-mustard rounded-full text-ink font-sans font-bold text-xs uppercase tracking-widest">{result.pkg}</span>
                <button 
                  onClick={() => {setStep(0); setChoices([]); setResult(null);}}
                  className="text-xs font-sans font-bold uppercase tracking-widest text-mustard hover:text-ink transition-colors mt-8"
                >
                  Restart Quiz
                </button>
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </section>
  );
};

const AIBrandLab = () => {
  const [bizName, setBizName] = useState("");
  const [niche, setNiche] = useState("");
  const [results, setResults] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  const generateConcepts = async () => {
    if (!bizName || !niche) return;
    setLoading(true);
    try {
      const aiClient = getAIClient();
      if (!aiClient) {
        setResults([]);
        return;
      }

      const prompt = `Act as an elite brand strategist. Create 3 distinct "Brand Directions" for a business called "${bizName}" in the "${niche}" niche. 
      For each direction, return a JSON object with:
      - title: A powerful direction name
      - slogan: A short catchphrase
      - vibe: A single word mood
      - colors: An array of 3 hex codes that fit this brand
      - typography: A font style description (e.g. "Modern Serif paired with Geometric Sans")
      - concept: A 2-sentence visual strategy
      
      Return ONLY a JSON array of 3 objects. NO markdown formatting, NO extra text.`;

      const result = await aiClient.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: prompt,
      });
      const text = result.text || "[]";
      // Remove all hashes and asterisks from the raw text before parsing
      const cleanedText = text.replace(/[#*]/g, '');
      const cleanJson = cleanedText.replace(/```json|```/g, '').trim();
      const parsed = JSON.parse(cleanJson);
      setResults(parsed);
    } catch (error) {
      console.error(error);
      setResults([]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="py-24 bg-limestone border-y border-ink/5 relative overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 flex flex-col lg:flex-row gap-20">
        <div className="lg:w-2/5">
          <span className="font-sans font-bold tracking-[0.3em] uppercase text-[10px] text-mustard mb-6 block">Concept Lab</span>
          <h2 className="text-4xl md:text-7xl font-serif text-ink tracking-tight mb-8">
            AI Brand <br />
            <span className="italic font-light text-mustard">Incubator</span>
          </h2>
          <p className="text-ink/60 text-sm mb-12">
            Experience the future of branding. Our AI identifies your market soul and crafts visual directions instantly.
          </p>

          <div className="space-y-6">
            <div className="flex flex-col gap-2">
              <label className="text-[10px] font-sans font-bold uppercase tracking-widest text-ink/40 ml-4">Business Name</label>
              <input 
                type="text" 
                value={bizName}
                onChange={(e) => setBizName(e.target.value)}
                placeholder="e.g. Savanna Coffee"
                className="w-full px-8 py-4 bg-white rounded-full border border-ink/5 outline-none focus:ring-1 focus:ring-mustard transition-all text-ink"
              />
            </div>
            <div className="flex flex-col gap-2">
              <label className="text-[10px] font-sans font-bold uppercase tracking-widest text-ink/40 ml-4">Business Niche</label>
              <input 
                type="text" 
                value={niche}
                onChange={(e) => setNiche(e.target.value)}
                placeholder="e.g. Sustainable Agriculture"
                className="w-full px-8 py-4 bg-white rounded-full border border-ink/5 outline-none focus:ring-1 focus:ring-mustard transition-all text-ink"
              />
            </div>
            <button 
              onClick={generateConcepts}
              disabled={loading || !bizName || !niche}
              className="w-full py-5 bg-ink text-white rounded-full font-sans font-bold text-xs uppercase tracking-[0.2em] flex items-center justify-center gap-4 hover:bg-mustard hover:text-ink transition-all disabled:opacity-50"
            >
              {loading ? <Loader2 className="animate-spin" size={18} /> : <Zap size={18} className="text-mustard" />}
              Ignite Brand Soul
            </button>
          </div>
        </div>

        <div className="lg:w-3/5">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 h-full">
            {results.length > 0 ? (
              results.map((res, i) => (
                <motion.div 
                   key={i}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.15 }}
                  className="p-10 bg-white border border-ink/5 rounded-[40px] flex flex-col group hover:shadow-2xl hover:shadow-mustard/10 transition-all duration-700"
                >
                  <div className="flex justify-between items-start mb-8">
                    <div>
                      <span className="text-[9px] font-sans font-bold uppercase tracking-widest text-mustard block mb-1">Concept {i+1}</span>
                      <h4 className="text-2xl font-serif italic text-ink">{res.title}</h4>
                    </div>
                    <div className="px-3 py-1 bg-ink/5 rounded-full">
                      <span className="text-[8px] font-sans font-bold uppercase tracking-tighter text-ink/40">{res.vibe}</span>
                    </div>
                  </div>
                  
                  <p className="text-xs text-ink/60 font-medium mb-8 italic">"{res.slogan}"</p>
                  
                  <div className="space-y-6 flex-1">
                    <p className="text-[11px] text-ink/80 leading-relaxed font-medium">
                      {res.concept}
                    </p>
                    
                    <div className="pt-6 border-t border-ink/5">
                      <span className="text-[8px] font-sans font-bold uppercase tracking-widest text-ink/30 block mb-3">Color Strategy</span>
                      <div className="flex gap-2">
                        {res.colors?.map((color: string, ci: number) => (
                          <div 
                            key={ci} 
                            className="h-8 flex-1 rounded-lg border border-ink/5 shadow-sm group-hover:scale-105 transition-transform duration-500" 
                            style={{ backgroundColor: color }}
                            title={color}
                          />
                        ))}
                      </div>
                    </div>

                    <div>
                      <span className="text-[8px] font-sans font-bold uppercase tracking-widest text-ink/30 block mb-2">Typography</span>
                      <p className="text-[10px] font-sans font-bold text-ink">{res.typography}</p>
                    </div>
                  </div>
                </motion.div>
              ))
            ) : (
              <div className="col-span-full border-2 border-dashed border-ink/10 rounded-3xl flex flex-col items-center justify-center p-20 text-center relative overflow-hidden group">
                <motion.div 
                  animate={{ rotate: 360 }}
                  transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                  className="absolute inset-0 opacity-[0.03] pointer-events-none"
                >
                  <Bot size={500} />
                </motion.div>
                <div className="relative z-10">
                  <Sparkles size={40} className="mx-auto mb-6 text-mustard opacity-50 group-hover:scale-125 transition-transform duration-700" />
                  <p className="font-serif italic text-2xl text-ink max-w-xs mx-auto">Click Ignite to let AI dream up your brand future.</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { scrollYProgress } = useScroll();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <motion.div 
        className="fixed top-0 left-0 right-0 h-1 bg-mustard z-[100] origin-left"
        style={{ scaleX: scrollYProgress }}
      />
      <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${scrolled ? 'glass-nav py-4' : 'bg-transparent py-8'}`}>
        <div className="max-w-[1440px] mx-auto px-6 md:px-12 flex justify-between items-center text-ink">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex items-center gap-3 cursor-pointer group"
          >
            <div className="w-8 h-8 rounded-full border border-ink flex items-center justify-center relative overflow-hidden">
              <motion.div 
                className="absolute inset-0 bg-mustard"
                initial={{ y: '100%' }}
                whileHover={{ y: 0 }}
                transition={{ type: 'spring', damping: 20 }}
              />
              <span className="relative z-10 font-serif font-bold text-xs">M</span>
            </div>
            <span className="font-sans font-bold tracking-[0.2em] uppercase text-xs">The Mustard Graphics</span>
          </motion.div>

          <div className="hidden lg:flex items-center gap-10 font-sans text-[11px] font-bold tracking-[0.15em] uppercase">
            {['Portfolio', 'About', 'Services', 'Packages', 'Contact'].map((item, i) => (
              <motion.a
                key={item}
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                href={`#${item.toLowerCase()}`}
                className="hover:text-mustard transition-colors relative group"
              >
                {item}
                <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-mustard transition-all duration-500 group-hover:w-full" />
              </motion.a>
            ))}
            <motion.a
              href={`https://wa.me/${CONTACT_INFO.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ backgroundColor: '#D4AF37', color: '#0D0D0D' }}
              className="border border-ink/20 px-6 py-2.5 rounded-full transition-colors flex items-center gap-2"
            >
              <MessageCircle size={14} /> WhatsApp
            </motion.a>
          </div>

          <button className="lg:hidden p-2" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, clipPath: 'circle(0% at 100% 0%)' }}
              animate={{ opacity: 1, clipPath: 'circle(150% at 100% 0%)' }}
              exit={{ opacity: 0, clipPath: 'circle(0% at 100% 0%)' }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="fixed inset-0 bg-ink text-limestone z-[60] flex flex-col justify-center items-center px-6"
            >
              <button className="absolute top-8 right-8 p-4 text-limestone" onClick={() => setMobileMenuOpen(false)}>
                <X size={32} />
              </button>
              <div className="flex flex-col gap-10 items-center">
                {['Portfolio', 'Services', 'Packages', 'Contact'].map((item, i) => (
                  <motion.a
                    key={item}
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: i * 0.1 + 0.3 }}
                    href={`#${item.toLowerCase()}`}
                    onClick={() => setMobileMenuOpen(false)}
                    className="font-serif text-[40px] italic tracking-tight hover:text-mustard transition-all"
                  >
                    {item}
                  </motion.a>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </>
  );
};

const Hero = () => {
  const { scrollY } = useScroll();
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const opacity = useTransform(scrollY, [0, 400], [1, 0]);
  const scale = useTransform(scrollY, [0, 400], [1, 1.1]);
  const yBackground = useTransform(scrollY, [0, 1000], [0, 400]);
  const yFloating = useTransform(scrollY, [0, 1000], [0, -200]);
  const rotateFloating = useTransform(scrollY, [0, 1000], [6, -10]);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({
        x: (e.clientX / window.innerWidth - 0.5) * 40,
        y: (e.clientY / window.innerHeight - 0.5) * 40
      });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden bg-limestone">
      <motion.div style={{ opacity, scale, y: yBackground }} className="absolute inset-0 pointer-events-none">
        <motion.div 
          animate={{ x: mousePos.x, y: mousePos.y }}
          className="absolute top-[10%] left-[15%] w-[600px] h-[600px] bg-mustard/30 rounded-full blur-[160px]" 
        />
        <motion.div 
          animate={{ x: -mousePos.x, y: -mousePos.y }}
          className="absolute bottom-[20%] right-[10%] w-[500px] h-[500px] bg-ink/10 rounded-full blur-[120px]" 
        />
      </motion.div>

      <FloatingParticles />

      <div className="max-w-[1440px] w-full px-6 md:px-12 flex flex-col items-center text-center relative z-10 text-ink">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="flex flex-col items-center"
        >
          <span className="font-sans font-bold tracking-[0.4em] uppercase text-[10px] text-ink/40 mb-8 block">
            The Mustard Graphics — Kenya / Global
          </span>
          <h1 className="text-6xl md:text-[120px] font-serif leading-[0.9] tracking-tighter mb-12">
            Creative <span className="italic font-light text-mustard">Design</span> <br />
            <span className="italic">Solutions</span>
          </h1>
          <p className="text-sm md:text-lg text-ink/60 max-w-xl mb-12 leading-relaxed font-medium">
             Elevate your brand with professional graphics tailored for results. From iconic logos to high-impact social media management.
          </p>
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="flex flex-col items-center gap-6"
          >
            <a href="#services" className="btn-primary flex items-center gap-3">
              Browse Services <ChevronRight size={18} />
            </a>
          </motion.div>
        </motion.div>
      </div>

      <motion.div 
        style={{ y: yFloating, rotate: rotateFloating }}
        className="absolute -bottom-20 right-[10%] w-[300px] h-[450px] bg-white shadow-2xl rounded-sm p-4 hidden lg:block"
      >
        <img 
          src="https://images.unsplash.com/photo-1618005198919-d3d4b5a92ead?auto=format&fit=crop&q=80&w=800" 
          className="w-full h-full object-cover grayscale" 
          alt="Abstract Design"
          referrerPolicy="no-referrer"
        />
        <div className="mt-4 flex justify-between items-center text-[10px] font-sans font-bold uppercase tracking-widest text-ink/40">
          <span>Creative Excellence</span>
          <span>Since '24</span>
        </div>
      </motion.div>
    </section>
  );
};

const SectionHeader = ({ subtitle, title, description }: { subtitle: string, title: string, description: string }) => (
  <div className="max-w-[1440px] mx-auto px-6 md:px-12 mb-20 md:flex items-end justify-between gap-20">
    <div className="md:w-1/2">
      <span className="font-sans font-bold tracking-[0.3em] uppercase text-[10px] text-mustard mb-6 block">
        {subtitle}
      </span>
      <h2 className="text-4xl md:text-7xl font-serif leading-[0.9] tracking-tight mb-8 md:mb-0">
        {title}
      </h2>
    </div>
    <div className="md:w-1/3">
      <p className="text-ink/50 text-sm leading-relaxed mb-6 font-medium">
        {description}
      </p>
      <div className="w-12 h-[1px] bg-ink/20" />
    </div>
  </div>
);

const ROICalculator = () => {
  const [budget, setBudget] = useState(5000);
  
  const estimatedImpact = (budget * 2.5).toLocaleString();
  const visibilityBoost = Math.round((budget / 1000) * 15);
  
  return (
    <section className="py-32 bg-white overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 flex flex-col lg:flex-row items-center gap-20">
        <div className="lg:w-1/2">
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            className="p-16 bg-ink rounded-[60px] text-limestone relative group overflow-hidden shadow-2xl"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-mustard/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-1000" />
            
            <div className="relative z-10">
              <span className="text-[10px] font-sans font-bold uppercase tracking-[0.3em] text-mustard mb-12 block">Investment Estimator</span>
              <h3 className="text-4xl md:text-6xl font-serif italic mb-12">The Impact <br /> Calculator</h3>
              
              <div className="space-y-12">
                <div>
                  <div className="flex justify-between text-xs font-sans font-bold uppercase tracking-widest mb-4">
                    <span>Monthly Marketing Ad Spend</span>
                    <span className="text-mustard">KES {budget.toLocaleString()}</span>
                  </div>
                  <input 
                    type="range" 
                    min="1000" 
                    max="50000" 
                    step="1000"
                    value={budget}
                    onChange={(e) => setBudget(parseInt(e.target.value))}
                    className="w-full h-1 bg-white/10 rounded-full appearance-none cursor-pointer accent-mustard"
                  />
                </div>
                
                <div className="grid grid-cols-2 gap-8">
                  <div className="p-8 bg-white/5 rounded-3xl border border-white/5">
                    <span className="text-[9px] uppercase font-bold text-white/40 block mb-2">Est. Visibility Growth</span>
                    <span className="text-3xl font-serif italic text-mustard">+{visibilityBoost}%</span>
                  </div>
                  <div className="p-8 bg-white/5 rounded-3xl border border-white/5">
                    <span className="text-[9px] uppercase font-bold text-white/40 block mb-2">Brand Value Impact</span>
                    <span className="text-3xl font-serif italic text-mustard">x2.5</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
        
        <div className="lg:w-1/2">
          <h2 className="text-4xl md:text-7xl font-serif leading-[0.9] text-ink mb-8">
            Good Design is <br />
            <span className="italic font-light text-mustard">Good Business</span>
          </h2>
          <p className="text-lg text-ink/60 mb-12 max-w-lg leading-relaxed">
            We don't just create visuals; we engineer competitive advantages. Professional branding typically yields a 250% increase in perceived value, allowing you to command premium prices.
          </p>
          <div className="flex flex-col gap-6">
            <div className="flex items-center gap-4 group">
              <div className="w-12 h-12 rounded-full border border-ink/5 flex items-center justify-center group-hover:bg-mustard group-hover:border-mustard transition-all duration-500">
                <CheckCircle2 size={18} className="group-hover:text-ink" />
              </div>
              <span className="font-sans font-bold text-xs uppercase tracking-widest text-ink/80">Increase Conversion Rates by 40%</span>
            </div>
            <div className="flex items-center gap-4 group">
              <div className="w-12 h-12 rounded-full border border-ink/5 flex items-center justify-center group-hover:bg-mustard group-hover:border-mustard transition-all duration-500">
                <CheckCircle2 size={18} className="group-hover:text-ink" />
              </div>
              <span className="font-sans font-bold text-xs uppercase tracking-widest text-ink/80">Enhance Market Trust Instantly</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const PortfolioGrid = () => {
  return (
    <section id="portfolio" className="py-32 bg-limestone">
      <SectionHeader 
        subtitle="Selected Works"
        title="Visual Identity"
        description="Crafting exceptional brand narratives that resonate. Each project is a fusion of creative vision and market strategy."
      />
      
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-24">
        {PORTFOLIO_ITEMS.map((item, i) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ 
              duration: 1.2, 
              delay: i % 3 * 0.15,
              ease: [0.16, 1, 0.3, 1] 
            }}
            className="group"
          >
            <div className="image-reveal aspect-[4/5] bg-ink/5 rounded-[2px] mb-8 overflow-hidden">
              <motion.div 
                className="w-full h-full"
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
              >
                <img 
                  src={item.image} 
                  alt={item.title} 
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 duration-1000"
                  referrerPolicy="no-referrer"
                />
              </motion.div>
              <div className="absolute top-6 right-6 opacity-0 group-hover:opacity-100 transition-opacity bg-white/20 backdrop-blur-sm p-3 rounded-full">
                <ArrowUpRight size={16} />
              </div>
            </div>
            <div className="flex flex-col gap-2">
              <span className="font-sans font-bold text-[10px] tracking-[0.2em] uppercase text-mustard">{item.category}</span>
              <h3 className="font-serif text-2xl group-hover:italic transition-all">{item.title}</h3>
              <p className="text-ink/40 text-xs font-medium max-w-xs">{item.description}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

const AboutSection = () => {
  return (
    <section id="about" className="py-40 bg-ink text-limestone relative overflow-hidden">
      {/* Background Ornaments */}
      <div className="absolute top-0 right-0 w-1/2 h-full opacity-10 pointer-events-none">
        <div className="absolute top-[20%] right-[-10%] text-[400px] font-serif italic text-mustard leading-none select-none">
          M
        </div>
      </div>

      <div className="max-w-[1440px] mx-auto px-6 md:px-12 relative z-10">
        <div className="flex flex-col lg:flex-row gap-24 items-start">
          <div className="lg:w-3/5">
            <span className="font-sans font-bold tracking-[0.3em] uppercase text-[10px] text-mustard mb-8 block">
              The Story
            </span>
            <h2 className="text-5xl md:text-8xl font-serif leading-[0.9] tracking-tighter mb-12">
              {ABOUT_STORY.title.split(' ').map((word, i) => (
                <span key={i} className={i % 3 === 2 ? 'italic font-light text-mustard block' : ''}>{word} </span>
              ))}
            </h2>
            <p className="text-xl md:text-2xl text-limestone/60 leading-relaxed font-light max-w-3xl mb-16">
              {ABOUT_STORY.description}
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-12 border-t border-limestone/10 pt-16">
              {ABOUT_STORY.values.map((v, i) => (
                <div key={i} className="flex flex-col gap-4">
                  <span className="font-sans font-bold text-[10px] tracking-widest uppercase text-mustard">0{i+1} / {v.label}</span>
                  <p className="font-semibold text-lg">{v.value}</p>
                </div>
              ))}
            </div>
          </div>

          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:w-2/5 aspect-[3/4] bg-mustard relative group overflow-hidden rounded-sm"
          >
            <img 
              src="https://images.unsplash.com/photo-1558655146-d09347e92766?auto=format&fit=crop&q=80&w=1000" 
              className="w-full h-full object-cover grayscale mix-blend-multiply opacity-80 group-hover:scale-110 transition-transform duration-[2s]"
              alt="Design Process"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-x-8 bottom-8">
              <div className="p-8 bg-ink/90 backdrop-blur-md border border-limestone/10">
                <p className="font-serif italic text-2xl mb-4">"Commitment to quality isn't a goal; it's our baseline."</p>
                <p className="font-sans font-bold text-[9px] uppercase tracking-widest text-mustard">— Joen Jiraini, Founder</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const ServicesSection = () => {
  const pillars = [Sparkles, Zap, Target];
  const [selectedSample, setSelectedSample] = useState<any>(null);

  return (
    <section id="services" className="py-32 bg-limestone overflow-hidden relative">
      <AnimatePresence>
        {selectedSample && (
          <ServiceModal item={selectedSample} onClose={() => setSelectedSample(null)} />
        )}
      </AnimatePresence>
      <SectionHeader 
        subtitle="Innovation & Value"
        title="Core Pillars"
        description="Design is the silent ambassador of your brand. We provide the tools to make it speak volumes across every medium."
      />
      
      {/* Interactive Core Pillars */}
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-3 gap-12 mb-40">
        {CORE_PILLARS.map((pillar, i) => {
          const Icon = pillars[i];
          return (
            <motion.div
              key={pillar.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2 }}
              whileHover={{ y: -10 }}
              className="p-12 h-[500px] flex flex-col justify-between rounded-sm relative overflow-hidden group shadow-sm transition-all duration-500"
              style={{ backgroundColor: pillar.color, color: pillar.accent }}
            >
              <div className="relative z-10">
                <motion.div 
                  className="w-16 h-16 mb-12 flex items-center justify-center border rounded-full"
                  style={{ borderColor: pillar.accent }}
                >
                  <Icon size={32} />
                </motion.div>
                <h3 className="text-4xl font-serif mb-6 leading-none italic">{pillar.title}</h3>
                <p className="text-sm font-medium leading-relaxed opacity-80">
                  {pillar.description}
                </p>
              </div>
              <div className="relative z-10 flex items-center gap-3 font-sans font-bold text-[10px] uppercase tracking-widest">
                <span className="w-10 h-[1px] bg-current" />
                Explore {pillar.title.split(' ')[0]}
              </div>

              {/* Animated abstract background element */}
              <motion.div 
                animate={{ 
                  scale: [1, 1.2, 1],
                  rotate: [0, 90, 180, 0],
                  opacity: [0.1, 0.2, 0.1]
                }}
                transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                className="absolute -bottom-20 -right-20 w-80 h-80 rounded-full border border-current pointer-events-none"
              />
            </motion.div>
          );
        })}
      </div>

      <div className="bg-ink py-32 rounded-3xl mx-6 md:mx-12 overflow-hidden relative">
        <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_50%_-20%,rgba(212,175,55,0.15),transparent)]" />
        
        <div className="max-w-[1440px] mx-auto px-6 md:px-12 mb-20 text-center">
          <span className="font-sans font-bold tracking-[0.3em] uppercase text-[10px] text-mustard mb-6 block">
            The Menu
          </span>
          <h2 className="text-4xl md:text-7xl font-serif text-limestone tracking-tight mb-8">
            Commercial <span className="italic">Transparency</span>
          </h2>
          <p className="text-limestone/40 text-sm max-w-xl mx-auto font-medium">
            High-quality design solutions structured to scale with your business needs. Choose a package or commission a single piece. Click on an item to see a sample.
          </p>
        </div>

        <div className="max-w-[1440px] mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8 relative z-10">
          {SERVICE_CATEGORIES.map((category, i) => (
            <motion.div 
              key={category.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="p-10 border border-limestone/5 bg-limestone/5 rounded-2xl flex flex-col gap-8 hover:bg-limestone/10 transition-colors group"
            >
              <div className="flex justify-between items-center pb-6 border-b border-limestone/10">
                <h3 className="font-serif text-2xl text-mustard italic">{category.title}</h3>
                <div className="w-8 h-8 rounded-full border border-mustard/20 flex items-center justify-center text-mustard text-xs font-bold font-serif">
                  {String(i + 1).padStart(2, '0')}
                </div>
              </div>
              <div className="flex flex-col gap-6">
                {category.items.map((item: any) => {
                  const Icon = iconMap[item.icon] || LucideImage;
                  return (
                    <div 
                      key={item.name} 
                      onClick={() => item.sampleImage && setSelectedSample(item)}
                      className={`flex justify-between items-center group/item border-b border-limestone/5 pb-4 last:border-0 last:pb-0 ${item.sampleImage ? 'cursor-pointer' : 'cursor-default'}`}
                    >
                      <div className="flex items-center gap-4">
                        <motion.div 
                          whileHover={item.sampleImage ? { 
                            scale: 1.2, 
                            rotate: [0, -10, 10, 0],
                            backgroundColor: '#D4AF37',
                            color: '#0D0D0D'
                          } : {}}
                          className="w-10 h-10 rounded-full bg-limestone/5 flex items-center justify-center text-mustard/60 group-hover/item:text-mustard transition-colors"
                        >
                          <Icon size={16} />
                        </motion.div>
                        <div className="flex flex-col">
                          <motion.span 
                            whileHover={item.sampleImage ? { x: 5 } : {}}
                            className="text-sm font-medium text-limestone/60 group-hover/item:text-limestone transition-all"
                          >
                            {item.name}
                          </motion.span>
                          {item.sampleImage && (
                            <span className="text-[8px] font-sans font-bold uppercase tracking-widest text-mustard/40 group-hover/item:text-mustard transition-colors">Click for sample</span>
                          )}
                        </div>
                      </div>
                      <span className="font-serif italic font-bold text-mustard/80 group-hover/item:text-mustard transition-colors">{item.price}</span>
                    </div>
                  );
                })}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const ContactSection = () => {
  return (
    <section id="contact" className="py-40 bg-white relative">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 text-center">
        <motion.div
           initial={{ opacity: 0, y: 30 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
        >
          <h2 className="text-5xl md:text-9xl font-serif leading-none tracking-tighter mb-20 text-ink">
            Let’s craft <br />
            <span className="text-editorial">the uncommon</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 font-sans font-bold text-[11px] tracking-[0.2em] uppercase text-ink/40">
            <div className="flex flex-col gap-4 items-center">
              <Mail size={16} className="text-mustard" />
              <span>{CONTACT_INFO.email}</span>
            </div>
            <div className="flex flex-col gap-4 items-center">
              <Phone size={16} className="text-mustard" />
              <span>{CONTACT_INFO.phone}</span>
            </div>
          </div>
          
          <motion.a 
            href={`https://wa.me/${CONTACT_INFO.whatsapp}`}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.05 }}
            className="mt-24 h-48 w-48 rounded-full border border-ink/10 flex items-center justify-center mx-auto hover:bg-mustard hover:border-mustard transition-all group lg:scale-125"
          >
            <div className="flex flex-col items-center gap-2 group-hover:text-ink">
              <span className="font-sans font-bold text-[10px] tracking-widest uppercase">WhatsApp Me</span>
              <MessageCircle size={20} />
            </div>
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
};

const TestimonialsSection = () => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % TESTIMONIALS.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const next = () => setIndex((prev) => (prev + 1) % TESTIMONIALS.length);
  const prev = () => setIndex((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);

  return (
    <section className="py-32 bg-limestone border-t border-ink/5">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row justify-between items-end gap-12 mb-20">
          <div className="md:w-1/2">
            <span className="font-sans font-bold tracking-[0.3em] uppercase text-[10px] text-mustard mb-6 block">
              Client Praise
            </span>
            <h2 className="text-4xl md:text-7xl font-serif leading-[0.9] tracking-tight text-ink">
              What they <span className="italic font-light">say</span>
            </h2>
          </div>
          <div className="flex gap-4 mb-4">
            <button onClick={prev} className="w-12 h-12 rounded-full border border-ink/10 flex items-center justify-center hover:bg-mustard hover:border-mustard transition-all group">
              <ChevronRight className="rotate-180 group-hover:text-ink text-ink/40" size={20} />
            </button>
            <button onClick={next} className="w-12 h-12 rounded-full border border-ink/10 flex items-center justify-center hover:bg-mustard hover:border-mustard transition-all group">
              <ChevronRight className="group-hover:text-ink text-ink/40" size={20} />
            </button>
          </div>
        </div>

        <div className="relative min-h-[400px] flex items-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={index}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="w-full max-w-4xl mx-auto flex flex-col items-center text-center px-6"
            >
              <Quote className="text-mustard mb-12 opacity-20" size={60} />
              <p className="text-2xl md:text-5xl font-serif italic text-ink leading-tight mb-16 tracking-tight">
                "{TESTIMONIALS[index].quote}"
              </p>
              <div className="flex flex-col items-center gap-4">
                <img 
                  src={TESTIMONIALS[index].image} 
                  alt={TESTIMONIALS[index].name}
                  className="w-20 h-20 rounded-full grayscale hover:grayscale-0 transition-all duration-500 border-2 border-mustard/20 p-1"
                  referrerPolicy="no-referrer"
                />
                <div className="text-center">
                  <h4 className="font-sans font-bold text-sm uppercase tracking-[0.2em] text-ink mb-1">{TESTIMONIALS[index].name}</h4>
                  <p className="font-serif italic text-mustard text-sm">{TESTIMONIALS[index].role}</p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
          
          {/* Progress Indicators */}
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 flex gap-2">
            {TESTIMONIALS.map((_, i) => (
              <button 
                key={i}
                onClick={() => setIndex(i)}
                className={`h-1 transition-all duration-500 rounded-full ${index === i ? 'w-12 bg-mustard' : 'w-4 bg-ink/10'}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-limestone pt-32 pb-12 overflow-hidden border-t border-ink/5">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12">
        <div className="flex flex-col lg:flex-row justify-between items-start gap-20 mb-32">
          <div className="max-w-md">
            <div className="flex items-center gap-3 mb-12">
              <div className="w-8 h-8 rounded-full border border-ink flex items-center justify-center font-serif font-bold text-xs">M</div>
              <span className="font-sans font-bold tracking-[0.2em] uppercase text-xs">The Mustard Graphics</span>
            </div>
            <p className="text-2xl font-serif leading-relaxed mb-12 text-ink/80">
              Creative Design Services for individuals and businesses ready to <span className="italic">stand out</span>.
            </p>
            <div className="flex gap-8">
              <a href={CONTACT_INFO.facebook} target="_blank" rel="noopener noreferrer" className="text-ink/30 hover:text-mustard transition-colors">
                <Facebook size={18} />
              </a>
              <a href={CONTACT_INFO.instagram} target="_blank" rel="noopener noreferrer" className="text-ink/30 hover:text-mustard transition-colors">
                <Instagram size={18} />
              </a>
              <a href={CONTACT_INFO.twitter} target="_blank" rel="noopener noreferrer" className="text-ink/30 hover:text-mustard transition-colors">
                <Twitter size={18} />
              </a>
              <a href={CONTACT_INFO.linkedin} target="_blank" rel="noopener noreferrer" className="text-ink/30 hover:text-mustard transition-colors">
                <Linkedin size={18} />
              </a>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-20 font-sans text-[10px] font-bold tracking-[0.2em] uppercase">
            <div className="flex flex-col gap-6">
              <p className="text-ink/20">Studio</p>
              <a href="#portfolio" className="hover:text-mustard">Portfolio</a>
              <a href="#about" className="hover:text-mustard">About</a>
              <a href="#services" className="hover:text-mustard">Services</a>
            </div>
            <div className="flex flex-col gap-6">
              <p className="text-ink/20">Connect</p>
              <a href={CONTACT_INFO.facebook} target="_blank" rel="noopener noreferrer" className="hover:text-mustard">Facebook</a>
              <a href={CONTACT_INFO.instagram} target="_blank" rel="noopener noreferrer" className="hover:text-mustard">Instagram</a>
              <a href={`https://wa.me/${CONTACT_INFO.whatsapp}`} target="_blank" rel="noopener noreferrer" className="hover:text-mustard">WhatsApp</a>
            </div>
            <div className="flex flex-col gap-6">
              <p className="text-ink/20">Contact</p>
              <p className="text-ink lowercase">{CONTACT_INFO.email}</p>
              <p className="text-ink">{CONTACT_INFO.phone}</p>
            </div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-ink/5 gap-4">
          <p className="text-[9px] font-sans font-bold uppercase tracking-[0.3em] text-ink/20">
            The Mustard Graphics © 2024 / Built for Professionals
          </p>
          <p className="text-[9px] font-sans font-bold uppercase tracking-[0.3em] text-ink/20 flex gap-4">
            <span>Official Joen Jiraini Business</span>
            <span className="text-mustard">Open for Orders</span>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default function App() {
  return (
    <div className="selection:bg-mustard selection:text-ink relative">
      <div className="grain" />
      <CustomCursor />
      <StudioPulse />
      <Navbar />
      <Hero />
      <PortfolioGrid />
      <AboutSection />
      <VibeQuiz />
      <AIBrandLab />
      <MustardTouchSlider />
      <ROICalculator />
      <ServicesSection />
      <PackageBuilder />
      <TestimonialsSection />
      <ContactSection />
      
      <AIConsultant />
      <Footer />
      
      {/* Scroll Indicator */}
      <div className="fixed left-6 md:left-12 bottom-12 flex flex-col items-center gap-6 z-40">
        <div className="flex flex-col gap-4 font-sans font-bold text-[8px] tracking-[0.4em] uppercase [writing-mode:vertical-lr] text-ink/20 transform rotate-180">
          Mustard Graphics Ltd.
        </div>
        <div className="w-[1px] h-12 bg-ink/10" />
      </div>

      {/* Back to Top */}
      <motion.button
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className="fixed right-6 md:right-12 bottom-12 w-12 h-12 rounded-full border border-ink/5 flex items-center justify-center bg-white/50 backdrop-blur-sm z-40 hover:bg-mustard hover:text-ink transition-all"
      >
        <ArrowUpRight size={18} />
      </motion.button>
    </div>
  );
}
