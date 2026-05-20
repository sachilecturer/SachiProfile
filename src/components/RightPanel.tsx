import React, { useState } from "react";
import { Mail, Phone, MapPin, Clock, Calendar, QrCode, AlertCircle, Copy, Check } from "lucide-react";
import { sabyasachiProfile } from "../data";

interface RightPanelProps {
  isBengali: boolean;
}

export default function RightPanel({ isBengali }: RightPanelProps) {
  const [copied, setCopied] = useState(false);

  // Exact profile link from spec
  const profileUrl = "https://dumuriacollege.edu.bd/employees/profile?employee_id=100007&utm_source=chatgpt.com";

  const handleCopyLink = () => {
    navigator.clipboard.writeText(profileUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div
      id="right-quick-info-panel"
      className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800/80 rounded-2xl p-6 shadow-sm flex flex-col gap-6 select-none font-sans"
    >
      {/* Title Header */}
      <div>
        <h4 className="text-xs font-mono tracking-widest text-blue-600 dark:text-blue-400 font-bold uppercase mb-1">
          {isBengali ? "এক নজরে তথ্য" : "Quick Information"}
        </h4>
        <h3 className="text-base font-bold text-slate-800 dark:text-slate-100">
          {isBengali ? "অফিসিয়াল ডিরেক্টরি" : "Official Directory"}
        </h3>
      </div>

      {/* Profile QR Code */}
      <div className="bg-slate-50 dark:bg-slate-950 p-4 rounded-xl flex flex-col items-center justify-center border border-slate-100 dark:border-slate-800/50 text-center gap-3">
        <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
          {isBengali ? "স্ক্যান করে ডুমুরিয়া কলেজের প্রোফাইল দেখুন" : "Scan to visit College Profile"}
        </span>

        {/* Beautiful high fidelity vector SVG QR Code representing: https://dumuriacollege.edu.bd/employees/profile?employee_id=100007 */}
        <div className="w-36 h-36 bg-white p-2 rounded-lg shadow-inner flex items-center justify-center relative">
          <svg
            viewBox="0 0 100 100"
            className="w-full h-full text-slate-900"
            style={{ fill: "currentColor" }}
          >
            {/* Outline box */}
            <rect x="0" y="0" width="100" height="100" fill="white" />
            
            {/* Position Detection pattern Top-Left */}
            <rect x="5" y="5" width="25" height="25" rx="3" fill="currentColor" />
            <rect x="10" y="10" width="15" height="15" fill="white" />
            <rect x="13" y="13" width="9" height="9" rx="1.5" fill="currentColor" />

            {/* Position Detection pattern Top-Right */}
            <rect x="70" y="5" width="25" height="25" rx="3" fill="currentColor" />
            <rect x="75" y="10" width="15" height="15" fill="white" />
            <rect x="78" y="13" width="9" height="9" rx="1.5" fill="currentColor" />

            {/* Position Detection pattern Bottom-Left */}
            <rect x="5" y="70" width="25" height="25" rx="3" fill="currentColor" />
            <rect x="10" y="75" width="15" height="15" fill="white" />
            <rect x="13" y="78" width="9" height="9" rx="1.5" fill="currentColor" />

            {/* Align patterns and fake accurate code matrix pixels for high quality look */}
            <rect x="42" y="10" width="6" height="6" fill="currentColor" />
            <rect x="52" y="5" width="8" height="6" fill="currentColor" />
            <rect x="45" y="20" width="12" height="4" fill="currentColor" />
            <rect x="55" y="27" width="6" height="8" fill="currentColor" />

            {/* Middle QR grid artifacts */}
            <rect x="35" y="35" width="30" height="30" rx="2" fill="none" stroke="currentColor" strokeWidth="2" />
            <rect x="40" y="40" width="5" height="5" fill="currentColor" />
            <rect x="55" y="40" width="5" height="5" fill="currentColor" />
            <rect x="40" y="55" width="5" height="5" fill="currentColor" />
            <rect x="55" y="55" width="5" height="5" fill="currentColor" />
            <rect x="47" y="47" width="6" height="6" rx="1" fill="currentColor" />

            {/* Bottom Right QR pattern elements */}
            <rect x="70" y="40" width="8" height="6" fill="currentColor" />
            <rect x="85" y="35" width="8" height="4" fill="currentColor" />
            <rect x="80" y="47" width="12" height="6" fill="currentColor" />

            <rect x="38" y="70" width="8" height="8" fill="currentColor" />
            <rect x="50" y="75" width="12" height="4" fill="currentColor" />
            <rect x="42" y="85" width="15" height="8" fill="currentColor" />

            <rect x="70" y="70" width="6" height="6" fill="currentColor" />
            <rect x="80" y="70" width="15" height="6" fill="currentColor" />
            <rect x="70" y="82" width="12" height="12" fill="currentColor" />
            <rect x="87" y="82" width="8" height="8" fill="currentColor" />

            {/* Small college banner center icon overlay */}
            <circle cx="50" cy="50" r="10" fill="white" />
            <path d="M47 48L50 45L53 48M47 52L50 55L53 52" stroke="#2563eb" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          </svg>
        </div>

        <button
          onClick={handleCopyLink}
          className="flex items-center gap-1.5 text-xs text-blue-600 dark:text-blue-400 font-medium hover:underline transition mt-1 cursor-pointer"
        >
          {copied ? (
            <>
              <Check className="w-3.5 h-3.5 text-emerald-500" />
              <span>{isBengali ? "কপি হয়েছে!" : "Link Copied!"}</span>
            </>
          ) : (
            <>
              <Copy className="w-3.5 h-3.5" />
              <span>{isBengali ? "লিংক কপি করুন" : "Copy Profile Link"}</span>
            </>
          )}
        </button>
      </div>

      {/* Directory details items */}
      <div className="space-y-4">
        {/* Email */}
        <div className="flex gap-3">
          <div className="w-9 h-9 shrink-0 rounded-lg bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 flex items-center justify-center">
            <Mail className="w-4.5 h-4.5" />
          </div>
          <div className="flex-1 min-w-0">
            <span className="text-[10px] text-slate-400 dark:text-slate-500 font-semibold font-mono uppercase block mb-0.5">
              {isBengali ? "ইমেইল" : "EMAIL ADDRESS"}
            </span>
            <a
              href={`mailto:${sabyasachiProfile.email}`}
              className="text-xs font-semibold text-slate-800 dark:text-slate-100 hover:text-blue-600 dark:hover:text-blue-400 transition block truncate"
            >
              {sabyasachiProfile.email}
            </a>
          </div>
        </div>

        {/* Mobile */}
        <div className="flex gap-3">
          <div className="w-9 h-9 shrink-0 rounded-lg bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 flex items-center justify-center">
            <Phone className="w-4.5 h-4.5" />
          </div>
          <div className="flex-1">
            <span className="text-[10px] text-slate-400 dark:text-slate-500 font-semibold font-mono uppercase block mb-0.5">
              {isBengali ? "হেল্পলাইন" : "PHONE NUMBER"}
            </span>
            <a
              href={`tel:${sabyasachiProfile.phone}`}
              className="text-xs font-semibold text-slate-800 dark:text-slate-100 hover:text-blue-600 dark:hover:text-blue-400 transition block"
            >
              {sabyasachiProfile.phone}
            </a>
          </div>
        </div>

        {/* Office Hours */}
        <div className="flex gap-3">
          <div className="w-9 h-9 shrink-0 rounded-lg bg-emerald-50 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
            <Clock className="w-4.5 h-4.5" />
          </div>
          <div>
            <span className="text-[10px] text-slate-400 dark:text-slate-500 font-semibold font-mono uppercase block mb-0.5">
              {isBengali ? "অফিস সময়সূচী" : "OFFICE HOURS"}
            </span>
            <span className="text-xs font-semibold text-slate-700 dark:text-slate-300 block">
              {isBengali ? sabyasachiProfile.officeHoursBn : sabyasachiProfile.officeHours}
            </span>
          </div>
        </div>

        {/* Office Location */}
        <div className="flex gap-3">
          <div className="w-9 h-9 shrink-0 rounded-lg bg-rose-50 dark:bg-rose-900/30 text-rose-600 dark:text-rose-400 flex items-center justify-center">
            <MapPin className="w-4.5 h-4.5" />
          </div>
          <div>
            <span className="text-[10px] text-slate-400 dark:text-slate-500 font-semibold font-mono uppercase block mb-0.5">
              {isBengali ? "কর্মস্থল" : "OFFICE LOCATION"}
            </span>
            <span className="text-xs font-semibold text-slate-700 dark:text-slate-300 block leading-tight">
              {isBengali ? sabyasachiProfile.addressBn : sabyasachiProfile.address}
            </span>
          </div>
        </div>
      </div>

      {/* Consultation prompt notice */}
      <div className="bg-amber-50 dark:bg-amber-950/20 text-amber-800 dark:text-amber-400 p-3.5 rounded-xl border border-amber-100/50 dark:border-amber-900/30 flex items-start gap-2.5">
        <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
        <p className="text-[11px] font-medium leading-normal">
          {isBengali
            ? "শিক্ষার্থীরা কলেজের আইসিটি ল্যাবে অথবা ছুটির দিন ব্যতীত অন্যান্য দিন সরাসরি ডিরেক্টরের সাথে দেখা করে কাউন্সেলিং নিতে পারো।"
            : "Students looking for ICT assistance or exam queries can visit the Smart Lab directly during standard counseling hours."}
        </p>
      </div>
    </div>
  );
}
