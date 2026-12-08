import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, X } from "lucide-react";
import { showcaseProjects } from "../data/portfolioData";

gsap.registerPlugin(ScrollTrigger);

export const ProjectsSection = () => {
  const sectionRef = useRef(null);
  const [activeProject, setActiveProject] = useState(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray(".project-showcase-card").forEach((card, i) => {
        gsap.fromTo(
          card,
          { opacity: 0, y: 36 },
          {
            opacity: 1,
            y: 0,
            duration: 0.7,
            delay: (i % 2) * 0.08,
            ease: "power3.out",
            scrollTrigger: {
              trigger: card,
              start: "top 86%",
              once: true,
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="relative z-10 w-full border-t border-white/[0.06] bg-[#09090B] py-24 md:py-32"
    >
      <div className="mx-auto max-w-[1200px] px-5 md:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <div className="flex items-center gap-3 font-mono text-[12px] uppercase tracking-[0.12em] text-sky-400">
              <span>03</span>
              <span className="h-px w-8 bg-sky-400/40" />
              <span>Selected Work</span>
            </div>
            <h2 className="mt-4 text-[32px] sm:text-[42px] font-semibold tracking-[-0.03em] text-white">
              Featured Projects
            </h2>
          </div>
          <p className="max-w-[380px] text-[14.5px] leading-relaxed text-zinc-400">
            A curated collection of software applications, web platforms,
            algorithms, and automation tools I&apos;ve built.
          </p>
        </div>

        {/* Large 2-Column Project Showcase Cards */}
        <div className="mt-14 grid grid-cols-1 gap-7 md:grid-cols-2">
          {showcaseProjects.map((project) => (
            <article
              key={project.id}
              onClick={() => setActiveProject(project)}
              className="project-showcase-card group cursor-pointer flex flex-col overflow-hidden rounded-2xl border border-white/[0.08] bg-[#111114] transition-all duration-300 hover:border-sky-400/35 hover:bg-[#141418]"
            >
              {/* Large Visual Preview Frame */}
              <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-white/[0.06] bg-zinc-900">
                <img
                  src={project.image}
                  alt={project.title}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#111114]/70 via-transparent to-transparent opacity-60 transition-opacity group-hover:opacity-30" />

                <div className="absolute left-4 top-4 flex items-center gap-2 rounded-lg border border-white/15 bg-[#09090B]/75 px-3 py-1 backdrop-blur-md">
                  <span className="font-mono text-[11px] text-sky-400">
                    {project.number}
                  </span>
                  <span className="h-3 w-px bg-white/15" />
                  <span className="font-mono text-[10.5px] uppercase tracking-[0.06em] text-zinc-200">
                    {project.category}
                  </span>
                </div>

                <span className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-[#09090B]/75 text-zinc-200 backdrop-blur-md transition-all group-hover:border-sky-400/50 group-hover:bg-white group-hover:text-black">
                  <ArrowUpRight size={16} />
                </span>
              </div>

              {/* Card Details */}
              <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                <div>
                  <h3 className="text-[22px] sm:text-[24px] font-semibold tracking-[-0.02em] text-white transition-colors group-hover:text-sky-200">
                    {project.title}
                  </h3>
                  <p className="mt-2.5 text-[14.5px] leading-[1.65] text-zinc-400">
                    {project.description}
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap gap-2 pt-4 border-t border-white/[0.06]">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md border border-white/[0.07] bg-white/[0.03] px-2.5 py-1 font-mono text-[11px] text-zinc-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Full Preview Modal */}
      {activeProject && (
        <div
          onClick={() => setActiveProject(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-[780px] overflow-hidden rounded-2xl border border-white/15 bg-[#111114] text-white shadow-2xl"
          >
            <div className="relative aspect-[16/10] w-full bg-zinc-950">
              <img
                src={activeProject.image}
                alt={activeProject.title}
                className="h-full w-full object-contain bg-zinc-950"
              />
              <button
                type="button"
                aria-label="Close preview"
                onClick={() => setActiveProject(null)}
                className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-black/75 text-white hover:bg-white hover:text-black"
              >
                <X size={18} />
              </button>
            </div>
            <div className="p-6 sm:p-8">
              <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.08em] text-sky-400">
                <span>{activeProject.number}</span>
                <span>·</span>
                <span>{activeProject.category}</span>
              </div>
              <h3 className="mt-2 text-[26px] font-semibold tracking-[-0.02em]">
                {activeProject.title}
              </h3>
              <p className="mt-3 text-[15px] leading-relaxed text-zinc-400">
                {activeProject.description}
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                {activeProject.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md border border-white/10 bg-white/[0.04] px-3 py-1 font-mono text-[11.5px] text-zinc-300"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
