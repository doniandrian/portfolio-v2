import React, { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { AiFillGithub, AiFillLinkedin } from "react-icons/ai";
import { profile } from "../data/portfolioData";

const links = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

export const PortfolioNavbar = ({ onNavigate }) => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNav = (e, href) => {
    e.preventDefault();
    setOpen(false);
    if (onNavigate) onNavigate(href);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#09090B]/80 backdrop-blur-xl border-b border-white/[0.07]"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-[74px] max-w-[1200px] items-center justify-between px-5 md:px-8">
        {/* Personal Brand */}
        <a
          href="#hero"
          onClick={(e) => handleNav(e, "#hero")}
          className="flex items-center gap-2.5 group"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/15 bg-white/[0.04] font-mono text-[12px] font-medium text-white transition-colors group-hover:border-sky-400/50 group-hover:text-sky-300">
            {profile.monogram}
          </span>
          <span className="text-[15px] font-medium tracking-[-0.02em] text-zinc-100">
            {profile.name}
          </span>
        </a>

        {/* Center Nav */}
        <nav className="hidden md:flex items-center gap-1 rounded-full border border-white/[0.08] bg-white/[0.03] px-2 py-1.5 backdrop-blur-md">
          {links.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={(e) => handleNav(e, item.href)}
              className="rounded-full px-4 py-1.5 text-[13.5px] text-zinc-400 transition-colors hover:bg-white/[0.07] hover:text-white"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Right Personal Socials */}
        <div className="hidden md:flex items-center gap-2">
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/[0.08] bg-white/[0.03] text-zinc-400 transition-colors hover:border-white/20 hover:text-white"
          >
            <AiFillGithub size={18} />
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/[0.08] bg-white/[0.03] text-zinc-400 transition-colors hover:border-white/20 hover:text-white"
          >
            <AiFillLinkedin size={18} />
          </a>
        </div>

        {/* Mobile toggle */}
        <button
          type="button"
          aria-label="Toggle menu"
          onClick={() => setOpen((v) => !v)}
          className="md:hidden flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 text-zinc-200"
        >
          {open ? <X size={18} /> : <Menu size={18} />}
        </button>
      </div>

      {open && (
        <div className="md:hidden border-b border-white/[0.08] bg-[#09090B]/95 backdrop-blur-xl px-5 pb-5 pt-2">
          <div className="flex flex-col gap-1">
            {links.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => handleNav(e, item.href)}
                className="rounded-lg px-3 py-2.5 text-[15px] text-zinc-300 hover:bg-white/[0.06] hover:text-white"
              >
                {item.label}
              </a>
            ))}
          </div>
          <div className="mt-4 flex items-center gap-3 border-t border-white/[0.08] pt-4">
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 flex items-center justify-center gap-2 rounded-lg border border-white/10 py-2 text-[13px] text-zinc-300"
            >
              <AiFillGithub size={16} /> GitHub
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 flex items-center justify-center gap-2 rounded-lg border border-white/10 py-2 text-[13px] text-zinc-300"
            >
              <AiFillLinkedin size={16} /> LinkedIn
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
