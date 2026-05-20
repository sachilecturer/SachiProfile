import React, { useState, useEffect } from "react";
import { Download, Mail, Award, BookOpen, Code, Lightbulb, MapPin, ExternalLink } from "lucide-react";
import { sabyasachiProfile } from "../data";
import sabyasachiProfileImg from "../assets/images/sabyasachi_profile_1779259079272.png";

interface HeroSectionProps {
  isBengali: boolean;
  onContactClick: () => void;
}

export default function HeroSection({ isBengali, onContactClick }: HeroSectionProps) {
  const [typedText, setTypedText] = useState("");
  const [phraseIdx, setPhraseIdx] = useState(0);
  const [charIdx, setCharIdx] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  const phrasesEn = [
    "ICT Educator",
    "Technology Enthusiast",
    "Web Developer",
    "Digital Learning Advocate"
  ];

  const phrasesBn = [
    "আইসিটি শিক্ষাবিদ",
    "প্রযুক্তি অনুরাগী",
    "ওয়েব ডেভেলপার",
    "ডিজিটাল শিক্ষা এডভোকেট"
  ];

  const phrases = isBengali ? phrasesBn : phrasesEn;

  // Typewriter effect Loop
  useEffect(() => {
    const currentPhrase = phrases[phraseIdx % phrases.length];
    let speed = isDeleting ? 30 : 80;

    if (!isDeleting && charIdx === currentPhrase.length) {
      speed = 1500; // Pause at the end
      setIsDeleting(true);
    } else if (isDeleting && charIdx === 0) {
      setIsDeleting(false);
      setPhraseIdx((prev) => prev + 1);
      speed = 400; // Pause before typing next
    }

    const timer = setTimeout(() => {
      setTypedText(
        isDeleting
          ? currentPhrase.substring(0, charIdx - 1)
          : currentPhrase.substring(0, charIdx + 1)
      );
      setCharIdx((prev) => (isDeleting ? prev - 1 : prev + 1));
    }, speed);

    return () => clearTimeout(timer);
  }, [charIdx, isDeleting, phraseIdx, phrases]);

  return (
    <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800/85 rounded-2xl overflow-hidden shadow-sm font-sans mb-8 select-none transition-all">
      
      {/* 1. Facebook-style Cover Photo Layout */}
      <div className="h-44 sm:h-60 w-full bg-gradient-to-r from-blue-700 via-indigo-600 to-indigo-950 relative overflow-hidden">
        {/* Subtle grid pattern background representing technical education */}
        <div className="absolute inset-0 opacity-15 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:16px_16px]" />
        
        {/* Glowing glass overlay ornaments */}
        <div className="absolute -top-12 -right-12 w-64 h-64 bg-blue-500/25 blur-3xl rounded-full" />
        <div className="absolute top-20 -left-12 w-48 h-48 bg-purple-500/20 blur-3xl rounded-full" />

        {/* Little college metadata label on cover banner */}
        <div className="absolute top-4 right-4 bg-white/10 dark:bg-black/20 backdrop-blur-md px-3 py-1.5 rounded-lg border border-white/10 text-[10px] sm:text-xs font-semibold text-white/90 uppercase tracking-widest font-mono flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-pulse" />
          {isBengali ? "ডুমুরিয়া কলেজ ডিরেক্টরি" : "Dumuria College Profile"}
        </div>
      </div>

      {/* 2. Overlapping LinkedIn-style Information Card Header */}
      <div className="px-6 pb-6 relative">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between -mt-16 sm:-mt-22 gap-5 mb-5">
          
          {/* Large Professional Profile Picture */}
          <div className="relative group">
            <div className="w-32 h-32 sm:w-40 sm:h-40 rounded-2xl overflow-hidden border-4 border-white dark:border-slate-900 shadow-xl bg-slate-100 relative z-10">
              <img
                src={sabyasachiProfileImg}
                alt="Sabyasachi Bairagi Portrait"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
              />
            </div>
            {/* Soft decorative ring */}
            <div className="absolute -inset-1 rounded-2xl bg-gradient-to-tr from-blue-500 to-indigo-600 opacity-20 blur group-hover:opacity-30 transition duration-300" />
          </div>

          {/* Action CTAs in Header Bar */}
          <div className="flex items-center gap-2.5 sm:mb-2 flex-wrap">
            {/* Download Resume Button */}
            <a
              href="/api/resume/download"
              className="flex items-center gap-2 px-4.5 py-2.5 bg-gradient-to-r from-blue-600 to-indigo-700 text-white rounded-xl text-xs font-semibold shadow-md shadow-indigo-600/10 hover:shadow-indigo-600/40 hover:-translate-y-0.5 active:translate-y-0 transition cursor-pointer"
            >
              <Download className="w-4 h-4 animate-bounce-slow" />
              <span>{isBengali ? "জীবনবৃত্তান্ত ডাউনলোড" : "Download Resume"}</span>
            </a>

            {/* Contact CTA */}
            <button
              onClick={onContactClick}
              className="flex items-center gap-2 px-4.5 py-2.5 bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-100 hover:bg-slate-200 dark:hover:bg-slate-700 text-xs font-semibold rounded-xl transition cursor-pointer"
            >
              <Mail className="w-4 h-4" />
              <span>{isBengali ? "যোগাযোগ করুন" : "Contact Me"}</span>
            </button>
          </div>
        </div>

        {/* Profile Details Container */}
        <div className="space-y-4">
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <h2 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight">
                {isBengali ? sabyasachiProfile.nameBn : sabyasachiProfile.name}
              </h2>
              {/* Interactive badge indicating Verified Teacher status */}
              <div className="px-2.5 py-0.5 bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 text-[10px] font-bold rounded-full border border-blue-100/50 dark:border-blue-800/30 flex items-center gap-1 uppercase">
                <Award className="w-3 h-3" />
                {isBengali ? "অনুমোদিত কর্মকর্তা" : "Lecturer Verified"}
              </div>
            </div>

            <p className="text-sm font-semibold text-slate-500 dark:text-slate-400 mt-1 flex items-center gap-1.5 flex-wrap">
              <span>{isBengali ? sabyasachiProfile.titleBn : sabyasachiProfile.title}</span>
              <span className="text-slate-300 dark:text-slate-700">•</span>
              <span className="text-blue-600 dark:text-blue-400 font-bold">{isBengali ? sabyasachiProfile.institutionBn : sabyasachiProfile.institution}</span>
              <span className="text-slate-300 dark:text-slate-700">•</span>
              <span className="flex items-center gap-1 break-all">
                <MapPin className="w-3.5 h-3.5 text-slate-400" />
                Khulna, Bangladesh
              </span>
            </p>
          </div>

          {/* Glassmorphism typing block */}
          <div className="bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-slate-800/40 dark:to-slate-800/20 px-4 py-3 rounded-xl border border-blue-100/50 dark:border-slate-800/50 flex items-center gap-2.5">
            <span className="w-2.5 h-2.5 rounded-full bg-blue-600 dark:bg-blue-400 animate-ping shrink-0" />
            <div className="text-xs sm:text-sm font-bold text-slate-700 dark:text-slate-200">
              {isBengali ? "বিশেষজ্ঞ:" : "Dynamic Title:"} <span className="text-blue-600 dark:text-blue-400 underline decoration-blue-500/20 font-mono animate-typing-blink pr-1">{typedText}</span>
            </div>
          </div>

          <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed max-w-3xl">
            {isBengali ? sabyasachiProfile.aboutTextBn : sabyasachiProfile.aboutText}
          </p>
          
          {/* Fast Credentials Hub */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
            <div className="p-3 bg-slate-50 dark:bg-slate-950 rounded-xl border border-slate-100 dark:border-slate-800 flex items-center gap-3">
              <BookOpen className="w-5 h-5 text-blue-500" />
              <div>
                <span className="text-[10px] text-slate-400 font-bold block">EXPERTISE</span>
                <span className="text-xs font-bold text-slate-700 dark:text-slate-200">{isBengali ? "আইসিটি কারিকুলাম" : "HSC ICT Program"}</span>
              </div>
            </div>
            <div className="p-3 bg-slate-50 dark:bg-slate-950 rounded-xl border border-slate-100 dark:border-slate-800 flex items-center gap-3">
              <Code className="w-5 h-5 text-indigo-500" />
              <div>
                <span className="text-[10px] text-slate-400 font-bold block">SOFTWARE BUILD</span>
                <span className="text-xs font-bold text-slate-700 dark:text-slate-200">{isBengali ? "পিএইচপি ও লারাভেল" : "Laravel Core Web"}</span>
              </div>
            </div>
            <div className="p-3 bg-slate-50 dark:bg-slate-950 rounded-xl border border-slate-100 dark:border-slate-800 flex items-center gap-3">
              <Lightbulb className="w-5 h-5 text-amber-500" />
              <div>
                <span className="text-[10px] text-slate-400 font-bold block">AI IN EDUCATION</span>
                <span className="text-xs font-bold text-slate-700 dark:text-slate-200">{isBengali ? "স্মার্ট টিচিং টুলস" : "AI Prompt Tutor"}</span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
