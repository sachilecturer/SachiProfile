import React, { useState, useRef, useEffect } from "react";
import { MessageSquare, X, Send, Sparkles, User, HelpCircle, Loader2 } from "lucide-react";
import { sabyasachiProfile } from "../data";

interface ChatMessage {
  id: string;
  role: "user" | "model";
  content: string;
  timestamp: Date;
}

interface ChatbotProps {
  isBengali: boolean;
}

export default function Chatbot({ isBengali }: ChatbotProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputMessage, setInputMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const sampleQuestionsEn = [
    "Where does Sabyasachi Bairagi work?",
    "What are his core tech skills?",
    "Tell me about his academic credentials.",
    "How can I contact him?"
  ];

  const sampleQuestionsBn = [
    "তিনি কোথায় কর্মরত?",
    "তার প্রধান দক্ষতাগুলো কী কী?",
    "তার একাডেমিক ব্যাকগ্রাউন্ড কেমন?",
    "কিভাবে স্যারের সাথে যোগাযোগ করবো?"
  ];

  const sampleQuestions = isBengali ? sampleQuestionsBn : sampleQuestionsEn;

  // Initialize with a welcome message
  useEffect(() => {
    if (messages.length === 0) {
      setMessages([
        {
          id: "welcome",
          role: "model",
          content: isBengali
            ? "নমস্কার! আমি সব্যসাচী স্যারের ভার্চুয়াল এআই সহকারী (SachiAI)। স্যার সম্পর্কে আপনার যে কোনো প্রশ্ন আমাকে করতে পারেন (যেমন: তার কর্মস্থল, দক্ষতা, শিক্ষা, প্রজেক্ট, বা যোগাযোগের মাধ্যম)। আমি আপনাকে সাহায্য করতে প্রস্তুত!"
            : "Hello! I am Sabyasachi Sir's Virtual AI assistant (SachiAI). You can ask me any questions about him, his tech skills, education history, portfolio projects, or contact information. How can I assist you today?",
          timestamp: new Date()
        }
      ]);
    }
  }, [isBengali, messages.length]);

  // Scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isOpen]);

  const handleSendMessage = async (textToSend: string) => {
    if (!textToSend.trim() || isLoading) return;

    // Add user message to history
    const userMsg: ChatMessage = {
      id: Math.random().toString(),
      role: "user",
      content: textToSend,
      timestamp: new Date()
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputMessage("");
    setIsLoading(true);

    try {
      // Build a simplified history for API request
      const chatHistory = messages
        .filter((m) => m.id !== "welcome")
        .map((m) => ({
          role: m.role,
          content: m.content
        }));

      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: textToSend,
          history: chatHistory
        })
      });

      if (!res.ok) {
        throw new Error("Failed to send message to proxy");
      }

      const data = await res.json();
      
      const modelMsg: ChatMessage = {
        id: Math.random().toString(),
        role: "model",
        content: data.text || "I am processing Sabyasachi's credentials. Please try again.",
        timestamp: new Date()
      };

      setMessages((prev) => [...prev, modelMsg]);
    } catch (error) {
      console.error(error);
      const errMsg: ChatMessage = {
        id: Math.random().toString(),
        role: "model",
        content: isBengali
          ? "দুঃখিত, আইসিটি এআই প্রক্সি সংযোগে ত্রুটি দেখা দিয়েছে। অনুগ্রহ করে কিছুক্ষণ পর আবার চেষ্টা করুন।"
          : "Sorry, I encountered a temporary connection issue. Please try again shortly.",
        timestamp: new Date()
      };
      setMessages((prev) => [...prev, errMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div id="ai-chatbot-widget" className="fixed bottom-6 right-6 z-50 font-sans">
      {/* Floating Trigger Button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="flex items-center gap-2 px-4 py-3.5 bg-gradient-to-r from-blue-600 to-indigo-700 text-white rounded-full shadow-2xl hover:shadow-indigo-550/50 hover:-translate-y-1 transition duration-300 pointer-events-auto active:scale-95 group"
          id="chatbot-trigger-btn"
        >
          <div className="relative">
            <MessageSquare className="w-5 h-5 group-hover:scale-110 transition duration-300" />
            <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-emerald-400 border border-white rounded-full animate-pulse" />
          </div>
          <span className="text-sm font-medium pr-1">
            {isBengali ? "স্যারের এআই অ্যাসিস্ট্যান্ট" : "Chat with SachiAI"}
          </span>
        </button>
      )}

      {/* Chat Window Panel */}
      {isOpen && (
        <div
          className="w-[360px] sm:w-[420px] h-[550px] bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-2xl flex flex-col overflow-hidden animate-in fade-in zoom-in-95 duration-200"
          id="chatbot-window-panel"
        >
          {/* Header Panel */}
          <div className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white p-4 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-md">
                <Sparkles className="w-5 h-5 text-indigo-100 animate-spin-slow" />
              </div>
              <div>
                <h3 className="font-semibold text-sm leading-tight">SachiAI Assistant</h3>
                <span className="text-[11px] text-emerald-300 flex items-center gap-1 font-mono">
                  <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-ping" />
                  ONLINE | 24/7 ICT Tutor
                </span>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="p-1 hover:bg-white/10 rounded-lg transition duration-200"
              id="chatbot-close-btn"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Messages Panel */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-50 dark:bg-slate-950/40">
            {messages.map((m) => (
              <div
                key={m.id}
                className={`flex gap-2.5 ${m.role === "user" ? "flex-row-reverse" : "justify-start"}`}
              >
                {/* Avatar Icon */}
                <div
                  className={`w-7.5 h-7.5 rounded-full flex items-center justify-center shrink-0 text-xs font-semibold ${
                    m.role === "user"
                      ? "bg-indigo-100 text-indigo-700 dark:bg-indigo-900/40 dark:text-indigo-300"
                      : "bg-blue-600 text-white"
                  }`}
                >
                  {m.role === "user" ? <User className="w-4 h-4" /> : "S"}
                </div>

                {/* Msg Bubble */}
                <div className="max-w-[78%]">
                  <div
                    className={`p-3 rounded-2xl text-sm shadow-sm leading-relaxed whitespace-pre-wrap ${
                      m.role === "user"
                        ? "bg-blue-600 text-white rounded-tr-none"
                        : "bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-200 border border-slate-100 dark:border-slate-800 rounded-tl-none"
                    }`}
                  >
                    {m.content}
                  </div>
                  <span className="text-[9px] text-slate-400 dark:text-slate-500 mt-1 block px-1">
                    {m.timestamp.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                  </span>
                </div>
              </div>
            ))}

            {isLoading && (
              <div className="flex gap-2.5 justify-start">
                <div className="w-7.5 h-7.5 rounded-full bg-blue-600 text-white flex items-center justify-center text-xs font-semibold shrink-0">
                  S
                </div>
                <div className="bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-800 p-3 rounded-2xl rounded-tl-none shadow-sm flex items-center gap-2">
                  <Loader2 className="w-4 h-4 text-blue-600 dark:text-indigo-400 animate-spin" />
                  <span className="text-xs text-slate-500 dark:text-slate-400 font-medium animate-pulse">
                    {isBengali ? "সব্যসাচী স্পেস থেকে খুঁজছি..." : "Searching credentials..."}
                  </span>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Quick Suggestions Helper */}
          {messages.length === 1 && !isLoading && (
            <div className="p-3 bg-white dark:bg-slate-900 border-t border-slate-100 dark:border-slate-800 flex flex-col gap-1.5 shrink-0">
              <span className="text-[10px] uppercase tracking-wider text-slate-400 dark:text-slate-500 font-bold flex items-center gap-1 font-sans">
                <HelpCircle className="w-3.5 h-3.5 text-blue-500" />
                {isBengali ? "বহুল জিজ্ঞাসিত প্রশ্ন" : "Frequently Asked Questions"}
              </span>
              <div className="flex flex-wrap gap-1.5 scrollbar-thin">
                {sampleQuestions.map((q, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleSendMessage(q)}
                    className="text-xs text-left bg-slate-50 dark:bg-slate-800 hover:bg-blue-50 hover:text-blue-700 dark:hover:bg-slate-800 dark:hover:text-amber-400 p-2 rounded-lg text-slate-600 dark:text-slate-300 border border-slate-100 dark:border-slate-800/80 transition duration-200"
                  >
                    {q}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Input Footer Panel */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSendMessage(inputMessage);
            }}
            className="p-3 bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800/80 flex gap-2 shrink-0"
          >
            <input
              type="text"
              value={inputMessage}
              onChange={(e) => setInputMessage(e.target.value)}
              placeholder={
                isBengali
                  ? "স্যারের যোগ্যতা বা কাজ সম্পর্কে জানুন..."
                  : "Ask about Sabyasachi's academic work..."
              }
              className="flex-1 text-sm bg-slate-100 dark:bg-slate-800 focus:bg-white dark:focus:bg-slate-950 px-3.5 py-2.5 rounded-xl border border-transparent focus:border-blue-500 text-slate-800 dark:text-slate-100 outline-none transition duration-200"
              disabled={isLoading}
              id="chatbot-text-input"
            />
            <button
              type="submit"
              disabled={!inputMessage.trim() || isLoading}
              className="p-2.5 bg-blue-600 hover:bg-blue-700 dark:bg-indigo-600 dark:hover:bg-indigo-700 text-white rounded-xl disabled:bg-slate-200 dark:disabled:bg-slate-800 disabled:text-slate-400 cursor-pointer active:scale-95 transition duration-200"
              id="chatbot-submit-btn"
            >
              <Send className="w-4.5 h-4.5" />
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
