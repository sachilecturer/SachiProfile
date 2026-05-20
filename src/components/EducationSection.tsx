import React from "react";
import { GraduationCap, Calendar, Award, Star, BookOpen } from "lucide-react";
import { sabyasachiProfile } from "../data";

interface EducationSectionProps {
  isBengali: boolean;
}

export default function EducationSection({ isBengali }: EducationSectionProps) {
  return (
    <section
      id="education"
      className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800/85 rounded-2xl p-6 sm:p-8 shadow-sm font-sans mb-8 select-none"
    >
      {/* SECTION HEADER */}
      <div className="flex items-center gap-2 mb-8">
        <div className="w-2.5 h-6 bg-blue-600 rounded-full" />
        <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight">
          {isBengali ? "শিক্ষাগত যোগ্যতা" : "Education & Academic Roots"}
        </h2>
      </div>

      {/* TIMELINE TIMELINE CONTAINER */}
      <div className="relative border-l border-slate-100 dark:border-slate-800/80 ml-4.5 sm:ml-6 pl-6 sm:pl-8 space-y-8">
        
        {sabyasachiProfile.degrees.map((deg, idx) => (
          <div key={idx} className="relative group">
            
            {/* Timeline node bullet */}
            <span className="absolute -left-12 sm:-left-14 top-1.5 w-6 h-6 rounded-full bg-blue-50 dark:bg-slate-800 border-2 border-blue-600 flex items-center justify-center text-blue-600 shadow-md group-hover:scale-110 transition duration-200">
              <GraduationCap className="w-3.5 h-3.5" />
            </span>

            {/* Degree Card element */}
            <div className="p-5 sm:p-6 rounded-2xl bg-slate-50/60 dark:bg-slate-950/40 border border-slate-100 dark:border-slate-800/50 hover:border-slate-200 dark:hover:border-slate-800 hover:shadow-md transition duration-300">
              
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 mb-3.5">
                <div>
                  {/* Years tracker badge */}
                  <div className="inline-flex items-center gap-1 px-2.5 py-0.5 bg-blue-50 dark:bg-blue-900/40 text-blue-600 dark:text-blue-400 text-xs font-mono font-bold rounded-lg mb-1.5 border border-blue-100/50 dark:border-blue-900/30">
                    <Calendar className="w-3.5 h-3.5" />
                    <span>{deg.year}</span>
                  </div>

                  <h3 className="text-[15px] sm:text-base font-extrabold text-slate-900 dark:text-white tracking-tight leading-tight group-hover:text-blue-600 dark:group-hover:text-blue-400 transition">
                    {isBengali ? deg.degreeBn : deg.degree}
                  </h3>
                </div>

                {/* Score Tracker Badge */}
                <div className="shrink-0 bg-white dark:bg-slate-900 border border-slate-150 dark:border-slate-800 px-3.5 py-1.5 rounded-xl text-center self-start sm:self-center">
                  <span className="text-[9px] text-slate-400 dark:text-slate-500 font-bold block uppercase tracking-wider">
                    {isBengali ? "ফলাফল" : "ACADEMIC GRADE"}
                  </span>
                  <span className="text-xs font-black text-rose-600 dark:text-amber-400 font-mono">
                    {isBengali ? deg.resultBn : deg.result}
                  </span>
                </div>
              </div>

              {/* Institution details */}
              <p className="text-sm font-semibold text-slate-600 dark:text-slate-350 flex items-center gap-1 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800/80 w-fit px-3 py-1 rounded-lg">
                <Star className="w-4 h-4 text-amber-500 fill-amber-500 shrink-0" />
                <span>{isBengali ? deg.institutionBn : deg.institution}</span>
              </p>

              {/* Key achievements sub bullets */}
              <div className="mt-4 space-y-2 border-t border-slate-100 dark:border-slate-800/80 pt-3.5">
                <span className="text-[10px] text-slate-400 dark:text-slate-500 font-bold tracking-wider block uppercase mb-1 flex items-center gap-1 font-sans">
                  <BookOpen className="w-3.5 h-3.5 text-blue-500" />
                  {isBengali ? "মূল অর্জন ও ফোকাস" : "Acolytes & Scope"}
                </span>

                <ul className="space-y-1.5 list-none pl-1">
                  {(isBengali ? deg.achievementsBn : deg.achievements).map((achievement, acIdx) => (
                    <li key={acIdx} className="text-xs sm:text-sm text-slate-500 dark:text-slate-450 leading-relaxed flex items-start gap-2">
                      <span className="w-1.5 h-1.5 bg-blue-600 dark:bg-blue-400 rounded-full mt-1.5 shrink-0" />
                      <span>{achievement}</span>
                    </li>
                  ))}
                </ul>
              </div>

            </div>
          </div>
        ))}

      </div>
    </section>
  );
}
