/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Palette, Layers, Monitor, PenTool, Zap, Globe } from 'lucide-react';

export const PORTFOLIO_ITEMS = [
  {
    id: 1,
    title: "Aetheria",
    category: "Identity Systems",
    image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=800&h=1000&auto=format&fit=crop",
    description: "Multi-dimensional visual system for a high-tech venture capital firm."
  },
  {
    id: 2,
    title: "Miroir",
    category: "Digital Experience",
    image: "https://images.unsplash.com/photo-1635338166548-a00e572007f3?q=80&w=800&h=1000&auto=format&fit=crop",
    description: "An immersive e-commerce journey for luxury fragrance."
  },
  {
    id: 3,
    title: "Cenote",
    category: "Editorial Design",
    image: "https://images.unsplash.com/photo-1544256718-3bcf237f3974?q=80&w=800&h=1000&auto=format&fit=crop",
    description: "Biannual publication exploring subterranean architecture and arts."
  },
  {
    id: 4,
    title: "Prism",
    category: "Strategic Branding",
    image: "https://images.unsplash.com/photo-1563089145-599997674d42?q=80&w=800&h=1000&auto=format&fit=crop",
    description: "Repositioning a heritage jewelry house for a global audience."
  },
  {
    id: 5,
    title: "Verve",
    category: "Packaging Architecture",
    image: "https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&q=80&w=800&h=1000",
    description: "Sculptural vessel series for ultra-premium organic skincare."
  },
  {
    id: 6,
    title: "Synapse",
    category: "Art Direction",
    image: "https://images.unsplash.com/photo-1574169208507-84376144848b?auto=format&fit=crop&q=80&w=800&h=1000",
    description: "Conceptual creative direction for a sustainable tech collective."
  }
];

export const SERVICE_CATEGORIES = [
  {
    title: "Single Services",
    items: [
      { name: "Flyer", price: "KES 150", icon: "FileText", sampleImage: "https://images.unsplash.com/photo-1626785774573-4b799315345d?auto=format&fit=crop&q=80&w=800" },
      { name: "Poster", price: "KES 200", icon: "Image", sampleImage: "https://images.unsplash.com/photo-1572375927902-540e8cca1921?auto=format&fit=crop&q=80&w=800" },
      { name: "Logo", price: "KES 400", icon: "PenTool", sampleImage: "https://images.unsplash.com/photo-1583315757625-f6306e6710ee?auto=format&fit=crop&q=80&w=800" },
      { name: "Video Ad", price: "KES 400", icon: "Play", sampleImage: "https://images.unsplash.com/photo-1535016120720-40c646bebbfc?auto=format&fit=crop&q=80&w=800" }
    ]
  },
  {
    title: "Wholesale (Bulk)",
    items: [
      { name: "1 Dozen Flyers (12)", price: "KES 1,500", icon: "Files", sampleImage: "https://images.unsplash.com/photo-1562564055-71e051d33c19?auto=format&fit=crop&q=80&w=800" },
      { name: "1 Dozen Posters (12)", price: "KES 2,000", icon: "Layers", sampleImage: "https://images.unsplash.com/photo-1621600411688-4be93cd68504?auto=format&fit=crop&q=80&w=800" }
    ]
  },
  {
    title: "Packages",
    items: [
      { name: "Starter Pack (5 Flyers)", price: "KES 700", icon: "Package", sampleImage: "https://images.unsplash.com/photo-1616628114059-0111534079e2?auto=format&fit=crop&q=80&w=800" },
      { name: "Business Pack (5 Flyers + 1 Poster + 1 Video Ad)", price: "KES 1,200", icon: "Briefcase", sampleImage: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800" }
    ]
  },
  {
    title: "Social Media",
    items: [
      { name: "2 Posts", price: "KES 500", icon: "Share2", sampleImage: "https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?auto=format&fit=crop&q=80&w=800" },
      { name: "Weekly Content (10 Posts)", price: "KES 2,000", icon: "Calendar", sampleImage: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=800" },
      { name: "Monthly Management", price: "KES 5,000", icon: "Users", sampleImage: "https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&q=80&w=800" }
    ]
  },
  {
    title: "Other Services",
    items: [
      { name: "Business Cards", price: "KES 300", icon: "CreditCard", sampleImage: "https://images.unsplash.com/photo-1589330694653-90d0b06ab39b?auto=format&fit=crop&q=80&w=800" },
      { name: "Banners", price: "KES 500", icon: "Square", sampleImage: "https://images.unsplash.com/photo-1541746972996-4e0b0f43e02a?auto=format&fit=crop&q=80&w=800" },
      { name: "Brochures", price: "KES 300", icon: "BookOpen", sampleImage: "https://images.unsplash.com/photo-1574634534894-89d7576c8259?auto=format&fit=crop&q=80&w=800" },
      { name: "Photo Editing", price: "KES 200", icon: "Camera", sampleImage: "https://images.unsplash.com/photo-1542038784456-1ea8e935640e?auto=format&fit=crop&q=80&w=800" }
    ]
  }
];

export const CONTACT_INFO = {
  phone: "+254 708 535202",
  email: "joenjiraini008@gmail.com",
  whatsapp: "254708535202",
  facebook: "https://web.facebook.com/profile.php?id=61563183513084",
  instagram: "#",
  linkedin: "#",
  twitter: "#"
};

export const TESTIMONIALS = [
  {
    name: "Faith Mutua",
    role: "CEO, Pweza Logistics",
    quote: "The Mustard Graphics transformed our branding. Since the relaunch, our fleet recognition has doubled. Pure innovative genius.",
    image: "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&q=80&w=150&h=150"
  },
  {
    name: "Kwame Osei",
    role: "Founder, Akwaaba Tech",
    quote: "Joen's eye for modern African aesthetic is unparalleled. The visual system they built for our fintech app is world-class.",
    image: "https://images.unsplash.com/photo-1506277886164-e25aa3f4ef7f?auto=format&fit=crop&q=80&w=150&h=150"
  },
  {
    name: "Brenda Wanjiru",
    role: "Marketing Head, Rift Lifestyle",
    quote: "Working with Mustard Graphics was seamless. The video ads delivered were far beyond our expectations in terms of production value.",
    image: "https://images.unsplash.com/photo-1523824921871-d6f1a15151f1?auto=format&fit=crop&q=80&w=150&h=150"
  },
  {
    name: "Chidi Okafor",
    role: "Art Director, Lagos Creative",
    quote: "Mustard Graphics understands the pulse of digital Africa. Their design strategy is both calculated and deeply soulful.",
    image: "https://images.unsplash.com/photo-1507152832244-10d45c7eda57?auto=format&fit=crop&q=80&w=150&h=150"
  },
  {
    name: "Nanjala Wekesa",
    role: "Proprietor, Savanna Blooms",
    quote: "The packaging design for our organic tea line has opened doors to international markets. Truly elevated work.",
    image: "https://images.unsplash.com/photo-1621333100201-81765176299d?auto=format&fit=crop&q=80&w=150&h=150"
  }
];

export const CORE_PILLARS = [
  {
    title: "Brand Alchemy",
    description: "We don't just design logos; we build living, breathing visual languages that command loyalty and spark desire.",
    color: "#D4AF37",
    accent: "#F4EBD0"
  },
  {
    title: "Digital Fluidity",
    description: "Interfaces that respond as intuitively as a conversation. We map user journeys that lead directly to your goals.",
    color: "#0D0D0D",
    accent: "#D4AF37"
  },
  {
    title: "Strategic Impact",
    description: "Every pixel serves a purpose. We merge data-driven insights with raw artistic passion to ensure your message hits its mark.",
    color: "#F4EBD0",
    accent: "#0D0D0D"
  }
];

export const ABOUT_STORY = {
  title: "Founded on the Edge of Chaos and Order",
  description: "Mustard Graphics wasn't born in a boardroom. It was born in the pursuit of the 'Uncommon'—the belief that design should provoke, not just pacify. We are a collective of pixel-obsessed strategists based in Kenya, serving visionaries globally.",
  values: [
    { label: "Precision", value: "Every curve matters." },
    { label: "Vision", value: "Anticipating the next trend." },
    { label: "Soul", value: "Human-centric digital art." }
  ]
};
