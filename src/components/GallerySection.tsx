import React, { useState } from "react";
import { Image, Video, Monitor, Award, Heart, CheckCircle2 } from "lucide-react";
import { sabyasachiProfile } from "../data";

interface GallerySectionProps {
  isBengali: boolean;
}

export default function GallerySection({ isBengali }: GallerySectionProps) {
  const [activeTab, setActiveTab] = useState<"video" | "photo">("video");

  const photos = [
    {
      title: "Smart Lab Session with Students",
      titleBn: "স্মার্ট ল্যাবে শিক্ষার্থীদের সাথে ক্লাস",
      category: "teaching",
      url: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=600&q=80"
    },
    {
      title: "College Computer Lab Setup",
      titleBn: "ডুমুরিয়া কলেজ কম্পিউটার ল্যাব",
      category: "lab",
      url: "https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=600&q=80"
    },
    {
      title: "Regional Teachers ICT Training Center",
      titleBn: "আঞ্চলিক তথ্যপ্রযুক্তি শিক্ষক প্রশিক্ষণ",
      category: "event",
      url: "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=600&q=80"
    }
  ];

  return (
    <section
      id="gallery"
      className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800/85 rounded-2xl p-6 sm:p-8 shadow-sm font-sans mb-8 select-none"
    >
      {/* SECTION HEADER */}
      <div className="flex items-center justify-between mb-6 flex-wrap gap-3">
        <div className="flex items-center gap-2">
          <div className="w-2.5 h-6 bg-blue-600 rounded-full" />
          <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            {isBengali ? "ফটোগ্রাফি ও ল্যাব গ্যালারি" : "Media & Campus Gallery"}
          </h2>
        </div>

        {/* Tab Controls */}
        <div className="flex items-center gap-1 bg-slate-100 dark:bg-slate-800 p-1 rounded-xl">
          <button
            onClick={() => setActiveTab("video")}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition flex items-center gap-1.5 cursor-pointer ${
              activeTab === "video"
                ? "bg-white dark:bg-slate-900 text-blue-600 dark:text-blue-400 shadow-sm"
                : "text-slate-500 hover:text-slate-800"
            }`}
          >
            <Video className="w-3.5 h-3.5" />
            <span>{isBengali ? "ভিডিও লেকচার" : "Lectures"}</span>
          </button>
          
          <button
            onClick={() => setActiveTab("photo")}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition flex items-center gap-1.5 cursor-pointer ${
              activeTab === "photo"
                ? "bg-white dark:bg-slate-900 text-blue-600 dark:text-blue-400 shadow-sm"
                : "text-slate-500 hover:text-slate-800"
            }`}
          >
            <Image className="w-3.5 h-3.5" />
            <span>{isBengali ? "ছবিসমূহ" : "Photos"}</span>
          </button>
        </div>
      </div>

      {/* RENDER VIDEO CONTENT TAB */}
      {activeTab === "video" && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5" id="gallery-video-grid">
          {sabyasachiProfile.galleryVideos.map((vid, idx) => (
            <div
              key={idx}
              className="bg-slate-50 dark:bg-slate-950 p-4 rounded-2xl border border-slate-150 dark:border-slate-800 flex flex-col gap-3 group"
            >
              {/* Responsive Video Aspect Box */}
              <div className="aspect-video w-full rounded-xl overflow-hidden bg-black relative border dark:border-slate-800">
                <iframe
                  src={vid.embedUrl}
                  title={vid.title}
                  className="w-full h-full pointer-events-auto"
                  allowFullScreen
                  loading="lazy"
                />
              </div>

              <div>
                <span className="text-[9px] font-mono font-black text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/30 px-2.5 py-0.5 rounded-md uppercase">
                  {vid.type === "lab" ? (isBengali ? "স্মার্ট ল্যাব" : "Smart Lab") : (isBengali ? "সেমিনার" : "Seminar")}
                </span>
                <h3 className="text-xs sm:text-sm font-bold text-slate-800 dark:text-slate-200 mt-2 truncate">
                  {vid.title}
                </h3>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* RENDER PHOTO CONTENT TAB */}
      {activeTab === "photo" && (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 animate-in fade-in duration-200" id="gallery-photo-grid">
          {photos.map((ph, idx) => (
            <div
              key={idx}
              className="bg-slate-50 dark:bg-slate-950 p-3.5 rounded-2xl border border-slate-150 dark:border-slate-800 flex flex-col gap-3 group overflow-hidden"
            >
              {/* Zoom Hover image frame */}
              <div className="aspect-video w-full rounded-xl overflow-hidden bg-slate-100 relative">
                <img
                  src={ph.url}
                  alt={ph.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                />
              </div>

              <div>
                <span className="text-[9px] font-mono font-black text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-900/30 px-2.5 py-0.5 rounded-md uppercase">
                  {ph.category === "lab" ? (isBengali ? "কম্পিউটার ল্যাব" : "Lab Setup") : (isBengali ? "শিক্ষকতা" : "Pedagogy")}
                </span>
                <h3 className="text-xs font-bold text-slate-800 dark:text-slate-200 mt-2 truncate">
                  {isBengali ? ph.titleBn : ph.title}
                </h3>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Context info banner */}
      <div className="mt-6 p-4 rounded-xl border border-indigo-55/35 dark:border-slate-800 bg-indigo-50/20 dark:bg-slate-950/20 flex gap-3 text-xs text-slate-500 dark:text-slate-400">
        <CheckCircle2 className="w-5 h-5 text-indigo-500 shrink-0 mt-0.5" />
        <p>
          {isBengali
            ? "ডুমুরিয়া কলেজের আইসিটি ও তথ্য প্রযুক্তি ক্যাম্পেইন কার্যক্রমের অংশ হিসেবে ভিডিও ও ছবিগুলো সংগ্রহ করা হয়েছে। কলেজের যেকোনো বিশেষ প্রশিক্ষণ ও ওয়ার্কশপের বিস্তারিত এখানে ধারাবাহিকভাবে সংযোজন করা হয়।"
            : "Media clippings represent authentic academic milestones and workshops completed at Dumuria College. Updates are periodically logged by the Information technology department."}
        </p>
      </div>
    </section>
  );
}
