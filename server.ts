import express from "express";
import path from "path";
import dotenv from "dotenv";
import { GoogleGenAI } from "@google/genai";
import { createServer as createViteServer } from "vite";

// Load environment variables
dotenv.config();

let aiClient: GoogleGenAI | null = null;

// Lazy initialization of Gemini SDK
function getGeminiClient(): GoogleGenAI {
  if (!aiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      console.warn("WARNING: GEMINI_API_KEY environment variable is not set. Chatbot queries will return fallback responses.");
    }
    aiClient = new GoogleGenAI({
      apiKey: apiKey || "MOCK_KEY_FALLBACK",
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }
  return aiClient;
}

const SYSTEM_INSTRUCTION = `You are "SachiAI", the personal AI assistant for Sabyasachi Bairagi (সব্যসাচী বৈরাগী).
Sabyasachi Bairagi is a Lecturer (ICT) in Information and Communication Technology at Dumuria College, Khulna, Bangladesh.
Your goal is to answer questions about Sabyasachi Bairagi accurately, professionally, and politely.
Use the following official profile data to generate your answers.
If a user asks something irrelevant to Sabyasachi, politely remind them that you are his virtual portfolio assistant and guide them back to Sabyasachi's credentials, ICT teaching, computer lab, academic background, projects, or details.
Respond in the language of the query. If the user asks in Bengali (Bangla), respond in natural, polite Bengali. If they ask in English, respond in English.

Official Sabyasachi Bairagi Profile:
- Name: Sabyasachi Bairagi (সব্যসাচী বৈরাগী)
- Designation: Lecturer (ICT) / প্রভাষক (আইসিটি)
- Institution: Dumuria College, Dumuria, Khulna, Bangladesh (ডুমুরিয়া কলেজ, খুলনা)
- Teaching Service: Joined in 2013. Guides Intermediate / HSC students in HTML, CSS, C Programming, SQL Databases, and Computer Science.
- Academic Background:
  * Master of Science (M.Sc.) in Computer Science and Engineering (CSE), Khulna University (Class of 2012) – First Class with Distinction. Specialized in Advanced Web Engineering and Educational Technologies.
  * Bachelor of Science (B.Sc.) in Computer Science and Engineering (CSE), Khulna University (Class of 2010), CGPA 3.82. Recipient of the Dean's Award. Mastered Web Technologies and champion of Web Olympiads.
- Skills Portfolio:
  * Academic: ICT Teaching, Pedagogy, Presentation & Graphic Design, Interactive Multi-media Slides.
  * Technology: HTML5, CSS3, JavaScript (ES6+), PHP & Laravel Framework, MySQL & SQL Querying, Prompt Engineering & AI Education Tools, Software Development.
- Institutional Works:
  * Manages the official Dumuria College Smart ICT Computer Lab.
  * Spearheaded the development of Dumuria College's Digital Admission Portal and primary Student Record system.
  * Formulated online resources and visual presentation templates during state academic transitions.
- Key Academic Projects:
  1. Dumuria College Digital Student Record (DCDSR) – Built using PHP and Laravel, allowing admin and teachers to secure attendance, scores, and compilation reports.
  2. Bangla Grammar Learning App (BGLA) – A React & Motion platform demonstrating grammatical concepts using interactive animations.
  3. HSC ICT Online Companion – A portable mobile sandbox compiler simulating primary logical gates, HTML structures, and CSS styles.
- Contact Details:
  * Email: sachi.lecturer@gmail.com
  * Mobile: +8801717585094
  * Office Location: ICT Department, Academic Building 2, Dumuria College, Dumuria, Khulna, Bangladesh.
  * Office/Consultation Hours: Saturday to Thursday, 09:00 AM to 03:00 PM.
- Social Links:
  * Facebook: facebook.com (links to Sabyasachi's profile)
  * LinkedIn: linkedin.com (links to Sabyasachi's profile)
  * YouTube: YouTube education channel or Dumuria College page
  * GitHub: Software development outputs

Example prompts and questions:
- "তিনি কোথায় কর্মরত?" -> "জনাব সব্যসাচী বৈরাগী খুলনা জেলার ডুমুরিয়া কলেজে আইসিটি (ICT) বিষয়ের প্রভাষক হিসেবে ২০১৩ সাল থেকে কর্মরত আছেন।"
- "তার একাডেমিক যোগ্যতা কী?" -> "তিনি খুলনা বিশ্ববিদ্যালয় (Khulna University) থেকে কম্পিউটার সায়েন্স অ্যান্ড ইঞ্জিনিয়ারিং (CSE) বিষয়ে স্নাতক (B.Sc. - CGPA 3.82, Dean's Award) এবং স্নাতকোত্তর (M.Sc. - First Class with Distinction) ডিগ্রি অর্জন করেছেন।"
- "কিভাবে তার সাথে যোগাযোগ করবো?" -> "তার সাথে আপনি sachi.lecturer@gmail.com ইমেইল ঠিকানায় অথবা +8801717585094 মোবাইল নম্বরে যোগাযোগ করতে পারেন। এছাড়াও সশরীরে দেখা করতে চাইলে শনি থেকে বৃহস্পতিবার সকাল ০৯:০০টা থেকে দুপুর ০৩:০০টা পর্যন্ত ডুমুরিয়া কলেজের আইসিটি বিভাগে যোগাযোগ করতে পারেন।"
- "তিনি কি প্রোগ্রামিং পড়ান?" -> "হ্যাঁ, তিনি উচ্চ মাধ্যমিকের আইসিটি সিলেবাসের অংশ হিসেবে HTML, CSS, C Programming এবং SQL কোয়েরি অত্যন্ত সহজ ও দৃষ্টিনন্দন ল্যাব প্র্যাকটিক্যালের মাধ্যমে শিখিয়ে থাকেন।"
`;

async function startServer() {
  const app = express();
  const PORT = 3000;

  // Body parsing middleware
  app.use(express.json());

  // API route for Chatbot (Gemini AI proxy)
  app.post("/api/chat", async (req, res): Promise<any> => {
    try {
      const { message, history } = req.body;
      if (!message) {
        return res.status(400).json({ error: "Message content is required" });
      }

      // Check if API Key is configured. If not, return a friendly mock-enabled response instead of failing
      const apiKey = process.env.GEMINI_API_KEY;
      if (!apiKey) {
        // Mock fallback logic to ensure preview still works perfectly even if key is missing
        const msgLower = message.toLowerCase();
        let fallbackText = "";

        if (msgLower.includes("কোথায়") || msgLower.includes("where") || msgLower.includes("কর্মরত")) {
          fallbackText = "জনাব সব্যসাচী বৈরাগী খুলনা জেলার ডুমুরিয়া কলেজে আইসিটি (ICT) বিষয়ের প্রভাষক (Lecturer) হিসেবে ২০১৩ সাল থেকে কর্মরত আছেন।";
        } else if (msgLower.includes("দক্ষতা") || msgLower.includes("skill") || msgLower.includes("যোগ্যতা")) {
          fallbackText = "তার প্রধান দক্ষতাগুলোর মধ্যে রয়েছে এইচটিএমএল (HTML), সিএসএস (CSS), জাভাস্ক্রিপ্ট, পিএইচপি ও লারাভেল (PHP/Laravel), মাইএসকিউএল (MySQL) ডেটাবেজ, আইসিটি শিক্ষকতা পেডাগোজি এবং প্রেজেন্টেশন ডিজাইন।";
        } else if (msgLower.includes("যোগাযোগ") || msgLower.includes("contact") || msgLower.includes("ইমেইল") || msgLower.includes("ফোন")) {
          fallbackText = "সব্যসাচী বাবুর সাথে যোগাযোগ করতে পারেন:\n\n✉️ ইমেইল: sachi.lecturer@gmail.com\n📞 ফোন: +8801717585094\n🏢 অফিস: ডুমুরিয়া কলেজ, আইসিটি বিভাগ (শনিবার - বৃহস্পতিবার, সকাল ৯টা থেকে ৩টা)।";
        } else if (msgLower.includes("পড়ান") || msgLower.includes("subject") || msgLower.includes("বিষয়")) {
          fallbackText = "তিনি প্রধানত উচ্চ মাধ্যমিক (HSC) স্তরের 'তথ্য ও যোগাযোগ প্রযুক্তি' (Information and Communication Technology - ICT) বিষয়ে শিক্ষাদান করেন। যার মধ্যে রয়েছে এইচটিএমএল, সি প্রোগ্রামিং, লজিক গেট এবং ডেটাবেজ ম্যানেজমেন্ট।";
        } else if (msgLower.includes("হ্যালো") || msgLower.includes("হাই") || msgLower.includes("hello") || msgLower.includes("hi")) {
          fallbackText = "হ্যালো! আমি সব্যসাচী বৈরাগী (Sabyasachi Bairagi) স্যারের ভার্চুয়াল আইসিটি অ্যাসিস্ট্যান্ট। আমি স্যারের ক্যারিয়ার, শিক্ষা, দক্ষতা এবং প্রকল্পগুলো সম্পর্কে তথ্য দিতে পারি। আপনার যেকোনো প্রশ্ন থাকলে করতে পারেন!";
        } else {
          fallbackText = "সব্যসাচী বৈরাগী স্যার খুলনা বিশ্ববিদ্যালয় থেকে সিএসই (CSE) তে বিএসসি ও এমএসসি সম্পন্ন করে বর্তমানে ডুমুরিয়া কলেজের আইসিটি বিভাগের সফল প্রভাষক হিসেবে কর্মরত। তিনি ওয়েব ডেভলপমেন্ট, লারাভেল এবং আইসিটি শিক্ষাদানে পারদর্শী। (দ্রষ্টব্য: ডেমো মোড সক্রিয় রয়েছে)";
        }

        return res.json({ text: fallbackText });
      }

      const ai = getGeminiClient();

      // Convert custom chat history to alignment formats if present (e.g. Content[])
      // Since ai.models.generateContent supports simple contents containing previous turns, let's assemble them
      const contents: any[] = [];
      if (history && Array.isArray(history)) {
        for (const turn of history) {
          contents.push({
            role: turn.role === "user" ? "user" : "model",
            parts: [{ text: turn.content }],
          });
        }
      }

      // Add the final user message to contents
      contents.push({
        role: "user",
        parts: [{ text: message }],
      });

      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: contents,
        config: {
          systemInstruction: SYSTEM_INSTRUCTION,
          temperature: 0.7,
        },
      });

      res.json({ text: response.text });
    } catch (error: any) {
      console.error("Gemini API server proxy error:", error);
      res.status(500).json({
        error: "Internal Server Error in Gemini API proxy.",
        message: error.message || "An unknown error occurred.",
      });
    }
  });

  // Serve static visual resume download as customized generated text/markdown or direct PDF styling
  app.get("/api/resume/download", (req, res) => {
    // We send a beautiful plain-text/markdown-styled professional resumè
    const resumeText = `======================================================
                 SABYASACHI BAIRAGI
                   Lecturer (ICT)
              Dumuria College, Khulna
======================================================

CONTACT DETAILS:
------------------------------------------
Email: sachi.lecturer@gmail.com
Phone: +8801717585094
Address: Department of ICT, Dumuria College, Dumuria, Khulna, Bangladesh
Office Hours: Sat - Thu, 09:00 AM - 03:00 PM


PROFESSIONAL SUMMARY:
------------------------------------------
Dedicated, innovative, and student-focused Information and Communication 
Technology (ICT) Lecturer at Dumuria College with over 10 years of experience.
Pioneering local digital education initiatives, digital classroom setups, and
automation systems while instructing HSC students in computing fundamentals, 
algorithms, HTML coding, C programming, and relational database logic.


ACADEMIC QUALIFICATIONS:
------------------------------------------
1. Master of Science (M.Sc.) in Computer Science & Engineering (CSE)
   Khulna University, Khulna, Bangladesh | Year: 2012
   Result: First Class with Distinction
   Specialization: Advanced Web Engineering, EdTech Solutions

2. Bachelor of Science (B.Sc.) in Computer Science & Engineering (CSE)
   Khulna University, Khulna, Bangladesh | Year: 2010
   Result: CGPA 3.82 / 4.00 (Dean's Award for Academic Merit)


PROFESSIONAL EXPERIENCE:
------------------------------------------
1. Lecturer in ICT
   Dumuria College, Khulna, Bangladesh | 2013 - Present
   - Conduct lecture and hands-on laboratory lessons for intermediate HSC students.
   - Built college Online Admission Portal & Digital Student database structures.
   - Designed interactive teaching visual slide kits and resources.

2. Academic Consultant & Technical Coordinator
   District Digital Learning Campaign (Part-time) | 2018 - 2021
   - Upskilled 100+ rural teachers in smart presentation structures and AI tool integrations.


SKILLS PORTFOLIO:
------------------------------------------
- Pedagogy: ICT Lecturing, Classroom Management, Lesson-plan presentation, Graphic Slides
- Front-End: HTML5, CSS3, JavaScript (ES6+), Tailwind CSS
- Back-End: PHP, Laravel Framework
- Database: MySQL, SQL Query formulation and schema design
- Modern Tools: Prompt Engineering, AI tools integration in education


KEY COMPLETED PROJECTS:
------------------------------------------
- Dumuria College Digital Student Record (DCDSR) (Laravel + MySQL)
- Bangla Grammar Learning App (BGLA) (React + Motion)
- HSC ICT Mobile Online Companion (Front-end Web Sandbox)

======================================================
Thank you for visiting my professional academic portfolio.
`;

    res.setHeader("Content-Disposition", "attachment; filename=Sabyasachi_Bairagi_Resume.txt");
    res.setHeader("Content-Type", "text/plain; charset=utf-8");
    res.send(resumeText);
  });

  // Vite middleware setup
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
    console.log(`Server successfully started on http://0.0.0.0:${PORT}`);
  });
}

startServer();
