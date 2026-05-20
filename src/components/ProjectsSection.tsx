import React, { useState } from "react";
import { FolderGit2, Code2, Globe2, BookOpen, Star, Sparkles, ExternalLink } from "lucide-react";
import { sabyasachiProfile } from "../data";

interface ProjectsSectionProps {
  isBengali: boolean;
}

export default function ProjectsSection({ isBengali }: ProjectsSectionProps) {
  const [activeFilter, setActiveFilter] = useState<"All" | "Laravel" | "React" | "HTML">("All");

  const filteredProjects = sabyasachiProfile.projects.filter((proj) => {
    if (activeFilter === "All") return true;
    if (activeFilter === "Laravel") return proj.tech.includes("Laravel");
    if (activeFilter === "React") return proj.tech.includes("React.js");
    if (activeFilter === "HTML") return proj.tech.includes("HTML5");
    return true;
  });

  return (
    <section
      id="projects"
      className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800/85 rounded-2xl p-6 sm:p-8 shadow-sm font-sans mb-8 select-none"
    >
      {/* SECTION HEADER */}
      <div className="flex items-center gap-2 mb-6">
        <div className="w-2.5 h-6 bg-blue-600 rounded-full" />
        <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight">
          {isBengali ? "গবেষণা ও প্রকল্পসমূহ" : "Research & Projects"}
        </h2>
      </div>

      {/* FILTERS TABS */}
      <div className="flex flex-wrap gap-2 mb-6" id="projects-filter-bar">
        {["All", "Laravel", "React", "HTML"].map((filter) => (
          <button
            key={filter}
            onClick={() => setActiveFilter(filter as any)}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition cursor-pointer ${
              activeFilter === filter
                ? "bg-blue-600 text-white shadow-md shadow-blue-500/10"
                : "bg-slate-50 dark:bg-slate-800/65 text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900"
            }`}
          >
            {filter === "All" ? (isBengali ? "সব প্রজেক্ট" : "All Projects") : filter}
          </button>
        ))}
      </div>

      {/* PROJECTS GRID */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {filteredProjects.map((proj, idx) => (
          <div
            key={idx}
            className="flex flex-col justify-between p-5 rounded-2xl bg-slate-50/60 dark:bg-slate-950/40 border border-slate-100 dark:border-slate-800/60 hover:border-slate-200 dark:hover:border-slate-800 hover:-translate-y-1 hover:shadow-lg transition duration-300 group"
          >
            {/* Project Header details */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="w-10 h-10 rounded-xl bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 flex items-center justify-center group-hover:bg-blue-600 group-hover:text-white transition duration-300">
                  <Code2 className="w-4.5 h-4.5" />
                </span>
                
                <span className="text-[9px] font-mono tracking-widest text-slate-400 dark:text-slate-500 font-bold uppercase">
                  {proj.tech[0]}
                </span>
              </div>

              <div>
                <h3 className="text-[14px] sm:text-base font-extrabold text-slate-900 dark:text-white tracking-tight leading-tight group-hover:text-blue-600 dark:group-hover:text-blue-400 transition">
                  {isBengali ? proj.titleBn : proj.title}
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-2.5 leading-relaxed">
                  {isBengali ? proj.descriptionBn : proj.description}
                </p>
              </div>
            </div>

            {/* Tags and Live URL action buttons */}
            <div className="mt-5 pt-3.5 border-t border-slate-150 dark:border-slate-800/80 space-y-3.5">
              <div className="flex flex-wrap gap-1">
                {proj.tech.map((t, tIdx) => (
                  <span
                    key={tIdx}
                    className="text-[10px] font-semibold bg-white dark:bg-slate-900 px-2 py-0.5 rounded-md border border-slate-100 dark:border-slate-800/50 text-slate-500 dark:text-slate-450"
                  >
                    {t}
                  </span>
                ))}
              </div>

              {proj.link && (
                <a
                  href={proj.link}
                  className="inline-flex items-center gap-1.5 text-xs text-blue-600 dark:text-blue-400 font-bold hover:underline transition self-start cursor-pointer"
                >
                  <span>{isBengali ? "বিস্তারিত দেখুন" : "View Live Demo"}</span>
                  <ExternalLink className="w-3 h-3 group-hover:translate-x-0.5 transition duration-200" />
                </a>
              )}
            </div>

          </div>
        ))}
      </div>

      {/* Core Academic Research citation indicator */}
      <div className="mt-8 p-5 rounded-2xl bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-slate-950 dark:to-slate-900/10 border border-blue-105/40 dark:border-slate-800/60 flex gap-4">
        <div className="w-11 h-11 bg-white dark:bg-slate-900 rounded-xl flex items-center justify-center text-blue-600 shrink-0 shadow-sm border border-slate-100 dark:border-slate-800/55">
          <BookOpen className="w-5.5 h-5.5" />
        </div>
        <div>
          <h4 className="text-sm font-extrabold text-slate-800 dark:text-slate-100">
            {isBengali ? "প্রকাশিত একাডেমিক প্রবন্ধসমূহ" : "Selected Academic Publications"}
          </h4>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1.5 leading-relaxed">
            {isBengali
              ? "১৮তম আন্তর্জাতিক আইসিটি কনফারেন্সে গ্রামীণ কলেজগুলোতে এডুটেইল অ্যাপস লার্নিং প্রভাব সম্পর্কিত তার যৌথ গবেষণাপত্রটি প্রশংসিত হয়, যা বাংলাদেশের শিক্ষা সংস্কার কমিটির সুপারিশে উদ্ধৃত।"
              : "Sabyasachi co-authored a technical paper evaluating the learning latency variations in rural colleges using tailored mobile compilers, presented during national ICT forums of Bangladesh."}
          </p>
        </div>
      </div>
    </section>
  );
}
