export interface Product {
  id: string;
  name: string;
  tagline: string;
  category: "Stout" | "Non-Alcoholic" | "Herbal Blend" | "Spirits" | "RTD";
  description: string;
  longDescription: string;
  abv: string;
  tastingNotes: string[];
  ingredients: string[];
  colorTheme: string; // Tailwind gradient/accent class e.g. "from-amber-500 to-amber-950"
  textColor: string;
  serveTemp: string;
  imageFallback: string; // Beautiful SVG placeholder/abstract render of bottle
  heroHighlight: string;
}

export interface TimelineItem {
  year: string;
  title: string;
  description: string;
  category: "brewing" | "sustainability" | "innovation" | "corporate";
  stat?: string;
}

export interface LeadershipMember {
  id: string;
  name: string;
  title: string;
  roleType: "executive" | "board";
  bio: string;
  quote?: string;
}

export interface JobOpening {
  id: string;
  title: string;
  department: "Brewery Operations" | "Marketing & Brands" | "Corporate Relations" | "Finance & Legal" | "Sales & Distribution" | "Technology & Digital";
  location: "Ikeja, Lagos" | "Benin City, Edo" | "Remote (Nigeria)";
  type: "Full-Time" | "Graduate Trainee" | "Executive Contract";
  description: string;
  requirements: string[];
  benefits: string[];
}

export interface FinancialReport {
  id: string;
  title: string;
  year: string;
  category: "annual" | "quarterly" | "sustainability" | "governance";
  size: string;
  downloadUrl: string;
}

export interface NewsItem {
  id: string;
  title: string;
  summary: string;
  date: string;
  category: "brand" | "community" | "financial" | "sustainability";
  imageBg: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: string;
}
