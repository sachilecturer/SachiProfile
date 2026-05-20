import React from "react";
import { BookOpen, Compass, Target, ArrowRight, UserCheck, ShieldCheck } from "lucide-react";
import { sabyasachiProfile } from "../data";

interface AboutSectionProps {
  isBengali: boolean;
}

export default function AboutSection({ isBengali }: AboutSectionProps) {
  return (
    <section
      id="about"
      className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800/85 rounded-2xl p-6 sm:p-8 shadow-sm font-sans mb-8 select-none"
    >
      {/* SECTION HEADER */}
      <div className="flex items-center gap-2 mb-6">
        <div className="w-2.5 h-6 bg-blue-600 rounded-full" />
        <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight">
          {isBengali ? "পরিচিতি ও ভিশন" : "About & Core Vision"}
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
        {/* Biography and ICT Drive */}
        <div className="space-y-4">
          <h3 className="text-base font-bold text-slate-800 dark:text-slate-100 flex items-center gap-2">
            <UserCheck className="w-5 h-5 text-blue-600" />
            {isBengali ? "এক নজরে সব্যসাচী বৈরাগী" : "Who is Sabyasachi Bairagi?"}
          </h3>
          <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            {isBengali
              ? "মহামারী বা দূরবর্তী যেকোনো পরিস্থিতি পেরিয়ে আইসিটি শিক্ষাকে প্রান্তিক পর্যায়ে সহজবোধ্য করাই সব্যসাচী বৈরাগীর মিশন। খুলনা বিশ্ববিদ্যালয়ের সিএসই ব্যাকগ্রাউন্ডের এই শিক্ষক বিশ্বাস করেন প্রযুক্তিময় পৃথিবী গড়তে আমাদের শিক্ষার্থীদের প্রাতিষ্ঠানিক সিলেবাসের মুখস্থ বিদ্যার বাইরে গিয়ে কোডিং ল্যাবে সরাসরি কাজের দক্ষতা অর্জন করতে হবে। "
              : "With a strong engineering background from Khulna University, Sabyasachi believes in converting routine classroom board lectures into practical software sandbox playgrounds where intermediate students physically write scripts, trace logical gates, and witness software compilations."}
          </p>
          <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            {isBengali
              ? "ডুমুরিয়া কলেজের স্মার্ট আইসিটি ল্যাবে তিনি কম্পিউটার শিক্ষাকে আনন্দদায়ক করে তুলছেন, সি ল্যাঙ্গুয়েজ বা এইচটিএমএল প্রোগ্রামিংয়ের খুঁটিনাটি হাতে-কলমে শেখাচ্ছেন। তিনি শিক্ষকতার পাশাপাশি কলেজের ডেটাবেজ ম্যানেজমেন্ট ও ভর্তি পোর্টাল সুরক্ষায় জড়িত আছেন।"
              : "At Dumuria College, Sabyasachi operates the highly updated Smart Computer Lab, holding technical bootcamps, HSC practical drills, and digital awareness seminars. He also designs e-learning systems and maintains institutional records."}
          </p>

          <div className="pt-2">
            <div className="p-4 rounded-xl bg-blue-50/50 dark:bg-blue-900/10 border border-blue-100/50 dark:border-blue-900/30 flex gap-3.5">
              <ShieldCheck className="w-6 h-6 text-blue-600 dark:text-blue-400 shrink-0 mt-0.5" />
              <div>
                <h4 className="text-xs font-bold text-slate-800 dark:text-slate-200 uppercase tracking-wide">
                  {isBengali ? "ডিজিটাল সুরক্ষা ও দায়িত্ব" : "Technical & Administrative Stewardship"}
                </h4>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">
                  {isBengali
                    ? "কলেজের অনলাইন সার্ভিস ট্র্যাকার ও এইচএসসি ল্যাবরেটরির প্রধান প্রশিক্ষক হিসেবে তিনি কলেজের ডেটা নিরাপত্তা বজায় রাখেন।"
                    : "Serves as the lead technical administrator, keeping database records clean and counseling students on ethical cyber literacies."}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Vision & Mission Cards */}
        <div className="space-y-4">
          
          {/* Mission Card */}
          <div className="p-5 rounded-2xl bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-950 dark:to-slate-900/40 border border-slate-150 dark:border-slate-800/80 shadow-inner flex flex-col gap-3">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-blue-600 text-white flex items-center justify-center">
                <Target className="w-4.5 h-4.5" />
              </div>
              <h4 className="text-sm font-extrabold text-slate-800 dark:text-slate-100">
                {isBengali ? "একাডেমিক মিশন" : "Academic Mission"}
              </h4>
            </div>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-350 leading-relaxed font-medium">
              {isBengali ? sabyasachiProfile.academicMissionBn : sabyasachiProfile.academicMission}
            </p>
          </div>

          {/* Vision Card */}
          <div className="p-5 rounded-2xl bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-950 dark:to-slate-900/40 border border-slate-150 dark:border-slate-800/80 shadow-inner flex flex-col gap-3">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-indigo-600 text-white flex items-center justify-center">
                <Compass className="w-4.5 h-4.5" />
              </div>
              <h4 className="text-sm font-extrabold text-slate-800 dark:text-slate-100">
                {isBengali ? "শিক্ষা ভিশন" : "Academic Vision"}
              </h4>
            </div>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-350 leading-relaxed font-medium">
              {isBengali ? sabyasachiProfile.academicVisionBn : sabyasachiProfile.academicVision}
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}
