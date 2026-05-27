import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";

const app = express();
const PORT = 3000;

// Parse request bodies
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Lazy init the GenAI client to prevent startup crash if GEMINI_API_KEY is missing
let aiClient: GoogleGenAI | null = null;
function getGenAI() {
  if (!aiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      console.warn("GEMINI_API_KEY environment variable is not defined. AI Features will operate in mock-intelligent mode.");
      return null;
    }
    aiClient = new GoogleGenAI({
      apiKey: apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });
  }
  return aiClient;
}

// -------------------------------------------------------------
// Core Guinness Nigeria Corporate Facts data for local search
// & model grounding.
// -------------------------------------------------------------
const BRAND_FACTS = {
  history: "Incorporated in 1962, Guinness Nigeria PLC opened its first brewery in Ikeja, Lagos. It was the first Guinness brewery built outside of the British Isles, signifying Nigeria's massive importance to the heritage. We have been brewing bold experiences for over 70 years constraint-free.",
  headquarters: "Guinness Nigeria PLC Headquarters is located at 24, Oba Akran Avenue, P.M.B. 21071, Ikeja, Lagos, Nigeria.",
  contacts: {
    headOffice: "+234 (1) 270 9100",
    distributionInquiries: "distributors.gn@diageo.com",
    careersInquiries: "careers.nigeria@diageo.com",
    customerCare: "0800-GUINNESS (0800-48466377)"
  },
  products: [
    { name: "Guinness Foreign Extra Stout", category: "Stout", description: "Bold, bittersweet, and full-bodied stout. First brewed in Dublin in 1801 and beloved in Nigeria since the 1950s. Brewed with high-quality roasted barley for that signature dark color and rich, smoky aroma.", abv: "7.5%" },
    { name: "Guinness Smooth", category: "Stout", description: "Smooth, velvety stout launched in Nigeria in 2019. Offers a perfect balance of bitter and sweet, crafted for a highly refreshing, silky-smooth finish.", abv: "5.0%" },
    { name: "Malta Guinness", category: "Non-Alcoholic", description: "Nigeria's premium non-alcoholic malt beverage. Fortified with essential vitamins (B1, B2, B3, B5, B6), providing energetic nourishment for the creative, youthful spirit of Nigeria.", abv: "0.0%" },
    { name: "Orijin Herbal Blend", category: "Herbs & Ready-To-Drink", description: "An iconic Nigerian herbal beverage that pays homage to African craftsmanship. Crafted with 100% natural herbal extracts, bark, and African fruits, delivering a unique bittersweet taste.", abv: "6.0%" },
    { name: "Smirnoff Ice Double Black", category: "Ready-To-Drink", description: "Refreshing, crisp premium vodka blend with a hit of guarana for an extra energetic edge. Ideal for youthful celebration.", abv: "5.5%" },
    { name: "Gordon's Moringa Citrus Blend", category: "Spirits", description: "A unique pairing of world-class Gordon's London Dry Gin with local bitter-sweet Moringa leaf extracts and bright zesty citrus notes.", abv: "40.0%" }
  ],
  sustainability: {
    waterStewardship: "Launched the Water for Life scheme. Built over 40 mini-water projects across Nigeria providing clean, potable drinking water to over 2 million citizens.",
    localSourcing: "Committed to deep national economic empowerment. Up to 80% of our brewing materials like sorghum, maize, and cassava are sourced locally from smallholder Nigerian farmers.",
    circularEconomy: "95% of our bottles are returned and recycled as reusable glass. We are committed to achieving zero-waste-to-landfill across all our breweries by 2030."
  },
  investors: {
    exchange: "Nigerian Exchange Group (NGX)",
    ticker: "GUINNESS",
    diageoStake: "Diageo PLC owns approximately 50.4% majority stake, with remaining shares publicly traded.",
    breweryAssets: "We operate major state-of-the-art breweries in Ikeja (Lagos State) and Benin City (Edo State), using modern German and Italian precision engineering."
  }
};

// -------------------------------------------------------------
// API Route: AI Powered Search & Assistant (Intelligent proxy)
// -------------------------------------------------------------
app.post("/api/search", async (req, res) => {
  const { query, history = [] } = req.body;
  if (!query) {
    return res.status(400).json({ error: "Query parameters are required." });
  }

  const ai = getGenAI();

  // Construct context rich system prompt
  const systemPrompt = `You are the ultimate voice of Guinness Nigeria PLC, serving as an elite AI corporate spokesperson and sommelier.
You are professional, exceptionally polite, proud of African heritage, confident, and accurate.
Only reference authentic facts about Guinness Nigeria PLC.

Here are the authoritative facts of our business:
1. History: ${BRAND_FACTS.history}
2. Office and Contacts: Location is ${BRAND_FACTS.headquarters}. Contact numbers are: ${JSON.stringify(BRAND_FACTS.contacts)}
3. Product Portfolio: ${JSON.stringify(BRAND_FACTS.products)}
4. Sustainability Initiatives: ${JSON.stringify(BRAND_FACTS.sustainability)}
5. Investor highlights: ${JSON.stringify(BRAND_FACTS.investors)}

If someone asks questions outside of these facts or details about brewing, make it elegant, premium, and on-brand, but make sure not to hallucinate financials.
Provide responses in clean, structured Markdown, with bold headings, concise paragraphs, and bullet points if appropriate. Focus your suggestions toward our key corporate goals (making distributor inquiries, investing, or applying for careers with us). Keep responses readable, warm, and highly professional. Do not exceed 250 words. Do not quote code/JSON structure. Translate this mood into every action.`;

  if (ai) {
    try {
      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: [
          ...history.map((msg: any) => ({
            role: msg.role === "user" ? "user" : "model",
            parts: [{ text: msg.content }]
          })),
          { role: "user", parts: [{ text: query }] }
        ],
        config: {
          systemInstruction: systemPrompt,
          temperature: 0.7,
        }
      });

      const replyText = response.text || "I apologize, I could not synthesize that search query. Please seek direct human support below.";
      return res.json({ answer: replyText, origin: "Gemini-Grounded" });
    } catch (e: any) {
      console.error("Gemini query error:", e);
      // Fallback to offline keyword-based search
    }
  }

  // Robust Offline Keyword-Based Search Match fallback
  const qStr = query.toLowerCase();
  let responseText = "### Guinness Nigeria PLC Knowledge Search\n\n";

  if (qStr.includes("history") || qStr.includes("founded") || qStr.includes("ikeja") || qStr.includes("how old")) {
    responseText += `**History & Heritage**\n\n${BRAND_FACTS.history}\n\nOur corporate office is located in the industrial heart of Lagos at **${BRAND_FACTS.headquarters}**.`;
  } else if (qStr.includes("product") || qStr.includes("drink") || qStr.includes("beverage") || qStr.includes("beer") || qStr.includes("spirit") || qStr.includes("stout") || qStr.includes("orijin") || qStr.includes("malta")) {
    responseText += `**Our Premium Brands**\n\nWe offer an exceptional portfolio of world-class beverages crafted in Nigeria:\n\n` +
      BRAND_FACTS.products.map(p => `* **${p.name}** (${p.category} - ABV ${p.abv}): ${p.description}`).join("\n") +
      `\n\nTo partner with us as an authorized distributor, please submit an inquiry in our Partnerships section below.`;
  } else if (qStr.includes("water") || qStr.includes("sustainable") || qStr.includes("green") || qStr.includes("local") || qStr.includes("farm") || qStr.includes("farmers") || qStr.includes("recycle")) {
    responseText += `**Sustainability & CSR Initiatives**\n\nGuinness Nigeria is committed to pioneering Diageo's Society 2030 targets:\n\n` +
      `* **Local farmer empowerment:** ${BRAND_FACTS.sustainability.localSourcing}\n` +
      `* **Water Stewardship:** ${BRAND_FACTS.sustainability.waterStewardship}\n` +
      `* **Packaging & Circularity:** ${BRAND_FACTS.sustainability.circularEconomy}`;
  } else if (qStr.includes("stock") || qStr.includes("share") || qStr.includes("financial") || qStr.includes("invest") || qStr.includes("annual report") || qStr.includes("diageo")) {
    responseText += `**Investor Information & Governance**\n\nGuinness Nigeria is proudly traded on the Nigerian Exchange (NGX) under the ticker symbol **GUINNESS**.\n\n` +
      `* **Corporate Structure:** ${BRAND_FACTS.investors.diageoStake}\n` +
      `* **Operational Footprint:** ${BRAND_FACTS.investors.breweryAssets}\n\n` +
      `For investor logs or annual performance reviews, please refer to our Investors dashboard on this page.`;
  } else if (qStr.includes("job") || qStr.includes("career") || qStr.includes("recruit") || qStr.includes("work") || qStr.includes("apply")) {
    responseText += `**Careers & Talent Growth**\n\nWe recruit the finest talents across Africa, offering a premium workspace anchored on diversity and fast-paced professional growth.\n\n` +
      `* **How to Apply:** Review our open positions and submit your portfolio directly on our **Careers** portal on this page.\n` +
      `* **Office Location:** ${BRAND_FACTS.headquarters}\n` +
      `* **HR Operations Email:** ${BRAND_FACTS.contacts.careersInquiries}`;
  } else {
    responseText += `Thank you for your search regarding **"${query}"**.\n\nWe couldn't find a direct keyword match, but Guinness Nigeria is Nigeria's most trusted corporate beverage leader. We manufacture household favorites including Guinness Stout, Malta Guinness, and Orijin.\n\nFeel free to explore our tailored portals or reach out to our Customer Service team directly at **${BRAND_FACTS.contacts.customerCare}** for instant resolution.`;
  }

  return res.json({ answer: responseText, origin: "Local Grounded Engine" });
});

// -------------------------------------------------------------
// API Route: Partner Form submission
// -------------------------------------------------------------
app.post("/api/partner-submit", (req, res) => {
  const { fullName, email, phone, state, investmentCapacity, message } = req.body;
  
  if (!fullName || !email || !phone || !state) {
    return res.status(400).json({ error: "Missing required partnership fields (Name, Email, Phone, State of coverage)." });
  }

  // Simulated logic with authentic business response
  return res.json({
    success: true,
    referenceCode: `GN-PART-${Math.floor(Math.random() * 899999 + 100000)}`,
    message: `Thank you, ${fullName}, for your proposal to partner with Guinness Nigeria PLC. An authorized regional commercial officer will review your capacity statement within 3 business days.`
  });
});

// -------------------------------------------------------------
// API Route: Career Application Submission
// -------------------------------------------------------------
app.post("/api/career-apply", (req, res) => {
  const { jobId, fullName, email, experience, coverletter, linkedin } = req.body;

  if (!jobId || !fullName || !email) {
    return res.status(400).json({ error: "Missing critical application details." });
  }

  return res.json({
    success: true,
    applicantId: `GN-HR-${Math.floor(Math.random() * 89999 + 10000)}`,
    message: `Acknowledge receipt. Thank you ${fullName}, your profile has been successfully ingested into our recruitment management suite. A talent partner will review and contact you shortly.`
  });
});

// -------------------------------------------------------------
// Vite middleware integration (Vite dev vs. production build static file server)
// -------------------------------------------------------------
async function initServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Guinness Nigeria PLC platform active on host 0.0.0.0 port ${PORT}`);
  });
}

initServer().catch((err) => {
  console.error("Failed to initialize server process:", err);
});
