import React from "react";
import { Briefcase, Calendar, CheckSquare, Settings, Users, Monitor, Award } from "lucide-react";
import { sabyasachiProfile } from "../data";

interface ExperienceSectionProps {
  isBengali: boolean;
}

export default function ExperienceSection({ isBengali }: ExperienceSectionProps) {
  return (
    <section
      id="experience"
      className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800/85 rounded-2xl p-6 sm:p-8 shadow-sm font-sans mb-8 select-none"
    >
      {/* SECTION HEADER */}
      <div className="flex items-center gap-2 mb-6">
        <div className="w-2.5 h-6 bg-blue-600 rounded-full" />
        <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight">
          {isBengali ? "পেশাগত অভিজ্ঞতা" : "Professional Work Experience"}
        </h2>
      </div>

      <div className="space-y-6">
        {sabyasachiProfile.experiences.map((exp, idx) => {
          return (
            <div
              key={idx}
              className="p-5 sm:p-6 rounded-2xl bg-slate-50/60 dark:bg-slate-950/40 border border-slate-100 dark:border-slate-850 hover:shadow-md transition duration-250 flex flex-col gap-4 relative"
            >
              {/* Cover glowing accents for the main current position */}
              {idx === 0 && (
                <div className="absolute top-4 right-4 bg-emerald-50 dark:bg-emerald-950/30 text-emerald-600 dark:text-emerald-400 text-[10px] font-bold px-2.5 py-0.5 rounded-full border border-emerald-100/50 dark:border-emerald-900/30 font-mono">
                  ACTIVE
                </div>
              )}

              {/* Title, Organization, and Tenure Row */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 pb-3 border-b border-slate-150 dark:border-slate-800">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-xl bg-blue-600 text-white flex items-center justify-center shrink-0 shadow-sm shadow-blue-500/20">
                    <Briefcase className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-base font-extrabold text-slate-900 dark:text-white leading-tight">
                      {isBengali ? exp.roleBn : exp.role}
                    </h3>
                    <span className="text-xs font-bold text-blue-600 dark:text-blue-400">
                      {isBengali ? exp.institutionBn : exp.institution}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400 font-bold font-mono self-start sm:self-center">
                  <Calendar className="w-3.5 h-3.5" />
                  <span>{isBengali ? exp.periodBn : exp.period}</span>
                </div>
              </div>

              {/* Main tasks descriptions bullets */}
              <div className="space-y-3">
                <span className="text-[10px] text-slate-400 dark:text-slate-500 font-bold uppercase tracking-wider block font-sans">
                  {isBengali ? "প্রধান দায়িত্ব এবং অবদানসমূহ" : "Core Responsibilities & Milestones"}
                </span>

                <ul className="space-y-2.5">
                  {(isBengali ? exp.responsibilitiesBn : exp.responsibilities).map((task, taskIdx) => (
                    <li
                      key={taskIdx}
                      className="text-xs sm:text-sm text-slate-600 dark:text-slate-350 leading-relaxed flex items-start gap-2.5"
                    >
                      <CheckSquare className="w-4 h-4 text-blue-500 dark:text-blue-400 shrink-0 mt-0.5" />
                      <span>{task}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Extra features for lead current job */}
              {idx === 0 && (
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 mt-2 border-t border-slate-100 dark:border-slate-800">
                  <div className="p-3 bg-white dark:bg-slate-900 rounded-xl border border-slate-100 dark:border-slate-800 flex items-center gap-2.5">
                    <Users className="w-4.5 h-4.5 text-indigo-500 shrink-0" />
                    <span className="text-xs font-semibold text-slate-600 dark:text-slate-400">
                      {isBengali ? "৫৫০০+ শিক্ষার্থী নির্দেশী" : "5500+ Students Mentored"}
                    </span>
                  </div>
                  <div className="p-3 bg-white dark:bg-slate-900 rounded-xl border border-slate-100 dark:border-slate-800 flex items-center gap-2.5">
                    <Monitor className="w-4.5 h-4.5 text-emerald-500 shrink-0" />
                    <span className="text-xs font-semibold text-slate-600 dark:text-slate-400">
                      {isBengali ? "স্মার্ট ল্যাব ব্যবস্থাপনা" : "1 Smart Lab Managed"}
                    </span>
                  </div>
                  <div className="p-3 bg-white dark:bg-slate-900 rounded-xl border border-slate-100 dark:border-slate-800 flex items-center gap-2.5">
                    <Award className="w-4.5 h-4.5 text-rose-500 shrink-0" />
                    <span className="text-xs font-semibold text-slate-600 dark:text-slate-400">
                      {isBengali ? "ডিজিটাল ভর্তি সিস্টেম" : "Automated Admissions"}
                    </span>
                  </div>
                </div>
              )}

            </div>
          );
        })}
      </div>
    </section>
  );
}
