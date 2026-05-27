import { Product, TimelineItem, LeadershipMember, JobOpening, FinancialReport, NewsItem, FAQItem } from "./types";

export const PRODUCTS_DATA: Product[] = [
  {
    id: "guinness-stout",
    name: "Guinness Foreign Extra Stout",
    tagline: "Brewed Bold. Crafted with Dark Roasted Malt.",
    category: "Stout",
    description: "The choice of generations. A rich, heavy, beautiful black stout with a bold, distinctive, and bitter-sweet smoky aroma, crafted inside our Ikeja brewhouse.",
    longDescription: "Guinness Foreign Extra Stout is a beer like no other—bold, intense, and deeply rewarding. It is brewed with more hops and roasted barley than traditional stouts to survive long journeys, which results in its famous intense bittersweet flavor. Beloved across West Africa and Nigeria since its first export in the 1950s, this iconic beverage represents the true soul of African craftsmanship.",
    abv: "7.5% ABV",
    tastingNotes: ["Dark Roasted Coffee", "Smoky Intense Malts", "Bitter Chocolate Undertone", "Smooth Creamy Head"],
    ingredients: ["Roasted Barley", "Premium In-Country Sorghum", "High-Alpha Bittering Hops", "Guinness Pure Yeast Culture"],
    colorTheme: "from-amber-500 via-amber-700 to-black",
    textColor: "text-amber-400",
    serveTemp: "6°C - 8°C (Perfectly Chilled)",
    imageFallback: "stout",
    heroHighlight: "Bordering on legendary, our Foreign Extra Stout is the definitive robust beverage of champions."
  },
  {
    id: "guinness-smooth",
    name: "Guinness Smooth",
    tagline: "The Velvety Smooth Dark Character.",
    category: "Stout",
    description: "A beautifully smooth Stout offering balanced bittersweet undertones and a silk-soft creamy texture, launched to inspire the modern Nigerian youth spirit.",
    longDescription: "Guinness Smooth is a modern twist on the classic stout, specifically brewed to deliver a refreshingly silky-smooth mouthfeel. First launched in Nigeria in 2019, it balances roasted malt notes with a lighter, easier finish that is perfect for late night celebrations, dynamic social gatherings, and creative networking environments.",
    abv: "5.0% ABV",
    tastingNotes: ["Subtle Dark Roast", "Sweet Caramel Honey", "Velvety Carbonation", "Balanced Light Finish"],
    ingredients: ["Vienna Malt", "Flaked Barley", "Local Sorghum", "Aromatic Cascade Hops"],
    colorTheme: "from-yellow-500 via-stone-800 to-zinc-950",
    textColor: "text-yellow-400",
    serveTemp: "5°C (Chilled)",
    imageFallback: "smooth",
    heroHighlight: "A contemporary masterpiece bringing silk-soft luxury to the classic Guinness roasted barley profile."
  },
  {
    id: "malta-guinness",
    name: "Malta Guinness",
    tagline: "Unleash Your Creative Natural Energy.",
    category: "Non-Alcoholic",
    description: "Nigeria's #1 premium non-alcoholic malt drink. Loaded with vitamins and real natural grain nourishment for the body and mind.",
    longDescription: "Malta Guinness is a non-alcoholic malt beverage packed with essential B-Vitamins (B1, B2, B3, B5, B6), nourishing nutrients, and premium ingredients. It is celebrated as the absolute catalyst of positive energy, creativity, and drive across Nigeria, designed to sustain busy everyday lifestyles without compromise.",
    abv: "0.0% ABV (Alcohol-Free)",
    tastingNotes: ["Rich Rich Melas Grain", "Creamy Vanilla Sweetness", "B-Vitamin Finish", "Robust Malt Aroma"],
    ingredients: ["Malted Barley", "In-Country Golden Maize", "Sucrose", "Vitamin Complex (B1, B2, B3, B5, B6)"],
    colorTheme: "from-amber-600 via-red-800 to-yellow-900",
    textColor: "text-yellow-300",
    serveTemp: "3°C - 4°C (Ice Cold)",
    imageFallback: "malta",
    heroHighlight: "Fueling the hustle and positive momentum of millions of energetic creative Nigerians every single day."
  },
  {
    id: "orijin",
    name: "Orijin Herbal Blend",
    tagline: "African Herbs. Bold Modern Heritage.",
    category: "Herbal Blend",
    description: "An incredibly vibrant, bittersweet alcohol blend. Crafted with standard African herbs, barks, and tropical fruits for deep tribal pride.",
    longDescription: "Orijin is a bittersweet herbal beverage that redefines the modern African drinking experience. Drawing deep inspiration from standard African native herbal traditions, it is masterfully blended using natural herbs, barks, roots, and citrus extracts. Orijin pays homage to African pride and represents a highly sophisticated modern expression of our cultural heritage.",
    abv: "6.0% ABV",
    tastingNotes: ["Aromatic Bitter Herbals", "Sweet Zesty Citrus", "Earthy Wood Bark", "Crisp Clean Finish"],
    ingredients: ["Pure Neutral Alcohol", "Natural Ginger Extracts", "Kola Nut Infusion", "African Bark Extract", "Citrus Peels"],
    colorTheme: "from-emerald-500 via-teal-850 to-stone-950",
    textColor: "text-emerald-400",
    serveTemp: "4°C (Over Cubed Ice)",
    imageFallback: "orijin",
    heroHighlight: "A celebratory tribal fusion of botanical wisdom and urban energy, uniquely Nigerian."
  },
  {
    id: "smirnoff-ice",
    name: "Smirnoff Ice Double Black",
    tagline: "Crisp Vodka Seltzer with an Energetic Guardian Kick.",
    category: "RTD",
    description: "Double black premium ready-to-drink vodka blend loaded with zesty citrus notes and punchy Guarana, designed for nightlife excellence.",
    longDescription: "Smirnoff Ice Double Black is a high-octane formulation combining world-famous triple-distilled Smirnoff Vodka with a citrus smash and extracts of natural Guarana. Highly carbonated, refreshingly tart, and designed for electric nightlife spaces, this premium RTD has carved a robust niche among style-conscious urban Nigerians.",
    abv: "5.5% ABV",
    tastingNotes: ["Sharp Zesty Lime", "Premium Grain Vodka", "Guarana Energy Tone", "Clean Carbonated Pop"],
    ingredients: ["Smirnoff Grain Vodka", "Guarana Extract", "Citric Acid", "Carbonated Spring Water"],
    colorTheme: "from-zinc-500 via-red-650 to-stone-900",
    textColor: "text-red-400",
    serveTemp: "2°C - 4°C (Sub Zero)",
    imageFallback: "smirnoff",
    heroHighlight: "The ultimate catalyst of electronic music scenes, urban sound systems, and midnight exploration."
  },
  {
    id: "gordons-sunset",
    name: "Gordon's Moringa Citrus Blend",
    tagline: "The World's Dry Gin Crafted with Green African Botanical Wisdom.",
    category: "Spirits",
    description: "The classic London Dry Gin infused with native green Moringa leaves and sweet, sunny citrus elements. Made for premium cocktails.",
    longDescription: "Gordon's Moringa is an exceptional innovation. It fuses the world's best-selling London Dry Gin—celebrated for its sharp, aromatic juniper notes—with standard local African Moringa herbal leaf extracts and zesty Nigerian citrus. The results are a bright, highly refreshing herbal gin tailored for exquisite sunset highballs.",
    abv: "40.0% ABV",
    tastingNotes: ["Sharp Juniper Berry", "Earthy Green Moringa Leaf", "Zesty Red Orange", "Earthy Botanical Crispness"],
    ingredients: ["Gordon's Grain Distillate", "Wild Juniper Botanicals", "Moringa Leaf Extracts", "Citrus Essential Oils"],
    colorTheme: "from-emerald-400 via-amber-800 to-stone-950",
    textColor: "text-emerald-300",
    serveTemp: "Room Temperature (Stirred in Gin & Tonic)",
    imageFallback: "gordons",
    heroHighlight: "Our high-end spirit innovation bridging world-leading distilling with native vegetation."
  }
];

export const TIMELINE_DATA: TimelineItem[] = [
  {
    year: "1950",
    title: "First Nigerian Shipments",
    description: "The first bottle of Guinness Foreign Extra Stout lands on Nigerian shores, instantly captured by elite social circles for its distinct energy.",
    category: "corporate",
    stat: "1st Export"
  },
  {
    year: "1962",
    title: "The Ikeja Brewery Breakthrough",
    description: "Incorporation of Guinness Nigeria PLC and construction of our landmark Ikeja Brewery, the first state-of-the-art facility built outside the UK.",
    category: "brewing",
    stat: "Historic Milestone"
  },
  {
    year: "1974",
    title: "Benin City Expansion",
    description: "Due to overwhelming market demand, a secondary high-speed brewing plant is commissioned in Benin City, Edo State, hiring hundreds of local operators.",
    category: "brewing",
    stat: "+100% Capacity"
  },
  {
    year: "1984",
    title: "Malta Guinness Launch",
    description: "Guinness Nigeria invents Malta Guinness, a non-alcoholic malt beverage designed specifically to fuel Nigerian productivity and youthful creative energy.",
    category: "innovation",
    stat: "#1 Malt Drink"
  },
  {
    year: "2012",
    title: "Local Farmer Sourcing Pledge",
    description: "Pioneered the 'Local Raw Materials' program, committing to substitute imported grains with 100% locally-grown Nigerian Sorghum and Maize.",
    category: "sustainability",
    stat: "80% Local Gain"
  },
  {
    year: "2019",
    title: "Launch of Guinness Smooth",
    description: "Guinness Smooth is launched in Lagos—introducing an ultra-velvety, easy-drinking stout variant optimized for modern social lounges.",
    category: "innovation",
    stat: "Younger Demographics"
  },
  {
    year: "2026",
    title: "Society 2030 Net Zero Goals",
    description: "Transitioning our manufacturing facilities to solar arrays, bio-gas water treatment, and completing the national 'Water for Life' target.",
    category: "sustainability",
    stat: "Net Zero Ready"
  }
];

export const LEADERSHIP_DATA: LeadershipMember[] = [
  {
    id: "omobola-johnson",
    name: "Dr. Omobola Johnson",
    title: "Chairman, Board of Directors",
    roleType: "board",
    bio: "Dr. Omobola Johnson is a highly distinguished Nigerian state administrator and technologist. Having served as Nigeria's Minister of Communication Technology, she leads board-level compliance and robust governance systems with a strong technology-first philosophy.",
    quote: "Governance is not about constraints; it is about building a globally competitive, ethical container for Nigerian industrial excellence to rise."
  },
  {
    id: "adebayo-alli",
    name: "Adebayo Alli",
    title: "Managing Director / Chief Executive Officer",
    roleType: "executive",
    bio: "Adebayo is an elite executive with over 20 years of fast-moving consumer goods leadership in multiple global Diageo markets. Since taking the helm as CEO, he has expedited direct operational automation, championed sustainable in-country sourcing, and redefined brand marketing strategies.",
    quote: "We brew with purpose, courage, and bold African craftsmanship. Our goal is simple: continue setting records of global beverage leadership."
  },
  {
    id: "rotimi-odunsanya",
    name: "Rotimi Odunsanya",
    title: "Director of Brewery Operations",
    roleType: "executive",
    bio: "Rotimi heads our massive automated plants in Ikeja and Benin. Trained in elite European brewing academies, he leads our precision engineering efforts and guides our transformation into a zero-emissions manufacturer.",
    quote: "Our factories combine standard artisan brewing integrity with high-speed digital twin telemetry sensors."
  },
  {
    id: "efe-omatsola",
    name: "Efe Omatsola",
    title: "Marketing & Strategy Director",
    roleType: "executive",
    bio: "Efe leads portfolio growth, creative sponsorships, and digital campaigns. Under her leadership, Orijin became a globally recognized African brand and Malta Guinness became the undisputed sponsor of Nigeria's digital content economy.",
    quote: "We don't sell drinks. We represent cultural movements, confident identities, and deep emotional narratives."
  },
  {
    id: "olawale-adedeji",
    name: "Olawale Adedeji",
    title: "Chief Financial Officer (CFO)",
    roleType: "executive",
    bio: "Olawale is a world-class charted accountant with deep international expertise in corporate finance, treasury management, and corporate strategy, ensuring stellar investment returns and fiscal governance of our publicly traded assets.",
    quote: "Our sound capital allocation framework and high-growth beverage portfolio ensure sustainable economic dividends."
  }
];

export const CAREERS_DATA: JobOpening[] = [
  {
    id: "gn-ops-092",
    title: "Lead Automation & SCADA Controls Engineer",
    department: "Brewery Operations",
    location: "Ikeja, Lagos",
    type: "Full-Time",
    description: "Manage and optimize high-speed automated packaging lines and SCADA interfaces. You will program logic controllers, integrate real-time sensors, and streamline our transition to autonomous smart water-recycling grids.",
    requirements: [
      "B.Eng in Electrical/Electronic, Mechatronics, or Automation Engineering.",
      "4+ years experience managing Siemens TIA Portal, industrial communication networks (Profibus, Industrial Ethernet), and digital twin interfaces.",
      "Clear commitment to physical safety standards and operational precision."
    ],
    benefits: [
      "Highly competitive enterprise salary with performance increments.",
      "Premium family health insurance & retirement savings contribution.",
      "Bi-annual training rotations inside global Diageo packaging hubs in Europe."
    ]
  },
  {
    id: "gn-mkt-012",
    title: "Global Brand Manager - Orijin & Herbals Portfolio",
    department: "Marketing & Brands",
    location: "Remote (Nigeria)",
    type: "Full-Time",
    description: "Own the overarching creative identity and market expansion of Africa's premier herbal beverage. You will deploy multimillion-naira cultural sponsorships, manage relationships with global artists, and launch Orijin across modern diaspora markets.",
    requirements: [
      "B.Sc of Marketing, Communications, or Business Administration (MBA preferred).",
      "Proven track record delivering viral digital-first campaigns and high-end experiential activations within West Africa.",
      "Deep, authentic respect and organic connection to Nigerian street culture and native heritage."
    ],
    benefits: [
      "Direct creative ownership of an iconic award-winning beverage brand.",
      "Flexible hybrid and remote workspace provisions.",
      "Generous travel and entertainment allowances."
    ]
  },
  {
    id: "gn-esg-041",
    title: "Corporate ESG & Sustainability Lead",
    department: "Corporate Relations",
    location: "Ikeja, Lagos",
    type: "Full-Time",
    description: "Lead Guinness Nigeria’s sustainability agenda. You will direct the national 'Water for Life' programs, audit carbon accounting and bio-gas systems, and forge deep collaborative frameworks with international environmental agencies.",
    requirements: [
      "M.Sc of Environmental Sciences, ESG, Corporate Governance, or Public Policy.",
      "3+ years managing industrial sustainability reporting (GRI standards), circular packaging programs, or NGO partnerships.",
      "Superior writing skills and experience negotiating high-level government regulations."
    ],
    benefits: [
      "High visibility with direct influence on national community welfare.",
      "Opportunity to act as chief spokesperson in regional climate-action assemblies.",
      "Full corporate wellness benefits and gym memberships."
    ]
  },
  {
    id: "gn-sales-105",
    title: "National HORECA & Off-Trade Distribution Lead",
    department: "Sales & Distribution",
    location: "Benin City, Edo",
    type: "Full-Time",
    description: "Scale our distribution matrix. You will manage partnerships with elite regional distributors, oversee wholesale pricing plans, and execute visual trade displays for modern supermarkets and high-end clubs.",
    requirements: [
      "B.Sc/HND in Business, Finance, or Social Sciences.",
      "Deep understanding of the Nigerian FMCG supply chain, key distributor psychology, and route-to-market systems.",
      "Excellent financial calculation and negotiation skills."
    ],
    benefits: [
      "Favorable commission bonuses tied to national sales targets.",
      "Allocated corporate operational SUV and fuel allowance.",
      "Continuous direct mentoring with executive sales directors."
    ]
  }
];

export const FINANCIAL_REPORTS: FinancialReport[] = [
  {
    id: "rep-2025-annual",
    title: "Guinness Nigeria PLC Annual Report & Accounts 2025",
    year: "2025",
    category: "annual",
    size: "8.4 MB (PDF)",
    downloadUrl: "#"
  },
  {
    id: "rep-2024-esg",
    title: "Diageo Society 2030 ESG Progress Log - Nigeria Chapter",
    year: "2024",
    category: "sustainability",
    size: "4.2 MB (PDF)",
    downloadUrl: "#"
  },
  {
    id: "rep-2025-q3",
    title: "Financial Statement for the Third Quarter Ended March 2025",
    year: "2025",
    category: "quarterly",
    size: "2.1 MB (PDF)",
    downloadUrl: "#"
  },
  {
    id: "rep-2025-gov",
    title: "Corporate Governance & Ethics Compliance Charter 2025",
    year: "2025",
    category: "governance",
    size: "1.7 MB (PDF)",
    downloadUrl: "#"
  }
];

export const NEWS_DATA: NewsItem[] = [
  {
    id: "news-001",
    title: "Guinness Nigeria Commissions Multi-Billion Naira Biomass Plant at Benin Brewery",
    summary: "In direct alignment with our eco-targets, the newly loaded biomass utility plant completely replaces fossil fuels with organic wood shavings, cutting carbon emissions by 40%.",
    date: "May 10, 2026",
    category: "sustainability",
    imageBg: "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "news-002",
    title: "Orijin Herbal Brand Unveils 'Orijinal’ Cultural Arts Grants in Partnership with local creators",
    summary: "Our flagship heritage brand announces a 50 Million Naira creative grant database to fund the preservation of standard native wood carving and bead-working arts across Lagos and Enugu.",
    date: "April 28, 2026",
    category: "brand",
    imageBg: "https://images.unsplash.com/photo-1536924940846-227afb31e2a5?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "news-003",
    title: "Guinness Nigeria Announces Sound Q3 2025 Financial Performance on NGX",
    summary: "Driven by robust premiumization of spirits and high-volume demand of Malta Guinness, our board declares steady revenue growth, outstripping local consumer-sector headwinds.",
    date: "April 15, 2026",
    category: "financial",
    imageBg: "https://images.unsplash.com/photo-1590283603385-17ffb3a7f29f?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "news-004",
    title: "Water for Life Initiative Welcomes 4th Major Micro-Water Project in underserved Enugu Communities",
    summary: "Adding to our long-running water stewardship, the clean water station will serve 15,000 farmers and households, minimizing waterborne illness indicators.",
    date: "March 22, 2026",
    category: "community",
    imageBg: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&q=80&w=800"
  }
];

export const FAQ_DATA: FAQItem[] = [
  {
    id: "faq-1",
    question: "How do I register to become an authorized distributor of Guinness Nigeria products?",
    answer: "Becoming a distributor requires submitting an application details form through our Partnerships portal, establishing proof of warehouse storage, vehicle logistics, and complying with local trade licensing requirements.",
    category: "Partnership"
  },
  {
    id: "faq-2",
    question: "Are Guinness Nigeria products brewed using local Nigerian agricultural ingredients?",
    answer: "Absolutely. In our pledge to local empowerment, we source up to 80% of our brewing starches locally, including premium Nigerian Sorghum, Maize, and Cassava, supporting thousands of smallholders.",
    category: "Brewhouse"
  },
  {
    id: "faq-3",
    question: "What is the corporate structure or relation of Guinness Nigeria PLC to Diageo?",
    answer: "Guinness Nigeria PLC is a publicly traded company on the Nigerian Exchange (NGX), governed by local board directors. Diageo PLC remains our majority shareholder with a 50.4% equity stake.",
    category: "Corporate"
  }
];
