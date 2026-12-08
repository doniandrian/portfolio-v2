import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { workTimeline, educationTimeline } from "../data/portfolioData";

gsap.registerPlugin(ScrollTrigger);

export const TimelineSection = () => {
  const sectionRef = useRef(null);
  const progressLineRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (progressLineRef.current) {
        gsap.fromTo(
          progressLineRef.current,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: "none",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 65%",
              end: "bottom 75%",
              scrub: 0.4,
            },
          }
        );
      }

      gsap.utils.toArray(".timeline-card").forEach((card) => {
        gsap.fromTo(
          card,
          { opacity: 0, y: 28 },
          {
            opacity: 1,
            y: 0,
            duration: 0.65,
            ease: "power3.out",
            scrollTrigger: {
              trigger: card,
              start: "top 85%",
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
      id="experience"
      ref={sectionRef}
      className="relative z-10 w-full border-t border-white/[0.06] bg-[#09090B] py-24 md:py-32"
    >
      <div className="mx-auto max-w-[1200px] px-5 md:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <div className="flex items-center gap-3 font-mono text-[12px] uppercase tracking-[0.12em] text-sky-400">
              <span>02</span>
              <span className="h-px w-8 bg-sky-400/40" />
              <span>Journey</span>
            </div>
            <h2 className="mt-4 text-[32px] sm:text-[42px] font-semibold tracking-[-0.03em] text-white">
              Experience &amp; Education
            </h2>
          </div>
          <p className="max-w-[380px] text-[14.5px] leading-relaxed text-zinc-400">
            My professional software engineering timeline and computer science
            background.
          </p>
        </div>

        {/* Continuous Vertical Scroll-Animated Timeline */}
        <div className="relative mt-14 pl-7 sm:pl-10">
          {/* Static dark track */}
          <div
            aria-hidden="true"
            className="absolute left-[11px] sm:left-[15px] top-2 bottom-2 w-px bg-white/10"
          />
          {/* Scroll-driven glowing line */}
          <div
            ref={progressLineRef}
            aria-hidden="true"
            style={{ transformOrigin: "top" }}
            className="absolute left-[11px] sm:left-[15px] top-2 bottom-2 w-px bg-gradient-to-b from-sky-400 via-indigo-400 to-emerald-400"
          />

          {/* Work Experience */}
          <div className="mb-4 font-mono text-[11px] uppercase tracking-[0.12em] text-zinc-500">
            Work Experience
          </div>

          <div className="space-y-6">
            {workTimeline.map((item) => (
              <div key={item.id} className="timeline-card relative">
                {/* Timeline node dot */}
                <span
                  aria-hidden="true"
                  className="absolute -left-[23px] sm:-left-[31px] top-7 flex h-3.5 w-3.5 items-center justify-center rounded-full border border-sky-400/70 bg-[#09090B]"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-sky-400" />
                </span>

                <article className="rounded-2xl border border-white/[0.08] bg-[#111114] p-6 sm:p-8 transition-colors hover:border-white/[0.16]">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="flex items-center gap-4">
                      <div className="h-12 w-12 flex-shrink-0 overflow-hidden rounded-xl bg-white p-1.5">
                        <img
                          src={item.logo}
                          alt={item.org}
                          className="h-full w-full object-contain"
                        />
                      </div>
                      <div>
                        <h3 className="text-[20px] font-semibold tracking-[-0.02em] text-white">
                          {item.role}
                        </h3>
                        <p className="text-[14px] text-zinc-400">
                          {item.org} ·{" "}
                          <span className="text-zinc-500">{item.location}</span>
                        </p>
                      </div>
                    </div>

                    <span className="inline-flex self-start sm:self-center rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1 font-mono text-[11.5px] text-zinc-300">
                      {item.period}
                    </span>
                  </div>

                  <p className="mt-5 text-[15px] leading-[1.7] text-zinc-400">
                    {item.summary}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {item.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-white/[0.07] bg-white/[0.03] px-2.5 py-1 font-mono text-[11px] text-zinc-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </article>
              </div>
            ))}
          </div>

          {/* Education */}
          <div className="mt-12 mb-4 font-mono text-[11px] uppercase tracking-[0.12em] text-zinc-500">
            Education
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {educationTimeline.map((edu, idx) => (
              <div key={edu.id} className="timeline-card relative">
                {idx === 0 && (
                  <span
                    aria-hidden="true"
                    className="absolute -left-[23px] sm:-left-[31px] top-7 flex h-3.5 w-3.5 items-center justify-center rounded-full border border-indigo-400/70 bg-[#09090B]"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-indigo-400" />
                  </span>
                )}

                <article className="h-full rounded-2xl border border-white/[0.08] bg-[#111114] p-6 transition-colors hover:border-white/[0.16]">
                  <div className="flex items-center justify-between gap-3">
                    <div className="h-10 w-10 overflow-hidden rounded-lg bg-white p-1">
                      <img
                        src={edu.logo}
                        alt={edu.org}
                        className="h-full w-full object-contain"
                      />
                    </div>
                    <span className="font-mono text-[11px] text-zinc-500">
                      {edu.period}
                    </span>
                  </div>
                  <h3 className="mt-5 text-[16.5px] font-semibold leading-snug text-white">
                    {edu.org}
                  </h3>
                  <p className="mt-1 text-[13.5px] text-sky-300/90">
                    {edu.degree}
                  </p>
                  <p className="mt-3 text-[13.5px] leading-relaxed text-zinc-400">
                    {edu.summary}
                  </p>
                </article>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
