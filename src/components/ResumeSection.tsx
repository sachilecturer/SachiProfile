import React from "react";
import { FileText, Download, Award, Briefcase, Mail, Phone, MapPin, Printer } from "lucide-react";
import { sabyasachiProfile } from "../data";

interface ResumeSectionProps {
  isBengali: boolean;
}

export default function ResumeSection({ isBengali }: ResumeSectionProps) {
  const handlePrint = () => {
    window.print();
  };

  return (
    <section
      id="resume"
      className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800/85 rounded-2xl p-6 sm:p-8 shadow-sm font-sans mb-8 select-none"
    >
      {/* SECTION HEADER */}
      <div className="flex items-center justify-between mb-6 flex-wrap gap-4">
        <div className="flex items-center gap-2">
          <div className="w-2.5 h-6 bg-blue-600 rounded-full" />
          <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            {isBengali ? "জীবনবৃত্তান্ত" : "Curriculum Vitae"}
          </h2>
        </div>

        {/* Download & Print CTAs */}
        <div className="flex items-center gap-2">
          {/* Print button */}
          <button
            onClick={handlePrint}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-50 hover:bg-slate-100 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300 text-xs font-bold rounded-lg border border-slate-150 dark:border-slate-800 transition cursor-pointer"
            id="print-cv-btn"
          >
            <Printer className="w-3.5 h-3.5" />
            <span>{isBengali ? "প্রিন্ট করুন" : "Print CV"}</span>
          </button>

          {/* Download button */}
          <a
            href="/api/resume/download"
            className="flex items-center gap-1.5 px-3.5 py-1.5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-lg transition"
            id="download-cv-btn"
          >
            <Download className="w-3.5 h-3.5" />
            <span>{isBengali ? "ডাউনলোড" : "Download"}</span>
          </a>
        </div>
      </div>

      {/* DETAILED PRINT-FRIENDLY RESUME WRAPPER */}
      <div className="p-5 sm:p-8 rounded-2xl bg-slate-50/50 dark:bg-slate-950/20 border border-slate-150 dark:border-slate-800/60 print:bg-white print:text-slate-900 print:shadow-none print:border-none">
        
        {/* CV Header */}
        <div className="text-center pb-6 border-b border-slate-100 dark:border-slate-800 space-y-2">
          <h3 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white tracking-tight">
            {isBengali ? sabyasachiProfile.nameBn : sabyasachiProfile.name}
          </h3>
          <p className="text-sm font-bold text-blue-600 dark:text-blue-400">
            {isBengali ? `${sabyasachiProfile.titleBn} — ${sabyasachiProfile.institutionBn}` : `${sabyasachiProfile.title} — ${sabyasachiProfile.institution}`}
          </p>
          
          {/* Quick contact tags line */}
          <div className="flex flex-wrap justify-center items-center gap-x-4 gap-y-1.5 text-xs text-slate-500 dark:text-slate-400 font-medium">
            <span className="flex items-center gap-1">
              <Mail className="w-3.5 h-3.5" />
              <span>{sabyasachiProfile.email}</span>
            </span>
            <span className="text-slate-300">•</span>
            <span className="flex items-center gap-1">
              <Phone className="w-3.5 h-3.5" />
              <span>{sabyasachiProfile.phone}</span>
            </span>
            <span className="text-slate-300">•</span>
            <span className="flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5" />
              <span>Khulna, BD</span>
            </span>
          </div>
        </div>

        {/* CV Body Segments */}
        <div className="py-6 space-y-6">
          
          {/* Summary Segment */}
          <div className="space-y-2">
            <h4 className="text-xs font-mono font-bold uppercase tracking-widest text-slate-400 dark:text-slate-500 pb-1.5 border-b border-slate-200/50 dark:border-slate-800">
              {isBengali ? "সারসংক্ষেপ" : "Summary Statement"}
            </h4>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed font-medium">
              {isBengali ? sabyasachiProfile.aboutTextBn : sabyasachiProfile.aboutText}
            </p>
          </div>

          {/* Education Segment */}
          <div className="space-y-4">
            <h4 className="text-xs font-mono font-bold uppercase tracking-widest text-slate-400 dark:text-slate-500 pb-1.5 border-b border-slate-200/50 dark:border-slate-800">
              {isBengali ? "শিখন ও ডিগ্রি" : "Academic Qualifications"}
            </h4>

            <div className="space-y-4">
              {sabyasachiProfile.degrees.map((deg, idx) => (
                <div key={idx} className="space-y-1">
                  <div className="flex justify-between items-start gap-3 flex-wrap">
                    <h5 className="text-xs sm:text-sm font-bold text-slate-800 dark:text-white">
                      {isBengali ? deg.degreeBn : deg.degree}
                    </h5>
                    <span className="text-xs font-mono font-bold text-blue-600 dark:text-blue-400">
                      {deg.year}
                    </span>
                  </div>
                  <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                    {isBengali ? deg.institutionBn : deg.institution}
                  </p>
                  <p className="text-xs font-mono font-bold text-rose-600 dark:text-amber-400">
                    {isBengali ? `ফলাফল: ${deg.resultBn}` : `Grade: ${deg.result}`}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Experience Segment */}
          <div className="space-y-4">
            <h4 className="text-xs font-mono font-bold uppercase tracking-widest text-slate-400 dark:text-slate-500 pb-1.5 border-b border-slate-200/50 dark:border-slate-800">
              {isBengali ? "চাকরির বিবরণ" : "Professional Positions"}
            </h4>

            <div className="space-y-4">
              {sabyasachiProfile.experiences.map((exp, idx) => (
                <div key={idx} className="space-y-1.5">
                  <div className="flex justify-between items-start gap-3 flex-wrap">
                    <h5 className="text-xs sm:text-sm font-bold text-slate-800 dark:text-white">
                      {isBengali ? exp.roleBn : exp.role}
                    </h5>
                    <span className="text-xs font-mono font-bold text-slate-405 dark:text-slate-450">
                      {isBengali ? exp.periodBn : exp.period}
                    </span>
                  </div>
                  <p className="text-xs font-semibold text-blue-600 dark:text-blue-400">
                    {isBengali ? exp.institutionBn : exp.institution}
                  </p>

                  <ul className="list-disc pl-4 space-y-1">
                    {(isBengali ? exp.responsibilitiesBn : exp.responsibilities).map((task, uIdx) => (
                      <li key={uIdx} className="text-xs text-slate-500 dark:text-slate-400 leading-normal">
                        {task}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Key skills summary list */}
          <div className="space-y-2">
            <h4 className="text-xs font-mono font-bold uppercase tracking-widest text-slate-400 dark:text-slate-500 pb-1.5 border-b border-slate-200/50 dark:border-slate-800">
              {isBengali ? "প্রধান দক্ষতা সমূহ" : "Key Competences"}
            </h4>
            <div className="flex flex-wrap gap-1.5 pt-1">
              {sabyasachiProfile.skills.map((skill, skIdx) => (
                <span
                  key={skIdx}
                  className="text-xs font-bold bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border border-slate-150 dark:border-slate-800 px-3 py-1 rounded-lg"
                >
                  {skill.name} ({skill.level}%)
                </span>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
