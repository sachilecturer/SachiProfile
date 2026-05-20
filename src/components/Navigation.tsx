import React, { useState } from "react";
import {
  Home,
  User,
  GraduationCap,
  Briefcase,
  Cpu,
  FolderGit2,
  Image,
  FileText,
  Mail,
  Menu,
  X,
  Sun,
  Moon,
  Globe,
  Award
} from "lucide-react";

interface NavigationProps {
  isBengali: boolean;
  setIsBengali: (val: boolean) => void;
  isDark: boolean;
  setIsDark: (val: boolean) => void;
  activeSection: string;
}

export default function Navigation({
  isBengali,
  setIsBengali,
  isDark,
  setIsDark,
  activeSection
}: NavigationProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navItems = [
    { id: "home", label: "Home", labelBn: "মূল পাতা", icon: Home },
    { id: "about", label: "About", labelBn: "পরিচিতি", icon: User },
    { id: "education", label: "Education", labelBn: "শিক্ষা", icon: GraduationCap },
    { id: "experience", label: "Experience", labelBn: "অভিজ্ঞতা", icon: Briefcase },
    { id: "skills", label: "Skills", labelBn: "দক্ষতা", icon: Cpu },
    { id: "projects", label: "Projects", labelBn: "প্রজেক্টসমূহ", icon: FolderGit2 },
    { id: "gallery", label: "Gallery", labelBn: "গ্যালারি", icon: Image },
    { id: "resume", label: "Resume", labelBn: "জীবনবৃত্তান্ত", icon: FileText },
    { id: "contact", label: "Contact", labelBn: "যোগাযোগ", icon: Mail }
  ];

  const handleScrollToSegment = (id: string) => {
    setIsMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const topOffset = element.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top: topOffset, behavior: "smooth" });
    }
  };

  return (
    <>
      {/* --- DESKTOP LEFT SIDEBAR --- */}
      <aside
        id="desktop-navigation-sidebar"
        className="hidden lg:flex flex-col w-72 bg-white dark:bg-slate-900 border-r border-slate-100 dark:border-slate-800/80 h-screen sticky top-0 shrink-0 font-sans p-6 justify-between select-none"
      >
        <div>
          {/* Brand/Seal Badge */}
          <div className="flex items-center gap-3 mb-8 pb-6 border-b border-slate-100 dark:border-slate-800">
            <div className="w-11 h-11 bg-gradient-to-tr from-blue-600 to-indigo-600 rounded-xl flex items-center justify-center text-white shadow-md shadow-blue-500/20">
              <Award className="w-6 h-6" />
            </div>
            <div>
              <h1 className="font-bold text-[17px] text-slate-900 dark:text-white tracking-tight leading-tight">
                {isBengali ? "সব্যসাচী বৈরাগী" : "Sabyasachi Bairagi"}
              </h1>
              <span className="text-[11px] font-mono tracking-wider text-blue-600 dark:text-blue-400 font-semibold uppercase">
                {isBengali ? "প্রভাষক (ICT)" : "Lecturer (ICT)"}
              </span>
            </div>
          </div>

          {/* Navigation Links List */}
          <nav className="space-y-1.5" id="sidebar-nav-menu">
            {navItems.map((item) => {
              const IconComp = item.icon;
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleScrollToSegment(item.id)}
                  className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium transition duration-250 cursor-pointer ${
                    isActive
                      ? "bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 font-semibold border-l-3 border-blue-600"
                      : "text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800/60 hover:text-slate-900 dark:hover:text-slate-100"
                  }`}
                >
                  <IconComp className={`w-4.5 h-4.5 ${isActive ? "text-blue-600 dark:text-blue-400" : "text-slate-400 dark:text-slate-500"}`} />
                  <span>{isBengali ? item.labelBn : item.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        {/* Desktop Footer Control Center */}
        <div className="pt-6 border-t border-slate-100 dark:border-slate-800 space-y-4">
          {/* Controls Hub */}
          <div className="flex items-center justify-between gap-2.5">
            {/* Language Toggle Button */}
            <button
              onClick={() => setIsBengali(!isBengali)}
              className="flex-1 flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-lg bg-slate-50 hover:bg-blue-50 dark:bg-slate-800/50 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-100 dark:border-slate-800 transition cursor-pointer"
              title="Change Language"
              id="lang-toggle-desktop"
            >
              <Globe className="w-3.5 h-3.5 text-blue-500" />
              <span>{isBengali ? "English" : "বাংলা"}</span>
            </button>

            {/* Dark Mode Toggle Button */}
            <button
              onClick={() => setIsDark(!isDark)}
              className="flex items-center justify-center p-2.5 rounded-lg bg-slate-50 hover:bg-blue-50 dark:bg-slate-800/50 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-100 dark:border-slate-800 transition cursor-pointer"
              title="Theme Toggle"
              id="theme-toggle-desktop"
            >
              {isDark ? (
                <Sun className="w-4 h-4 text-amber-500" />
              ) : (
                <Moon className="w-4 h-4 text-indigo-500" />
              )}
            </button>
          </div>

          <div className="text-[10px] text-center text-slate-400 dark:text-slate-500 font-mono">
            © 2026 Dumuria College, Khulna
          </div>
        </div>
      </aside>

      {/* --- MOBILE COLLAPSIBLE HEADER --- */}
      <header
        id="mobile-navigation-header"
        className="lg:hidden w-full h-16 bg-white/95 dark:bg-slate-900/95 border-b border-slate-100 dark:border-slate-800 sticky top-0 z-40 backdrop-blur px-4 flex items-center justify-between select-none"
      >
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold text-sm">
            SB
          </div>
          <div>
            <h1 className="font-bold text-sm text-slate-900 dark:text-white leading-tight">
              {isBengali ? "সব্যসাচী বৈরাগী" : "Sabyasachi Bairagi"}
            </h1>
            <span className="text-[10px] text-slate-400 dark:text-slate-500 font-semibold font-mono">
              {isBengali ? "প্রভাষক (ICT)" : "Lecturer (ICT)"}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {/* Fast language shift */}
          <button
            onClick={() => setIsBengali(!isBengali)}
            className="p-2 text-slate-600 dark:text-slate-400 text-xs font-semibold bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-800 rounded-lg"
          >
            {isBengali ? "EN" : "বাং"}
          </button>

          {/* Hamburger option */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="p-2 text-slate-700 dark:text-slate-300 bg-slate-50 dark:bg-slate-800 rounded-lg border border-slate-100 dark:border-slate-800"
            id="mobile-menu-toggle-btn"
          >
            {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </header>

      {/* Mobile Drawer Panel */}
      {isMobileMenuOpen && (
        <div
          className="lg:hidden fixed inset-0 z-30 bg-slate-900/40 backdrop-blur-sm animate-fade-in"
          onClick={() => setIsMobileMenuOpen(false)}
        >
          <div
            className="absolute left-0 top-0 h-full w-64 bg-white dark:bg-slate-900 p-6 flex flex-col justify-between shadow-2xl animate-slide-in"
            onClick={(e) => e.stopPropagation()}
            id="mobile-drawer-portal"
          >
            <div>
              <div className="flex items-center justify-between mb-6 pb-4 border-b border-slate-100 dark:border-slate-850">
                <span className="font-bold text-slate-900 dark:text-white text-sm tracking-wide">
                  {isBengali ? "ন্যাভিগেশন মেনু" : "Navigation"}
                </span>
                <button
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="p-1 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg text-slate-400"
                >
                  <X className="w-4.5 h-4.5" />
                </button>
              </div>

              <nav className="space-y-1">
                {navItems.map((item) => {
                  const IconComp = item.icon;
                  const isActive = activeSection === item.id;
                  return (
                    <button
                      key={item.id}
                      onClick={() => handleScrollToSegment(item.id)}
                      className={`w-full flex items-center gap-3.5 px-3 py-2.5 rounded-xl text-sm font-medium transition cursor-pointer ${
                        isActive
                          ? "bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 font-semibold"
                          : "text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-900"
                      }`}
                    >
                      <IconComp
                        className={`w-4.5 h-4.5 ${isActive ? "text-blue-600 dark:text-blue-400" : "text-slate-400"}`}
                      />
                      <span>{isBengali ? item.labelBn : item.label}</span>
                    </button>
                  );
                })}
              </nav>
            </div>

            {/* Mobile bottom hub */}
            <div className="pt-4 border-t border-slate-100 dark:border-slate-800/80 space-y-4">
              <div className="flex items-center justify-between gap-3">
                <button
                  onClick={() => {
                    setIsDark(!isDark);
                    setIsMobileMenuOpen(false);
                  }}
                  className="flex-1 flex items-center justify-center gap-2 py-2 px-3 bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-800 text-xs font-semibold rounded-lg text-slate-600 dark:text-slate-300"
                  id="mobile-theme-toggle"
                >
                  {isDark ? (
                    <>
                      <Sun className="w-3.5 h-3.5 text-amber-500" />
                      <span>{isBengali ? "দিনের আলো" : "Light"}</span>
                    </>
                  ) : (
                    <>
                      <Moon className="w-3.5 h-3.5 text-indigo-500" />
                      <span>{isBengali ? "রাতের আলো" : "Dark"}</span>
                    </>
                  )}
                </button>
              </div>
              <div className="text-[9px] text-center text-slate-400 font-mono">
                © 2026 Dumuria College, Khulna
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
