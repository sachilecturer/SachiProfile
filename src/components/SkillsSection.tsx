import React, { useState, useEffect } from "react";
import { Cpu, CheckCircle, GraduationCap, Laptop, Sparkles, Database } from "lucide-react";
import { sabyasachiProfile } from "../data";

interface SkillsSectionProps {
  isBengali: boolean;
}

export default function SkillsSection({ isBengali }: SkillsSectionProps) {
  const [animated, setAnimated] = useState(false);

  // Trigger animation after mounting
  useEffect(() => {
    const timer = setTimeout(() => setAnimated(true), 150);
    return () => clearTimeout(timer);
  }, []);

  // Split skills into categories for a clean visual Bento Grid presentation
  const softwareSkills = sabyasachiProfile.skills.filter(
    (s) => s.category === "Web Technology" || s.category === "Database"
  );
  
  const academicSkills = sabyasachiProfile.skills.filter(
    (s) => s.category === "Academic" || s.category === "Modern Tech"
  );

  return (
    <section
      id="skills"
      className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800/85 rounded-2xl p-6 sm:p-8 shadow-sm font-sans mb-8 select-none"
    >
      {/* SECTION HEADER */}
      <div className="flex items-center gap-2 mb-6">
        <div className="w-2.5 h-6 bg-blue-600 rounded-full" />
        <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight">
          {isBengali ? "কারিগরি ও পেশাগত দক্ষতা" : "Specialized Skills Portfolio"}
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        
        {/* CATEGORY 1: Web Technology & Software Core */}
        <div className="space-y-5">
          <h3 className="text-sm font-black tracking-wider text-slate-400 dark:text-slate-500 uppercase flex items-center gap-2 font-mono">
            <Laptop className="w-4 h-4 text-blue-600 dark:text-blue-400" />
            {isBengali ? "ওয়েব ডেভেলপমেন্ট ও সফটওয়্যার" : "Web & Systems Engineering"}
          </h3>

          <div className="space-y-4 bg-slate-50/50 dark:bg-slate-950/20 p-5 rounded-2xl border border-slate-100 dark:border-slate-800/40">
            {softwareSkills.map((skill, idx) => (
              <div key={idx} className="space-y-2">
                <div className="flex items-center justify-between text-xs sm:text-sm font-bold text-slate-700 dark:text-slate-200">
                  <span className="flex items-center gap-1.5">
                    <CheckCircle className="w-3.5 h-3.5 text-blue-500 shrink-0" />
                    {skill.name}
                  </span>
                  <span className="text-blue-600 dark:text-blue-400 font-mono text-xs">
                    {animated ? `${skill.level}%` : "0%"}
                  </span>
                </div>

                {/* Progress bar housing */}
                <div className="w-full h-2.5 bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden relative shadow-inner">
                  <div
                    className="h-full bg-gradient-to-r from-blue-500 to-indigo-600 dark:from-blue-600 dark:to-indigo-500 rounded-full transition-all duration-1000 ease-out"
                    style={{ width: animated ? `${skill.level}%` : "0%" }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* CATEGORY 2: Academic & Prompt Engineering Tools */}
        <div className="space-y-5">
          <h3 className="text-sm font-black tracking-wider text-slate-400 dark:text-slate-500 uppercase flex items-center gap-2 font-mono">
            <GraduationCap className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
            {isBengali ? "শিক্ষকতা ও আধুনিক প্রযুক্তি" : "Pedagogy & Digital Learning Tools"}
          </h3>

          <div className="space-y-4 bg-slate-50/50 dark:bg-slate-950/20 p-5 rounded-2xl border border-slate-100 dark:border-slate-800/40">
            {academicSkills.map((skill, idx) => (
              <div key={idx} className="space-y-2">
                <div className="flex items-center justify-between text-xs sm:text-sm font-bold text-slate-700 dark:text-slate-200">
                  <span className="flex items-center gap-1.5 flex-wrap">
                    <Sparkles className="w-3.5 h-3.5 text-indigo-500 shrink-0" />
                    {skill.name}
                  </span>
                  <span className="text-indigo-600 dark:text-indigo-400 font-mono text-xs">
                    {animated ? `${skill.level}%` : "0%"}
                  </span>
                </div>

                {/* Progress bar housing */}
                <div className="w-full h-2.5 bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden relative shadow-inner">
                  <div
                    className="h-full bg-gradient-to-r from-indigo-500 to-purple-600 dark:from-indigo-600 dark:to-purple-500 rounded-full transition-all duration-1000 ease-out"
                    style={{ width: animated ? `${skill.level}%` : "0%" }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* Dynamic educational notice in Bangladesh context */}
      <div className="mt-6 p-4 rounded-xl border border-blue-50 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-950/30 flex items-center justify-between flex-wrap gap-4">
        <div className="flex items-center gap-2.5">
          <Database className="w-5 h-5 text-blue-500 shrink-0" />
          <p className="text-xs text-slate-500 dark:text-slate-400">
            {isBengali
              ? "জাতীয় শিক্ষাক্রমের আলোকে ডুমুরিয়া কলেজের শিক্ষার্থীদের কোডিং দক্ষতা বৃদ্ধির লক্ষ্যে তিনি প্রতিবছর বিশেষ প্রোগ্রামিং কর্মশালা ও মক-টেস্ট পরিচালনা করেন।"
              : "Sabyasachi aligns learning models with modern curricula, conducting hands-on sessions in HTML, C Programming, and query layouts daily."}
          </p>
        </div>
        <div className="text-[11px] font-bold text-blue-600 dark:text-blue-400 font-mono uppercase bg-blue-50 dark:bg-blue-900/30 px-3 py-1 rounded-md shrink-0">
          {isBengali ? "হাতে-কলমে শিক্ষা" : "PRACTICAL-DRIVEN"}
        </div>
      </div>
    </section>
  );
}
