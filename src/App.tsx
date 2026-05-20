import React, { useState, useEffect } from "react";
import {
  Facebook,
  Linkedin,
  Youtube,
  Github,
  Mail,
  ArrowUp,
  Sparkles,
  BookOpen,
  Laptop,
  CheckCircle,
  Clock,
  ArrowRight,
  Phone
} from "lucide-react";

// Import custom sub-modules
import Navigation from "./components/Navigation";
import RightPanel from "./components/RightPanel";
import HeroSection from "./components/HeroSection";
import AboutSection from "./components/AboutSection";
import EducationSection from "./components/EducationSection";
import ExperienceSection from "./components/ExperienceSection";
import SkillsSection from "./components/SkillsSection";
import ProjectsSection from "./components/ProjectsSection";
import GallerySection from "./components/GallerySection";
import ResumeSection from "./components/ResumeSection";
import ContactSection from "./components/ContactSection";
import Chatbot from "./components/Chatbot";

export default function App() {
  const [isBengali, setIsBengali] = useState(false);
  const [isDark, setIsDark] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [showLoading, setShowLoading] = useState(true);
  const [showBackToTop, setShowBackToTop] = useState(false);

  // loading animation
  useEffect(() => {
    const timer = setTimeout(() => {
      setShowLoading(false);
    }, 1000);
    return () => clearTimeout(timer);
  }, []);

  // Update light/dark classes dynamically
  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
  }, [isDark]);

  // Track scrolling depth to update active menu highlights and show BackToTop button
  useEffect(() => {
    const handleScroll = () => {
      // Toggle back-to-top visibility
      if (window.scrollY > 400) {
        setShowBackToTop(true);
      } else {
        setShowBackToTop(false);
      }

      // Check current visible segment
      const sections = ["home", "about", "education", "experience", "skills", "projects", "gallery", "resume", "contact"];
      const scrollPos = window.scrollY + 120;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const top = element.offsetTop;
          const height = element.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleScrollToContact = () => {
    const contactSection = document.getElementById("contact");
    if (contactSection) {
      const topOffset = contactSection.getBoundingClientRect().top + window.scrollY - 85;
      window.scrollTo({ top: topOffset, behavior: "smooth" });
    }
  };

  const handleBackToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  if (showLoading) {
    return (
      <div
        id="academic-splash-screen"
        className="fixed inset-0 z-50 bg-slate-900 flex flex-col items-center justify-center font-sans gap-4"
      >
        <div className="relative">
          <div className="w-16 h-16 border-4 border-indigo-500/20 border-t-indigo-500 rounded-full animate-spin" />
          <div className="absolute inset-0 flex items-center justify-center font-black text-[13px] text-white">
            SB
          </div>
        </div>
        <div className="text-center">
          <h2 className="text-lg font-black text-white tracking-widest uppercase">
            Sabyasachi Bairagi
          </h2>
          <span className="text-xs text-slate-400 font-bold font-mono tracking-wider block mt-1.5 uppercase">
            Lecturer (ICT) • Dumuria College, Khulna
          </span>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f8fafc] dark:bg-slate-950 font-sans transition-colors duration-200">
      
      {/* Dynamic layouts wrapper */}
      <div className="w-full max-w-[1400px] mx-auto flex flex-col lg:flex-row relative">
        
        {/* LEFT NAV BAR / SIDEBAR (Desktop sidebar, mobile header) */}
        <Navigation
          isBengali={isBengali}
          setIsBengali={setIsBengali}
          isDark={isDark}
          setIsDark={setIsDark}
          activeSection={activeSection}
        />

        {/* --- MAIN PAGE CONTENT COLUMN --- */}
        <main className="flex-1 min-w-0 p-4 sm:p-6 lg:p-8 space-y-8">
          
          {/* Dual columns for very wide displays */}
          <div className="grid grid-cols-1 xl:grid-cols-12 gap-8 items-start">
            
            {/* Primary Main stream section */}
            <div className="xl:col-span-8 space-y-8">
              
              <div id="home">
                <HeroSection
                  isBengali={isBengali}
                  onContactClick={handleScrollToContact}
                />
              </div>

              <AboutSection isBengali={isBengali} />

              <EducationSection isBengali={isBengali} />

              <ExperienceSection isBengali={isBengali} />

              <SkillsSection isBengali={isBengali} />

              <ProjectsSection isBengali={isBengali} />

              <GallerySection isBengali={isBengali} />

              <ResumeSection isBengali={isBengali} />

              <ContactSection isBengali={isBengali} />

            </div>

            {/* Desktop right sidebar floating directories widget panel */}
            <div className="xl:col-span-4 sticky top-8 space-y-6">
              <RightPanel isBengali={isBengali} />
            </div>

          </div>

          {/* --- FOOTER AT BOTTOM --- */}
          <footer
            id="academic-footer"
            className="border-t border-slate-200/60 dark:border-slate-800 pt-8 pb-12 text-center space-y-6 select-none"
          >
            {/* Social handles with hover indicators */}
            <div className="flex justify-center items-center gap-3">
              {/* Facebook */}
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noreferrer"
                className="w-10 h-10 rounded-xl bg-blue-50/80 hover:bg-blue-600 text-blue-600 hover:text-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800/80 flex items-center justify-center transition hover:-translate-y-1 scale-95 duration-250 cursor-pointer"
                title="Sabyasachi on Facebook"
              >
                <Facebook className="w-5 h-5 pointer-events-none" />
              </a>

              {/* LinkedIn */}
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
                className="w-10 h-10 rounded-xl bg-blue-50/80 hover:bg-indigo-600 text-indigo-600 hover:text-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800/80 flex items-center justify-center transition hover:-translate-y-1 scale-95 duration-250 cursor-pointer"
                title="Sabyasachi on LinkedIn"
              >
                <Linkedin className="w-5 h-5 pointer-events-none" />
              </a>

              {/* YouTube */}
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noreferrer"
                className="w-10 h-10 rounded-xl bg-rose-50/80 hover:bg-rose-600 text-rose-600 hover:text-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800/80 flex items-center justify-center transition hover:-translate-y-1 scale-95 duration-250 cursor-pointer"
                title="Sabyasachi's YouTube lectures"
              >
                <Youtube className="w-5 h-5 pointer-events-none" />
              </a>

              {/* GitHub */}
              <a
                href="https://github.com"
                target="_blank"
                rel="noreferrer"
                className="w-10 h-10 rounded-xl bg-neutral-100 dark:bg-slate-900 hover:bg-neutral-900 text-neutral-800 dark:text-neutral-300 hover:text-white border border-slate-100 dark:border-slate-800/80 flex items-center justify-center transition hover:-translate-y-1 scale-95 duration-250 cursor-pointer"
                title="Sabyasachi's Repository"
              >
                <Github className="w-5 h-5 pointer-events-none" />
              </a>

              {/* Direct Mail */}
              <a
                href="mailto:sachi.lecturer@gmail.com"
                className="w-10 h-10 rounded-xl bg-blue-50/80 hover:bg-blue-500 text-blue-500 hover:text-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800/80 flex items-center justify-center transition hover:-translate-y-1 scale-95 duration-250 cursor-pointer"
                title="Email Sabyasachi Bairagi"
              >
                <Mail className="w-5 h-5 pointer-events-none" />
              </a>
            </div>

            {/* Quick footer navigation links */}
            <div className="flex flex-wrap justify-center items-center gap-x-6 gap-y-2 text-xs font-semibold text-slate-550 dark:text-slate-400">
              <button onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} className="hover:text-blue-600 cursor-pointer">
                {isBengali ? "প্রথম পাতা" : "Home"}
              </button>
              <button onClick={() => document.getElementById("about")?.scrollIntoView({ behavior: "smooth" })} className="hover:text-blue-600 cursor-pointer">
                {isBengali ? "পরিচিতি" : "About"}
              </button>
              <button onClick={() => document.getElementById("skills")?.scrollIntoView({ behavior: "smooth" })} className="hover:text-blue-600 cursor-pointer">
                {isBengali ? "দক্ষতা" : "Skills"}
              </button>
              <button onClick={() => document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })} className="hover:text-blue-600 cursor-pointer">
                {isBengali ? "প্রজেক্ট" : "Projects"}
              </button>
              <button onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })} className="hover:text-blue-600 cursor-pointer">
                {isBengali ? "যোগাযোগ" : "Contact"}
              </button>
            </div>

            <div className="space-y-1 pt-2">
              <p className="text-xs text-slate-400 dark:text-slate-500 font-bold tracking-wide">
                {isBengali
                  ? "ডুমুরিয়া কলেজ, খুলনা, বাংলাদেশ • তথ্য ও যোগাযোগ প্রযুক্তি বিভাগ"
                  : "Department of ICT • Dumuria College, Khulna, Bangladesh"}
              </p>
              <p className="text-[11px] text-slate-400 dark:text-slate-500 font-medium">
                © 2026 Sabyasachi Bairagi. {isBengali ? "সর্বস্বত্ব সংরক্ষিত।" : "All Rights Reserved."}
              </p>
              <p className="text-[10px] text-slate-400/80 font-mono italic">
                Designed for Sabyasachi Bairagi
              </p>
            </div>
          </footer>

        </main>
      </div>

      {/* FLOATING CHATBOT COMPONENT */}
      <Chatbot isBengali={isBengali} />

      {/* FLOATING BACK TO TOP BUTTON */}
      {showBackToTop && (
        <button
          onClick={handleBackToTop}
          className="fixed bottom-24 right-6 p-3 bg-white dark:bg-slate-900 hover:bg-blue-50 dark:hover:bg-slate-800 text-blue-600 dark:text-blue-400 border border-slate-205 dark:border-slate-800 rounded-full shadow-lg hover:-translate-y-1 active:scale-95 transition duration-250 cursor-pointer z-40 animate-in fade-in zoom-in-75"
          id="back-to-top-floating-btn"
          title="Back to Top"
        >
          <ArrowUp className="w-5 h-5" />
        </button>
      )}

    </div>
  );
}
