import React, { useState } from "react";
import { Mail, MapPin, Copy, Check, ExternalLink, Send, Info } from "lucide-react";
import { PROFILE } from "../data/portfolioData";

export default function ContactApp({ darkMode }) {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [errors, setErrors] = useState({});
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [preparedDraft, setPreparedDraft] = useState(false);

  const card = darkMode
    ? "bg-white/5 border-white/10"
    : "bg-neutral-50/90 border-neutral-200/80";

  const inputCls = darkMode
    ? "border-white/15 bg-white/5 text-white placeholder:text-neutral-400 focus:border-sky-400"
    : "border-neutral-300 bg-white text-neutral-900 placeholder:text-neutral-400 focus:border-sky-500";

  const validate = () => {
    const next = {};
    if (!form.name.trim()) next.name = "Please enter your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = "Please enter a valid email address.";
    }
    if (!form.subject.trim()) next.subject = "Please enter a subject.";
    if (form.message.trim().length < 10) {
      next.message = "Message should be at least 10 characters.";
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      // Clipboard may be unavailable in restricted contexts
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    const subject = encodeURIComponent(form.subject.trim());
    const body = encodeURIComponent(
      `Name: ${form.name.trim()}\nEmail: ${form.email.trim()}\n\n${form.message.trim()}`
    );
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
    setPreparedDraft(true);
  };

  return (
    <div className="grid gap-6 p-6 sm:p-8 lg:grid-cols-[260px_1fr]">
      {/* Left Direct Channels */}
      <div className="space-y-4">
        <div>
          <h1 className="text-xl font-bold tracking-tight">Contact</h1>
          <p className="mt-1 text-xs opacity-70">
            Reach out for Full Stack, Backend, or MERN/Laravel opportunities.
          </p>
        </div>

        <div className={`space-y-3 rounded-2xl border p-4 ${card}`}>
          <div>
            <div className="text-[11px] font-semibold uppercase tracking-wider opacity-55">
              Email
            </div>
            <div className="mt-1 flex items-center justify-between gap-2">
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-1.5 truncate text-xs font-medium text-sky-600 hover:underline dark:text-sky-400"
              >
                <Mail size={13} />
                {PROFILE.email}
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                title="Copy email"
                className="rounded-lg p-1.5 opacity-70 transition-colors hover:bg-black/5 hover:opacity-100 dark:hover:bg-white/10"
              >
                {copiedEmail ? <Check size={13} className="text-emerald-500" /> : <Copy size={13} />}
              </button>
            </div>
          </div>

          <div>
            <div className="text-[11px] font-semibold uppercase tracking-wider opacity-55">
              Location
            </div>
            <div className="mt-1 inline-flex items-center gap-1.5 text-xs font-medium">
              <MapPin size={13} className="text-sky-500" />
              {PROFILE.location}
            </div>
          </div>

          <div className="border-t border-current/10 pt-3">
            <div className="mb-2 text-[11px] font-semibold uppercase tracking-wider opacity-55">
              Profiles
            </div>
            <div className="space-y-1.5">
              {[
                { label: "LinkedIn", url: PROFILE.socials.linkedin },
                { label: "GitHub", url: PROFILE.socials.github },
                { label: "Instagram", url: PROFILE.socials.instagram },
              ].map((social) => (
                <a
                  key={social.label}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`flex items-center justify-between rounded-xl px-2.5 py-1.5 text-xs font-medium transition-colors ${
                    darkMode ? "hover:bg-white/10" : "hover:bg-black/5"
                  }`}
                >
                  <span>{social.label}</span>
                  <ExternalLink size={12} className="opacity-55" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Right Validated Contact Form */}
      <form onSubmit={handleSubmit} noValidate className={`space-y-4 rounded-2xl border p-5 ${card}`}>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1 block text-xs font-medium">Name</label>
            <input
              type="text"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              placeholder="Your name"
              className={`w-full rounded-xl border px-3 py-2 text-xs outline-none transition-colors ${inputCls}`}
            />
            {errors.name && <p className="mt-1 text-[11px] text-rose-500">{errors.name}</p>}
          </div>

          <div>
            <label className="mb-1 block text-xs font-medium">Email</label>
            <input
              type="email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              placeholder="you@example.com"
              className={`w-full rounded-xl border px-3 py-2 text-xs outline-none transition-colors ${inputCls}`}
            />
            {errors.email && <p className="mt-1 text-[11px] text-rose-500">{errors.email}</p>}
          </div>
        </div>

        <div>
          <label className="mb-1 block text-xs font-medium">Subject</label>
          <input
            type="text"
            value={form.subject}
            onChange={(e) => setForm({ ...form, subject: e.target.value })}
            placeholder="Project inquiry or role"
            className={`w-full rounded-xl border px-3 py-2 text-xs outline-none transition-colors ${inputCls}`}
          />
          {errors.subject && <p className="mt-1 text-[11px] text-rose-500">{errors.subject}</p>}
        </div>

        <div>
          <label className="mb-1 block text-xs font-medium">Message</label>
          <textarea
            rows={4}
            value={form.message}
            onChange={(e) => setForm({ ...form, message: e.target.value })}
            placeholder="Write your message..."
            className={`w-full resize-none rounded-xl border px-3 py-2 text-xs outline-none transition-colors ${inputCls}`}
          />
          {errors.message && <p className="mt-1 text-[11px] text-rose-500">{errors.message}</p>}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="submit"
            className="inline-flex items-center gap-1.5 rounded-xl bg-sky-600 px-4 py-2 text-xs font-semibold text-white shadow-sm transition-colors hover:bg-sky-700"
          >
            <Send size={13} />
            Send Message
          </button>

          <span className="inline-flex items-center gap-1.5 text-[11px] opacity-65">
            <Info size={12} />
            Opens your default email client to send directly to {PROFILE.email}
          </span>
        </div>

        {preparedDraft && (
          <div className="rounded-xl bg-sky-500/10 px-3.5 py-2.5 text-xs text-sky-700 dark:text-sky-300">
            Email draft prepared in your mail client for{" "}
            <span className="font-semibold">{PROFILE.email}</span>. If no mail app opened, you can
            copy my email address on the left.
          </div>
        )}
      </form>
    </div>
  );
}
