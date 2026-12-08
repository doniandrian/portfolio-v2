import React, { useEffect, useRef } from "react";
import * as THREE from "three";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MapPin, Briefcase, GraduationCap } from "lucide-react";
import { profile, skillGroups, allSkills } from "../data/portfolioData";

gsap.registerPlugin(ScrollTrigger);

// Compact dark-minimalist 3D Skill Sphere Constellation (modernized upgrade of SkillBall)
const SkillConstellation3D = () => {
  const hostRef = useRef(null);

  useEffect(() => {
    const container = hostRef.current;
    if (!container) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      45,
      container.clientWidth / container.clientHeight,
      0.1,
      100
    );
    camera.position.set(0, 0, 8.8);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";
    renderer.domElement.style.display = "block";
    container.appendChild(renderer.domElement);

    const group = new THREE.Group();
    scene.add(group);

    // Fibonacci sphere distribution for balanced 3D placement
    const radius = 3.0;
    const points = allSkills.map((_, i) => {
      const phi = Math.acos(1 - (2 * (i + 0.5)) / allSkills.length);
      const theta = Math.PI * (1 + Math.sqrt(5)) * i;
      return new THREE.Vector3(
        radius * Math.sin(phi) * Math.cos(theta),
        radius * Math.sin(phi) * Math.sin(theta),
        radius * Math.cos(phi)
      );
    });

    // Subtle wireframe sphere core
    const sphereGeo = new THREE.IcosahedronGeometry(radius * 0.72, 1);
    const sphereMat = new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
      wireframe: true,
      transparent: true,
      opacity: 0.08,
    });
    group.add(new THREE.Mesh(sphereGeo, sphereMat));

    // Nearest-neighbor constellation lines
    const lineVerts = [];
    const seen = new Set();
    points.forEach((p, i) => {
      points
        .map((q, j) => ({ j, d: p.distanceTo(q) }))
        .filter((o) => o.j !== i)
        .sort((a, b) => a.d - b.d)
        .slice(0, 2)
        .forEach(({ j }) => {
          const k = `${Math.min(i, j)}-${Math.max(i, j)}`;
          if (seen.has(k)) return;
          seen.add(k);
          lineVerts.push(p.x, p.y, p.z, points[j].x, points[j].y, points[j].z);
        });
    });
    const lineGeo = new THREE.BufferGeometry();
    lineGeo.setAttribute(
      "position",
      new THREE.Float32BufferAttribute(lineVerts, 3)
    );
    const lineMat = new THREE.LineBasicMaterial({
      color: 0x818cf8,
      transparent: true,
      opacity: 0.16,
    });
    group.add(new THREE.LineSegments(lineGeo, lineMat));

    // Crisp label sprites
    const sprites = allSkills.map((label, i) => {
      const c = document.createElement("canvas");
      c.width = 256;
      c.height = 64;
      const ctx = c.getContext("2d");
      ctx.font = '500 26px "JetBrains Mono", monospace';
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillStyle = i % 3 === 0 ? "#7DD3FC" : i % 3 === 1 ? "#F4F4F5" : "#C7D2FE";
      ctx.fillText(label, 128, 32);

      const tex = new THREE.CanvasTexture(c);
      const mat = new THREE.SpriteMaterial({
        map: tex,
        transparent: true,
        depthWrite: false,
      });
      const sprite = new THREE.Sprite(mat);
      sprite.position.copy(points[i]);
      sprite.scale.set(1.85, 0.46, 1);
      group.add(sprite);
      return { sprite, mat, tex };
    });

    const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
    const onMove = (e) => {
      const r = container.getBoundingClientRect();
      pointer.tx = ((e.clientX - r.left) / r.width - 0.5) * 2;
      pointer.ty = ((e.clientY - r.top) / r.height - 0.5) * 2;
    };
    const onLeave = () => {
      pointer.tx = 0;
      pointer.ty = 0;
    };
    container.addEventListener("pointermove", onMove, { passive: true });
    container.addEventListener("pointerleave", onLeave);

    const onResize = () => {
      if (!container) return;
      camera.aspect = container.clientWidth / container.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(container.clientWidth, container.clientHeight);
    };
    window.addEventListener("resize", onResize);

    let rafId = 0;
    const worldPos = new THREE.Vector3();

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      pointer.x += (pointer.tx - pointer.x) * 0.05;
      pointer.y += (pointer.ty - pointer.y) * 0.05;

      group.rotation.y += 0.004 + pointer.x * 0.008;
      group.rotation.x += 0.0015 + pointer.y * 0.006;

      sprites.forEach(({ sprite, mat }) => {
        sprite.getWorldPosition(worldPos);
        const depth = THREE.MathUtils.clamp((worldPos.z + radius) / (radius * 2), 0, 1);
        mat.opacity = 0.25 + depth * 0.75;
      });

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(rafId);
      container.removeEventListener("pointermove", onMove);
      container.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("resize", onResize);
      sphereGeo.dispose();
      sphereMat.dispose();
      lineGeo.dispose();
      lineMat.dispose();
      sprites.forEach(({ mat, tex }) => {
        tex.dispose();
        mat.dispose();
      });
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div className="relative h-[360px] md:h-[420px] w-full overflow-hidden rounded-2xl border border-white/[0.08] bg-[#111114]">
      <div className="pointer-events-none absolute left-5 top-4 z-10 flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.08em] text-zinc-500">
        <span className="h-1.5 w-1.5 rounded-full bg-sky-400" />
        <span>Interactive 3D Stack</span>
      </div>
      <div ref={hostRef} className="h-full w-full" />
    </div>
  );
};

export const AboutSection = () => {
  const quoteWrapRef = useRef(null);
  const wordsRef = useRef([]);
  const words = profile.aboutStatement.split(" ");

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to(wordsRef.current, {
        color: "#FAFAFA",
        stagger: 0.06,
        ease: "none",
        scrollTrigger: {
          trigger: quoteWrapRef.current,
          start: "top 75%",
          end: "bottom 55%",
          scrub: 0.5,
        },
      });
    }, quoteWrapRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="about"
      className="relative z-10 w-full border-t border-white/[0.06] bg-[#09090B] py-24 md:py-32"
    >
      <div className="mx-auto max-w-[1200px] px-5 md:px-8">
        {/* Section Eyebrow */}
        <div className="flex items-center gap-3 font-mono text-[12px] uppercase tracking-[0.12em] text-sky-400">
          <span>01</span>
          <span className="h-px w-8 bg-sky-400/40" />
          <span>About Me</span>
        </div>

        {/* Scroll-lit personal statement (inspired by Scale's scroll-reveal animation, tailored to dark minimalist portfolio) */}
        <div ref={quoteWrapRef} className="mt-8 max-w-[980px]">
          <p className="text-[28px] sm:text-[38px] md:text-[46px] font-medium leading-[1.18] tracking-[-0.025em]">
            {words.map((word, idx) => (
              <span
                key={idx}
                ref={(el) => (wordsRef.current[idx] = el)}
                className="inline-block mr-[0.26em]"
                style={{ color: "#3F3F46" }}
              >
                {word}
              </span>
            ))}
          </p>
        </div>

        {/* Personal Details + Interactive 3D Skill Constellation */}
        <div className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          {/* Left: Bio + Quick Facts + Skill Groups */}
          <div className="lg:col-span-7 space-y-8">
            <p className="text-[16px] leading-[1.75] text-zinc-400">
              {profile.aboutPersonal}
            </p>

            {/* Quick Facts Strip */}
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              <div className="rounded-xl border border-white/[0.07] bg-[#111114] p-4">
                <MapPin size={16} className="text-sky-400" />
                <p className="mt-2.5 font-mono text-[10.5px] uppercase tracking-[0.08em] text-zinc-500">
                  Location
                </p>
                <p className="mt-0.5 text-[14px] font-medium text-zinc-100">
                  Bandung, Indonesia
                </p>
              </div>
              <div className="rounded-xl border border-white/[0.07] bg-[#111114] p-4">
                <Briefcase size={16} className="text-indigo-400" />
                <p className="mt-2.5 font-mono text-[10.5px] uppercase tracking-[0.08em] text-zinc-500">
                  Current Focus
                </p>
                <p className="mt-0.5 text-[14px] font-medium text-zinc-100">
                  Smart Factory
                </p>
              </div>
              <div className="rounded-xl border border-white/[0.07] bg-[#111114] p-4">
                <GraduationCap size={16} className="text-emerald-400" />
                <p className="mt-2.5 font-mono text-[10.5px] uppercase tracking-[0.08em] text-zinc-500">
                  Degree
                </p>
                <p className="mt-0.5 text-[14px] font-medium text-zinc-100">
                  B.Sc. CS · UNPAR
                </p>
              </div>
            </div>

            {/* Categorized Tech Stack */}
            <div className="space-y-5 pt-2">
              {skillGroups.map((group) => (
                <div key={group.category}>
                  <p className="font-mono text-[11px] uppercase tracking-[0.09em] text-zinc-500">
                    {group.category}
                  </p>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {group.items.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-lg border border-white/[0.08] bg-white/[0.03] px-3 py-1.5 text-[13px] text-zinc-300 transition-colors hover:border-sky-400/40 hover:text-white"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: 3D Skill Constellation */}
          <div className="lg:col-span-5">
            <SkillConstellation3D />
          </div>
        </div>
      </div>
    </section>
  );
};
