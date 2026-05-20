import React, { useState } from "react";
import { Mail, Phone, MapPin, Send, CheckCircle, AlertCircle, Clock } from "lucide-react";
import { sabyasachiProfile } from "../data";

interface ContactSectionProps {
  isBengali: boolean;
}

export default function ContactSection({ isBengali }: ContactSectionProps) {
  const [formData, setFormData] = useState({ name: "", email: "", subject: "", message: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      setSubmitStatus("error");
      return;
    }

    setIsSubmitting(true);
    setSubmitStatus("idle");

    // Capture response and simulate submission
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitStatus("success");
      setFormData({ name: "", email: "", subject: "", message: "" });
    }, 1200);
  };

  return (
    <section
      id="contact"
      className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800/85 rounded-2xl p-6 sm:p-8 shadow-sm font-sans mb-8 select-none"
    >
      {/* SECTION HEADER */}
      <div className="flex items-center gap-2 mb-6">
        <div className="w-2.5 h-6 bg-blue-600 rounded-full" />
        <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight">
          {isBengali ? "যোগাযোগ করুন" : "Get In Touch"}
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        
        {/* Contact form panel */}
        <div className="space-y-4">
          <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
            {isBengali
              ? "যেকোনো শিক্ষাবিষয়ক মেন্টরিং, কোয়েরি বা কলেজের তথ্যপ্রযুক্তি রিলেটেড প্রস্তাবের জন্য নিচের ফর্মটি পূরণ করে পাঠান। আমি সাধারণত ২৪ থেকে ৪৮ ঘণ্টার মধ্যে উত্তর দিয়ে থাকি।"
              : "For student support, test inquiries, or academic queries, share your parameters below. I strive to inspect and revert to major incoming queries within 24-48 hours."}
          </p>

          {submitStatus === "success" && (
            <div className="p-4 bg-emerald-50 dark:bg-emerald-950/25 border border-emerald-100 dark:border-emerald-900/35 rounded-xl text-emerald-800 dark:text-emerald-450 text-xs sm:text-sm font-bold flex items-center gap-2.5">
              <CheckCircle className="w-5 h-5 text-emerald-600 shrink-0" />
              <span>
                {isBengali
                  ? "বার্তাটি সফলভাবে পাঠানো হয়েছে! ধন্যবাদ।"
                  : "Message successfully dispatched! Thank you."}
              </span>
            </div>
          )}

          {submitStatus === "error" && (
            <div className="p-4 bg-rose-50 dark:bg-rose-950/25 border border-rose-100 dark:border-rose-900/35 rounded-xl text-rose-800 dark:text-rose-450 text-xs sm:text-sm font-bold flex items-center gap-2.5">
              <AlertCircle className="w-5 h-5 text-rose-600 shrink-0" />
              <span>
                {isBengali
                  ? "অনুগ্রহ করে নাম, ইমেইল এবং মেসেজ ফিল্ড সঠিকভাবে পূরণ করুন।"
                  : "Please provide valid parameters for Name, Email, and Message text."}
              </span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4" id="contact-form">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-[11px] font-bold text-slate-400 dark:text-slate-500 block mb-1 uppercase">
                  {isBengali ? "আপনার নাম *" : "YOUR NAME *"}
                </label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder={isBengali ? "নাম লিখুন" : "E.g. Sachi Rai"}
                  className="w-full text-xs sm:text-sm bg-slate-50 dark:bg-slate-950 border border-slate-150 dark:border-slate-800 focus:border-blue-500 rounded-xl px-3.5 py-2.5 text-slate-800 dark:text-slate-100 outline-none transition"
                  id="contact-name-input"
                />
              </div>

              <div>
                <label className="text-[11px] font-bold text-slate-400 dark:text-slate-500 block mb-1 uppercase">
                  {isBengali ? "ইমেইল ঠিকানা *" : "EMAIL ADDRESS *"}
                </label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="name@domain.com"
                  className="w-full text-xs sm:text-sm bg-slate-50 dark:bg-slate-950 border border-slate-150 dark:border-slate-800 focus:border-blue-500 rounded-xl px-3.5 py-2.5 text-slate-800 dark:text-slate-100 outline-none transition"
                  id="contact-email-input"
                />
              </div>
            </div>

            <div>
              <label className="text-[11px] font-bold text-slate-400 dark:text-slate-500 block mb-1 uppercase">
                {isBengali ? "বিষয়" : "SUBJECT"}
              </label>
              <input
                type="text"
                value={formData.subject}
                onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                placeholder={isBengali ? "যোগাযোগের বিষয়" : "Exam Inquiry, Project Collaboration"}
                className="w-full text-xs sm:text-sm bg-slate-50 dark:bg-slate-950 border border-slate-150 dark:border-slate-800 focus:border-blue-500 rounded-xl px-3.5 py-2.5 text-slate-800 dark:text-slate-100 outline-none transition"
                id="contact-subject-input"
              />
            </div>

            <div>
              <label className="text-[11px] font-bold text-slate-400 dark:text-slate-500 block mb-1 uppercase">
                {isBengali ? "বার্তা *" : "MESSAGE CONTENT *"}
              </label>
              <textarea
                rows={4}
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                placeholder={isBengali ? "আপনার বার্তা লিখুন..." : "Type your detailed message..."}
                className="w-full text-xs sm:text-sm bg-slate-50 dark:bg-slate-950 border border-slate-150 dark:border-slate-800 focus:border-blue-500 rounded-xl px-3.5 py-2.5 text-slate-800 dark:text-slate-100 outline-none transition resize-none"
                id="contact-message-input"
              />
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-3 bg-gradient-to-r from-blue-600 to-indigo-700 hover:from-blue-700 hover:to-indigo-800 text-white text-xs sm:text-sm font-bold rounded-xl shadow-lg shadow-blue-500/10 cursor-pointer flex items-center justify-center gap-2 transition active:scale-98"
              id="contact-submit-btn"
            >
              {isSubmitting ? (
                <span>{isBengali ? "বার্তা পাঠানো হচ্ছে..." : "Sending Message..."}</span>
              ) : (
                <>
                  <Send className="w-4 h-4" />
                  <span>{isBengali ? "বার্তা পাঠান" : "Send Message"}</span>
                </>
              )}
            </button>
          </form>
        </div>

        {/* Maps panel */}
        <div className="flex flex-col gap-4">
          <div className="flex-1 rounded-2xl overflow-hidden border border-slate-100 dark:border-slate-800 min-h-[220px] sm:min-h-[280px] bg-slate-100 relative shadow-sm">
            
            {/* Dumuria College official high resolution iframe embed coordinates maps */}
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3678.9318182903823!2d89.4214534!3d22.8050186!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39ff842cff66a4ff%3A0x8fcad859d0408560!2sDumuria%20College!5e0!3m2!1sen!2sbd!4v1700000000000!5m2!1sen!2sbd"
              className="absolute inset-0 w-full h-full border-0 pointer-events-auto"
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>

          <div className="bg-slate-50/50 dark:bg-slate-950/20 p-4 rounded-xl border border-slate-100 dark:border-slate-800 flex items-center gap-3">
            <Clock className="w-5 h-5 text-indigo-500 shrink-0" />
            <div className="text-xs text-slate-500 dark:text-slate-400">
              <span className="font-bold text-slate-700 dark:text-slate-200 block mb-0.5">
                {isBengali ? "সাক্ষাতের সময়" : "CANDOUR HOURS"}
              </span>
              <span>
                {isBengali
                  ? "হাতে-কলমে ল্যাব রিলেটেড সাহায্য পেতে অবশ্যই ডুমুরিয়া কলেজের নির্ধারিত আইসিটি ক্লাসরুমে যোগাযোগ করুন।"
                  : "Drop by the staff computer suite for physical verification of course parameters or programming advice."}
              </span>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
