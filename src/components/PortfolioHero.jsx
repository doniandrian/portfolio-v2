import React, { useEffect, useRef } from "react";
import * as THREE from "three";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowDown, ArrowUpRight, Mail } from "lucide-react";
import { AiFillGithub, AiFillLinkedin } from "react-icons/ai";
import { profile } from "../data/portfolioData";

gsap.registerPlugin(ScrollTrigger);

export const PortfolioHero = ({ onNavigate }) => {
  const sectionRef = useRef(null);
  const canvasHostRef = useRef(null);
  const contentRef = useRef(null);
  const scrollHintRef = useRef(null);
  const progressRef = useRef(0);

  useEffect(() => {
    const container = canvasHostRef.current;
    if (!container) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      42,
      container.clientWidth / container.clientHeight,
      0.1,
      100
    );
    camera.position.set(0, 0, 7.5);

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

    // Sculptural 3D layered geometric centerpiece (original personal developer aesthetic)
    const rootGroup = new THREE.Group();
    scene.add(rootGroup);

    // Core faceted dark glass icosahedron
    const coreGeo = new THREE.IcosahedronGeometry(1.45, 1);
    const coreMat = new THREE.MeshPhysicalMaterial({
      color: 0x11151c,
      roughness: 0.25,
      metalness: 0.65,
      flatShading: true,
      transparent: true,
      opacity: 0.88,
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    rootGroup.add(coreMesh);

    // Inner glowing wireframe shell
    const innerWireGeo = new THREE.IcosahedronGeometry(1.52, 1);
    const innerWireMat = new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
      wireframe: true,
      transparent: true,
      opacity: 0.32,
    });
    const innerWire = new THREE.Mesh(innerWireGeo, innerWireMat);
    rootGroup.add(innerWire);

    // Outer architectural wireframe cage (expands outward on scroll!)
    const outerWireGeo = new THREE.IcosahedronGeometry(2.15, 1);
    const outerWireMat = new THREE.MeshBasicMaterial({
      color: 0xa1a1aa,
      wireframe: true,
      transparent: true,
      opacity: 0.14,
    });
    const outerWire = new THREE.Mesh(outerWireGeo, outerWireMat);
    rootGroup.add(outerWire);

    // 3 Orbital Precision Rings (pull apart in Z/tilt as user scrolls)
    const ringGeo1 = new THREE.TorusGeometry(2.55, 0.008, 12, 120);
    const ringMat1 = new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.35,
    });
    const ring1 = new THREE.Mesh(ringGeo1, ringMat1);
    ring1.rotation.set(Math.PI * 0.35, 0.2, 0);
    rootGroup.add(ring1);

    const ringGeo2 = new THREE.TorusGeometry(2.95, 0.007, 12, 120);
    const ringMat2 = new THREE.MeshBasicMaterial({
      color: 0x818cf8,
      transparent: true,
      opacity: 0.24,
    });
    const ring2 = new THREE.Mesh(ringGeo2, ringMat2);
    ring2.rotation.set(-Math.PI * 0.28, 0.5, 0.3);
    rootGroup.add(ring2);

    // Floating ambient particle constellation around the sculpture
    const particleCount = 160;
    const basePositions = new Float32Array(particleCount * 3);
    const positions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      const r = 2.4 + Math.random() * 2.8;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      const x = r * Math.sin(phi) * Math.cos(theta);
      const y = r * Math.sin(phi) * Math.sin(theta);
      const z = r * Math.cos(phi);
      basePositions[i * 3] = x;
      basePositions[i * 3 + 1] = y;
      basePositions[i * 3 + 2] = z;
      positions[i * 3] = x;
      positions[i * 3 + 1] = y;
      positions[i * 3 + 2] = z;
    }
    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    const pMat = new THREE.PointsMaterial({
      color: 0xe4e4e7,
      size: 0.032,
      transparent: true,
      opacity: 0.55,
    });
    const particles = new THREE.Points(pGeo, pMat);
    rootGroup.add(particles);

    // Crisp studio lighting
    const ambient = new THREE.AmbientLight(0xffffff, 0.45);
    scene.add(ambient);
    const keyLight = new THREE.DirectionalLight(0x38bdf8, 2.2);
    keyLight.position.set(4, 3, 5);
    scene.add(keyLight);
    const rimLight = new THREE.DirectionalLight(0x818cf8, 1.8);
    rimLight.position.set(-5, -2, 3);
    scene.add(rimLight);

    // Pointer parallax
    const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
    const onPointerMove = (e) => {
      pointer.tx = (e.clientX / window.innerWidth - 0.5) * 2;
      pointer.ty = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener("pointermove", onPointerMove, { passive: true });

    const onResize = () => {
      if (!container) return;
      camera.aspect = container.clientWidth / container.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(container.clientWidth, container.clientHeight);
    };
    window.addEventListener("resize", onResize);

    // GSAP ScrollTrigger drives smooth 3D expansion & hero exit
    const st = ScrollTrigger.create({
      trigger: sectionRef.current,
      start: "top top",
      end: "bottom bottom",
      scrub: 0.6,
      onUpdate: (self) => {
        progressRef.current = self.progress;
      },
    });

    let rafId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();
      const p = progressRef.current;
      const eased = 1 - Math.pow(1 - p, 2.5);

      pointer.x += (pointer.tx - pointer.x) * 0.045;
      pointer.y += (pointer.ty - pointer.y) * 0.045;

      const isDesktop = container.clientWidth >= 1024;
      // Start on right side on desktop; gently drift center & expand as user scrolls
      const startX = isDesktop ? 2.15 : 0;
      const startY = isDesktop ? 0.05 : 0.4;
      rootGroup.position.x = THREE.MathUtils.lerp(startX, 0, eased);
      rootGroup.position.y = THREE.MathUtils.lerp(startY, 0.25, eased);
      rootGroup.position.z = THREE.MathUtils.lerp(0, 1.4, eased);

      rootGroup.rotation.y = t * 0.18 + eased * 1.4 + pointer.x * 0.35;
      rootGroup.rotation.x = Math.sin(t * 0.14) * 0.15 + eased * 0.35 + pointer.y * 0.22;

      // Scroll-driven depth expansion ("pull-apart" feel reimagined for the 3D sculpture)
      const coreScale = THREE.MathUtils.lerp(1.0, 0.72, eased);
      coreMesh.scale.setScalar(coreScale);
      innerWire.scale.setScalar(THREE.MathUtils.lerp(1.0, 1.28, eased));
      outerWire.scale.setScalar(THREE.MathUtils.lerp(1.0, 1.65, eased));

      ring1.rotation.z = t * 0.15 + eased * 1.1;
      ring1.scale.setScalar(THREE.MathUtils.lerp(1.0, 1.45, eased));
      ring2.rotation.z = -t * 0.12 - eased * 0.9;
      ring2.scale.setScalar(THREE.MathUtils.lerp(1.0, 1.55, eased));

      // Expand particles outward subtly on scroll
      const posAttr = pGeo.attributes.position;
      const spread = 1 + eased * 0.65;
      for (let i = 0; i < particleCount; i++) {
        posAttr.array[i * 3] = basePositions[i * 3] * spread;
        posAttr.array[i * 3 + 1] = basePositions[i * 3 + 1] * spread;
        posAttr.array[i * 3 + 2] = basePositions[i * 3 + 2] * spread;
      }
      posAttr.needsUpdate = true;
      pMat.opacity = THREE.MathUtils.lerp(0.55, 0.2, eased);
      coreMat.opacity = THREE.MathUtils.lerp(0.88, 0.25, eased);
      innerWireMat.opacity = THREE.MathUtils.lerp(0.32, 0.5, eased);
      outerWireMat.opacity = THREE.MathUtils.lerp(0.14, 0.28, eased);

      // Smoothly lift & fade hero copy on scroll
      if (contentRef.current) {
        const textFade = 1 - THREE.MathUtils.clamp((p - 0.08) / 0.55, 0, 1);
        contentRef.current.style.opacity = String(textFade);
        contentRef.current.style.transform = `translate3d(0, ${-p * 75}px, 0)`;
      }
      if (scrollHintRef.current) {
        scrollHintRef.current.style.opacity = String(
          1 - THREE.MathUtils.clamp(p / 0.2, 0, 1)
        );
      }

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(rafId);
      st.kill();
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("resize", onResize);
      coreGeo.dispose();
      coreMat.dispose();
      innerWireGeo.dispose();
      innerWireMat.dispose();
      outerWireGeo.dispose();
      outerWireMat.dispose();
      ringGeo1.dispose();
      ringMat1.dispose();
      ringGeo2.dispose();
      ringMat2.dispose();
      pGeo.dispose();
      pMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative w-full h-[185vh] bg-[#09090B]"
    >
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        {/* Ambient radial dark gradients */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(60% 50% at 75% 45%, rgba(56,189,248,0.10) 0%, rgba(129,140,248,0.06) 45%, rgba(9,9,11,0) 100%)",
          }}
        />

        {/* Interactive Three.js 3D Canvas */}
        <div
          ref={canvasHostRef}
          className="absolute inset-0 h-full w-full"
          aria-hidden="true"
        />

        {/* Personal Hero Content */}
        <div
          ref={contentRef}
          className="relative z-10 mx-auto flex h-full max-w-[1200px] flex-col justify-center px-5 pt-14 md:px-8"
        >
          <div className="max-w-[650px]">
            {/* Status pill */}
            <div className="inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1.5 backdrop-blur-md">
              <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
              <span className="font-mono text-[11.5px] tracking-[0.04em] text-zinc-300">
                {profile.role} · {profile.currentCompany}
              </span>
            </div>

            <h1 className="mt-7 text-[42px] sm:text-[58px] md:text-[68px] font-semibold leading-[1.04] tracking-[-0.035em] text-white">
              Hi, I&apos;m{" "}
              <span className="bg-gradient-to-r from-white via-sky-200 to-indigo-300 bg-clip-text text-transparent">
                {profile.name}.
              </span>
            </h1>

            <p className="mt-6 max-w-[540px] text-[16px] sm:text-[18px] leading-[1.65] text-zinc-400">
              {profile.tagline}
            </p>

            {/* Primary personal actions */}
            <div className="mt-9 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={() => onNavigate && onNavigate("#projects")}
                className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-[14.5px] font-medium text-zinc-950 transition-all hover:bg-zinc-200"
              >
                <span>View Projects</span>
                <ArrowUpRight size={16} />
              </button>

              <button
                type="button"
                onClick={() => onNavigate && onNavigate("#contact")}
                className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-5 py-3 text-[14.5px] font-medium text-zinc-100 backdrop-blur-md transition-colors hover:border-white/30 hover:bg-white/[0.08]"
              >
                <Mail size={15} />
                <span>Contact Me</span>
              </button>
            </div>

            {/* Subtle inline personal metadata */}
            <div className="mt-12 flex flex-wrap items-center gap-6 text-[13px] text-zinc-500">
              <span className="font-mono text-[12px] text-zinc-400">
                {profile.location}
              </span>
              <span className="h-1 w-1 rounded-full bg-zinc-700" />
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-zinc-400 transition-colors hover:text-white"
              >
                <AiFillGithub size={16} /> github.com/doniandrian
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-zinc-400 transition-colors hover:text-white"
              >
                <AiFillLinkedin size={16} /> LinkedIn
              </a>
            </div>
          </div>
        </div>

        {/* Bottom subtle scroll hint */}
        <div
          ref={scrollHintRef}
          className="pointer-events-none absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 text-zinc-500"
        >
          <span className="font-mono text-[10.5px] uppercase tracking-[0.14em]">
            Scroll
          </span>
          <ArrowDown size={14} className="animate-bounce" />
        </div>
      </div>
    </section>
  );
};
