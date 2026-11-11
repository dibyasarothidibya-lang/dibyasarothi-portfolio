"use client";

import { useState } from "react";
import { CheckCircle2, Send } from "lucide-react";

export function ContactFormClient() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const mailtoUrl = `mailto:dibyasarothidibya@gmail.com?subject=${encodeURIComponent(
      `[Portfolio Inquiry] ${subject || "Software Engineering Contact"}`
    )}&body=${encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`
    )}`;

    window.location.href = mailtoUrl;
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="p-6 bg-[#f0fdfa] border border-[#ccfbf1] rounded-lg text-center space-y-2">
        <CheckCircle2 className="w-8 h-8 text-[#0f766e] mx-auto" />
        <h3 className="font-bold text-sm text-[#1c1917]">
          Thank you for reaching out!
        </h3>
        <p className="text-xs text-[#57534e]">
          Your mail client has been opened with your message pre-formatted. You can also reach me directly at <strong>dibyasarothidibya@gmail.com</strong>.
        </p>
        <button
          onClick={() => setSubmitted(false)}
          className="text-xs font-semibold text-[#0f766e] underline pt-2"
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="space-y-1">
        <label className="text-xs font-semibold text-[#1c1917] block">
          Your Name <span className="text-[#c2410c]">*</span>
        </label>
        <input
          type="text"
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="e.g. Dr. Alex Vance / Sarah Jenkins"
          className="w-full px-3 py-2 text-xs bg-[#fbfbf9] border border-[#d6d3d1] rounded text-[#1c1917] focus:ring-2 focus:ring-[#0f766e] focus:outline-none"
        />
      </div>

      <div className="space-y-1">
        <label className="text-xs font-semibold text-[#1c1917] block">
          Your Email Address <span className="text-[#c2410c]">*</span>
        </label>
        <input
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="e.g. name@institution.edu or name@company.com"
          className="w-full px-3 py-2 text-xs bg-[#fbfbf9] border border-[#d6d3d1] rounded text-[#1c1917] focus:ring-2 focus:ring-[#0f766e] focus:outline-none"
        />
      </div>

      <div className="space-y-1">
        <label className="text-xs font-semibold text-[#1c1917] block">
          Topic / Inquiring Focus <span className="text-[#c2410c]">*</span>
        </label>
        <input
          type="text"
          required
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          placeholder="e.g. Software Engineering Opportunity / University Research"
          className="w-full px-3 py-2 text-xs bg-[#fbfbf9] border border-[#d6d3d1] rounded text-[#1c1917] focus:ring-2 focus:ring-[#0f766e] focus:outline-none"
        />
      </div>

      <div className="space-y-1">
        <label className="text-xs font-semibold text-[#1c1917] block">
          Message <span className="text-[#c2410c]">*</span>
        </label>
        <textarea
          required
          rows={4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Provide context on your engineering role, project, or academic inquiry..."
          className="w-full px-3 py-2 text-xs bg-[#fbfbf9] border border-[#d6d3d1] rounded text-[#1c1917] focus:ring-2 focus:ring-[#0f766e] focus:outline-none resize-y"
        />
      </div>

      <button
        type="submit"
        className="w-full py-2.5 px-4 rounded bg-[#1c1917] text-[#fbfbf9] text-xs font-semibold hover:bg-[#0f766e] transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-xs"
      >
        <Send className="w-3.5 h-3.5" />
        <span>Transmit Message</span>
      </button>
    </form>
  );
}
