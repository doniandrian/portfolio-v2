import React, { useState } from "react";
import { ArrowUp, ArrowUpRight, Mail, Send } from "lucide-react";
import { AiFillGithub, AiFillLinkedin } from "react-icons/ai";
import { profile } from "../data/portfolioData";

export const ContactSection = ({ onNavigate }) => {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const isValid =
    form.name.trim().length > 0 &&
    form.email.trim().length > 0 &&
    form.message.trim().length > 0;

  return (
    <>
      <section
        id="contact"
        className="relative z-10 w-full border-t border-white/[0.06] bg-[#09090B] py-24 md:py-32"
      >
        <div className="mx-auto max-w-[1200px] px-5 md:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
            {/* Left: Personal Invitation & Direct Links */}
            <div className="lg:col-span-5">
              <div className="flex items-center gap-3 font-mono text-[12px] uppercase tracking-[0.12em] text-sky-400">
                <span>04</span>
                <span className="h-px w-8 bg-sky-400/40" />
                <span>Contact</span>
              </div>

              <h2 className="mt-4 text-[34px] sm:text-[44px] font-semibold leading-[1.08] tracking-[-0.03em] text-white">
                Let&apos;s build something together.
              </h2>

              <p className="mt-4 text-[15.5px] leading-[1.7] text-zinc-400">
                Whether you have a project idea, want to collaborate, or just
                want to say hi — my inbox is always open.
              </p>

              <div className="mt-8 space-y-3">
                <a
                  href={`mailto:${profile.email}`}
                  className="group flex items-center justify-between rounded-xl border border-white/[0.08] bg-[#111114] px-4 py-3.5 transition-colors hover:border-sky-400/40"
                >
                  <div className="flex items-center gap-3">
                    <Mail size={17} className="text-sky-400" />
                    <span className="text-[14px] text-zinc-200 group-hover:text-white">
                      {profile.email}
                    </span>
                  </div>
                  <ArrowUpRight size={15} className="text-zinc-500 group-hover:text-sky-400" />
                </a>

                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between rounded-xl border border-white/[0.08] bg-[#111114] px-4 py-3.5 transition-colors hover:border-sky-400/40"
                >
                  <div className="flex items-center gap-3">
                    <AiFillLinkedin size={18} className="text-indigo-400" />
                    <span className="text-[14px] text-zinc-200 group-hover:text-white">
                      LinkedIn · Doni Andrian
                    </span>
                  </div>
                  <ArrowUpRight size={15} className="text-zinc-500 group-hover:text-sky-400" />
                </a>

                <a
                  href={profile.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between rounded-xl border border-white/[0.08] bg-[#111114] px-4 py-3.5 transition-colors hover:border-sky-400/40"
                >
                  <div className="flex items-center gap-3">
                    <AiFillGithub size={18} className="text-zinc-300" />
                    <span className="text-[14px] text-zinc-200 group-hover:text-white">
                      GitHub · @doniandrian
                    </span>
                  </div>
                  <ArrowUpRight size={15} className="text-zinc-500 group-hover:text-sky-400" />
                </a>
              </div>
            </div>

            {/* Right: Sleek Dark Formspree Contact Form */}
            <div className="lg:col-span-7">
              <form
                action={profile.formspreeAction}
                method="POST"
                className="rounded-2xl border border-white/[0.08] bg-[#111114] p-6 sm:p-8"
              >
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="pf-name"
                      className="block font-mono text-[11px] uppercase tracking-[0.08em] text-zinc-500 mb-2"
                    >
                      Name
                    </label>
                    <input
                      id="pf-name"
                      type="text"
                      name="name"
                      required
                      placeholder="Your name"
                      value={form.name}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, name: e.target.value }))
                      }
                      className="w-full rounded-xl border border-white/[0.09] bg-[#09090B] px-4 py-3 text-[14.5px] text-white placeholder:text-zinc-600 focus:border-sky-400/60 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="pf-email"
                      className="block font-mono text-[11px] uppercase tracking-[0.08em] text-zinc-500 mb-2"
                    >
                      Email
                    </label>
                    <input
                      id="pf-email"
                      type="email"
                      name="email"
                      required
                      placeholder="you@example.com"
                      value={form.email}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, email: e.target.value }))
                      }
                      className="w-full rounded-xl border border-white/[0.09] bg-[#09090B] px-4 py-3 text-[14.5px] text-white placeholder:text-zinc-600 focus:border-sky-400/60 focus:outline-none"
                    />
                  </div>
                </div>

                <div className="mt-4">
                  <label
                    htmlFor="pf-message"
                    className="block font-mono text-[11px] uppercase tracking-[0.08em] text-zinc-500 mb-2"
                  >
                    Message
                  </label>
                  <textarea
                    id="pf-message"
                    name="message"
                    rows={5}
                    required
                    placeholder="Hi Doni, I'd love to chat about..."
                    value={form.message}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, message: e.target.value }))
                    }
                    className="w-full resize-none rounded-xl border border-white/[0.09] bg-[#09090B] px-4 py-3 text-[14.5px] text-white placeholder:text-zinc-600 focus:border-sky-400/60 focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={!isValid}
                  className={`mt-6 w-full inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3.5 text-[14.5px] font-medium transition-colors ${
                    isValid
                      ? "bg-white text-zinc-950 hover:bg-zinc-200"
                      : "bg-white/[0.07] text-zinc-500 cursor-not-allowed"
                  }`}
                >
                  <span>Send Message</span>
                  <Send size={15} />
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Clean Minimal Personal Footer */}
      <footer className="w-full border-t border-white/[0.06] bg-[#09090B] py-8">
        <div className="mx-auto flex max-w-[1200px] flex-col sm:flex-row items-center justify-between gap-4 px-5 md:px-8 text-[13px] text-zinc-500">
          <p>
            © {new Date().getFullYear()} {profile.name} · Built in Bandung with
            React, Three.js &amp; GSAP.
          </p>
          <button
            type="button"
            onClick={() => onNavigate && onNavigate("#hero")}
            className="inline-flex items-center gap-1.5 rounded-lg border border-white/[0.08] bg-white/[0.03] px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.06em] text-zinc-400 transition-colors hover:border-white/20 hover:text-white"
          >
            <span>Top</span>
            <ArrowUp size={13} />
          </button>
        </div>
      </footer>
    </>
  );
};
