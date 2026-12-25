import { useLocation, useNavigate } from "@tanstack/react-router";
import { X } from "lucide-react";
import { useEffect, useRef, useState } from "react";

type MagicParticle = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  alpha: number;
  life: number;
  maxLife: number;
  gold: boolean;
};

const BANNER_W = 388;
const BANNER_H = 92;

/**
 * Draws the flat, high-DPI aerial tow banner (crimson velvet cloth, gold header/footer
 * tape, stitched seams, white typography, and CLICK HERE button) onto an offscreen canvas
 * so it can be sliced into 2px vertical strips for a realistic unified fabric wave.
 */
function buildBannerSourceCanvas(dpr: number): HTMLCanvasElement {
  const off = document.createElement("canvas");
  off.width = Math.floor(BANNER_W * dpr);
  off.height = Math.floor(BANNER_H * dpr);
  const ctx = off.getContext("2d");
  if (!ctx) return off;

  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

  const left = 14;
  const right = 354;
  const top = 18;
  const bottom = 72;
  const midY = (top + bottom) / 2;
  const notchX = 28;

  // Crimson velvet cloth shape with swallowtail left edge
  ctx.beginPath();
  ctx.moveTo(left, top);
  ctx.lineTo(right, top);
  ctx.lineTo(right, bottom);
  ctx.lineTo(left, bottom);
  ctx.lineTo(notchX, midY);
  ctx.closePath();

  const velvet = ctx.createLinearGradient(left, 0, right, 0);
  velvet.addColorStop(0, "#680813");
  velvet.addColorStop(0.25, "#a61324");
  velvet.addColorStop(0.52, "#870c1a");
  velvet.addColorStop(0.78, "#b5172a");
  velvet.addColorStop(1, "#720915");
  ctx.fillStyle = velvet;
  ctx.fill();

  // Subtle stitched vertical panel seams
  ctx.save();
  ctx.strokeStyle = "rgba(255, 255, 255, 0.14)";
  ctx.lineWidth = 1;
  ctx.setLineDash([3, 3]);
  for (const seamX of [118, 240]) {
    ctx.beginPath();
    ctx.moveTo(seamX, top + 3);
    ctx.lineTo(seamX, bottom - 3);
    ctx.stroke();
  }
  ctx.restore();

  // Gold stitched header & footer tape
  const goldGrad = ctx.createLinearGradient(left, 0, right, 0);
  goldGrad.addColorStop(0, "#f5dfa4");
  goldGrad.addColorStop(0.5, "#c99e4c");
  goldGrad.addColorStop(1, "#f5dfa4");
  ctx.strokeStyle = goldGrad;
  ctx.lineWidth = 2.4;
  ctx.lineCap = "round";

  ctx.beginPath();
  ctx.moveTo(left, top);
  ctx.lineTo(right, top);
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(left, bottom);
  ctx.lineTo(right, bottom);
  ctx.stroke();

  // Crisp white typography printed directly onto the banner fabric
  ctx.fillStyle = "rgba(255, 255, 255, 0.96)";
  ctx.font = "600 8.5px Inter, sans-serif";
  ctx.fillText("✦  F E S T I V E   O F F E R S", 40, 35);

  ctx.fillStyle = "#ffffff";
  ctx.font = "500 15px 'Cormorant Garamond', Georgia, serif";
  ctx.fillText("Have you checked the offers?", 40, 56);

  // CLICK HERE -> button printed onto the banner
  const btnX = 250;
  const btnY = 32;
  const btnW = 92;
  const btnH = 26;
  ctx.fillStyle = "rgba(255, 255, 255, 0.16)";
  ctx.strokeStyle = "rgba(255, 255, 255, 0.85)";
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.roundRect(btnX, btnY, btnW, btnH, 2);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = "#ffffff";
  ctx.font = "600 9.5px Inter, sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText("CLICK HERE  →", btnX + btnW / 2, btnY + btnH / 2 + 0.5);

  return off;
}

/**
 * Animated 3D Santa Claus & reindeer sleigh towing a realistic waving aerial
 * red-carpet offers banner across the top of the public site.
 */
export function SantaSleighBanner() {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const trackRef = useRef<HTMLDivElement>(null);
  const bannerCanvasRef = useRef<HTMLCanvasElement>(null);
  const particleCanvasRef = useRef<HTMLCanvasElement>(null);
  const pausedRef = useRef(false);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    if (dismissed) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const el = trackRef.current;
    const bannerCanvas = bannerCanvasRef.current;
    const particleCanvas = particleCanvasRef.current;
    if (!el || !bannerCanvas || !particleCanvas) return;

    const bCtx = bannerCanvas.getContext("2d");
    const pCtx = particleCanvas.getContext("2d");
    if (!bCtx || !pCtx) return;

    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let srcCanvas = buildBannerSourceCanvas(dpr);

    const setupCanvases = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      srcCanvas = buildBannerSourceCanvas(dpr);

      bannerCanvas.width = Math.floor(BANNER_W * dpr);
      bannerCanvas.height = Math.floor(BANNER_H * dpr);
      bannerCanvas.style.width = `${BANNER_W}px`;
      bannerCanvas.style.height = `${BANNER_H}px`;
      bCtx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const w = window.innerWidth;
      const h = 210;
      particleCanvas.width = Math.floor(w * dpr);
      particleCanvas.height = Math.floor(h * dpr);
      particleCanvas.style.width = `${w}px`;
      particleCanvas.style.height = `${h}px`;
      pCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    setupCanvases();
    document.fonts?.ready?.then(() => {
      srcCanvas = buildBannerSourceCanvas(dpr);
    });
    window.addEventListener("resize", setupCanvases);

    const isMobile = window.innerWidth < 640;
    const groupWidth = isMobile ? 450 : 780;
    let x = -groupWidth;
    let tick = 0;
    let speedFactor = 1;
    let rafId = 0;
    const particles: MagicParticle[] = [];

    const step = () => {
      if (!document.hidden) {
        const targetSpeed = pausedRef.current ? 0 : 1;
        speedFactor += (targetSpeed - speedFactor) * 0.08;

        const baseSpeed = Math.max(0.95, window.innerWidth / 880);
        x += baseSpeed * speedFactor;
        tick += 0.042 * (0.2 + 0.8 * speedFactor);

        const currentWidth = window.innerWidth < 640 ? 450 : 780;
        if (x > window.innerWidth + 100) {
          x = -currentWidth;
          particles.length = 0;
        }

        const bobY = Math.sin(tick) * 8;
        const pitchZ = Math.cos(tick) * 1.8 * speedFactor;
        const bankX = Math.sin(tick * 0.7) * 4 * speedFactor;
        const yawY = Math.cos(tick * 0.5) * 5 * speedFactor;

        el.style.transform = `translate3d(${x.toFixed(2)}px, ${bobY.toFixed(2)}px, 0) perspective(1100px) rotateX(${bankX.toFixed(2)}deg) rotateY(${yawY.toFixed(2)}deg) rotateZ(${pitchZ.toFixed(2)}deg)`;

        // Render unified vertical-strip cloth wave (cloth + gold trim + text wave together)
        bCtx.clearRect(0, 0, BANNER_W, BANNER_H);
        const waveT = tick * 2.5;
        const clothStart = 14;
        const clothEnd = 354;
        const stripW = 2;

        for (let sx = clothStart; sx < clothEnd; sx += stripW) {
          const frac = (sx - clothStart) / (clothEnd - clothStart); // 0 = tail, 1 = pole
          const amp = Math.pow(1 - frac, 1.1) * 6.5 + 0.7;
          const phase = (1 - frac) * 7.0 - waveT;
          const dy = Math.sin(phase) * amp;

          bCtx.drawImage(
            srcCanvas,
            sx * dpr,
            0,
            stripW * dpr,
            BANNER_H * dpr,
            sx,
            dy,
            stripW,
            BANNER_H,
          );

          // Realistic vertical cloth-fold highlight / shadow (respecting swallowtail notch)
          const fold = Math.cos(phase);
          if (Math.abs(fold) > 0.08) {
            bCtx.fillStyle =
              fold > 0
                ? `rgba(255, 255, 255, ${(fold * 0.12).toFixed(3)})`
                : `rgba(0, 0, 0, ${(-fold * 0.16).toFixed(3)})`;
            if (sx < 28) {
              const bandH = Math.max(0, ((sx - 14) / 14) * 27);
              if (bandH > 0.5) {
                bCtx.fillRect(sx, 18 + dy, stripW, bandH);
                bCtx.fillRect(sx, 72 + dy - bandH, stripW, bandH);
              }
            } else {
              bCtx.fillRect(sx, 18 + dy, stripW, 54);
            }
          }
        }

        // Draw brass spreader bar (lead pole), grommets, stabilizer cone, Y-bridle & swivel ring
        const poleGrad = bCtx.createLinearGradient(0, 12, 0, 76);
        poleGrad.addColorStop(0, "#fae3a7");
        poleGrad.addColorStop(0.5, "#b88d3d");
        poleGrad.addColorStop(1, "#7a581d");
        bCtx.fillStyle = poleGrad;
        bCtx.beginPath();
        bCtx.roundRect(352, 13, 4.5, 64, 2);
        bCtx.fill();

        // Grommet rings
        for (const gy of [18, 72]) {
          bCtx.beginPath();
          bCtx.arc(354.2, gy, 2.2, 0, Math.PI * 2);
          bCtx.fillStyle = "#f7dfa1";
          bCtx.fill();
          bCtx.strokeStyle = "#6d0914";
          bCtx.lineWidth = 0.8;
          bCtx.stroke();
        }

        // Stabilizer drogue cone at bottom of pole
        bCtx.beginPath();
        bCtx.moveTo(354.2, 77);
        bCtx.lineTo(351, 85);
        bCtx.lineTo(357.5, 85);
        bCtx.closePath();
        bCtx.fillStyle = "#c99e4c";
        bCtx.fill();

        // Y-Bridle cables to swivel ring
        bCtx.strokeStyle = "#f3d488";
        bCtx.lineWidth = 1.4;
        bCtx.beginPath();
        bCtx.moveTo(356, 18);
        bCtx.lineTo(382, 45);
        bCtx.stroke();

        bCtx.strokeStyle = "#d4aa57";
        bCtx.beginPath();
        bCtx.moveTo(356, 72);
        bCtx.lineTo(382, 45);
        bCtx.stroke();

        bCtx.beginPath();
        bCtx.arc(382, 45, 2.6, 0, Math.PI * 2);
        bCtx.fillStyle = "#fae3a7";
        bCtx.fill();
        bCtx.strokeStyle = "#8c6827";
        bCtx.lineWidth = 0.9;
        bCtx.stroke();

        // Emit golden magic stardust from sleigh runners & hooves
        const runnerX = x + 440;
        const runnerY = 96 + bobY;
        if (speedFactor > 0.15 && particles.length < 85) {
          for (let i = 0; i < 2; i++) {
            particles.push({
              x: runnerX + (Math.random() - 0.5) * 110,
              y: runnerY + (Math.random() - 0.5) * 24,
              vx: -1.4 - Math.random() * 1.8,
              vy: (Math.random() - 0.35) * 0.8,
              radius: 1.2 + Math.random() * 2.0,
              alpha: 0.72 + Math.random() * 0.25,
              life: 0,
              maxLife: 24 + Math.random() * 22,
              gold: Math.random() < 0.7,
            });
          }
        }

        pCtx.clearRect(0, 0, window.innerWidth, 210);
        for (let i = particles.length - 1; i >= 0; i--) {
          const p = particles[i]!;
          p.life += 1;
          if (p.life >= p.maxLife) {
            particles.splice(i, 1);
            continue;
          }
          p.x += p.vx;
          p.y += p.vy;
          const a = p.alpha * (1 - p.life / p.maxLife);
          const grad = pCtx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.radius * 2.4);
          if (p.gold) {
            grad.addColorStop(0, `rgba(255, 236, 179, ${a})`);
            grad.addColorStop(0.5, `rgba(218, 175, 92, ${a * 0.6})`);
            grad.addColorStop(1, "rgba(218, 175, 92, 0)");
          } else {
            grad.addColorStop(0, `rgba(255, 255, 255, ${a})`);
            grad.addColorStop(1, "rgba(255, 255, 255, 0)");
          }
          pCtx.beginPath();
          pCtx.fillStyle = grad;
          pCtx.arc(p.x, p.y, p.radius * 2.4, 0, Math.PI * 2);
          pCtx.fill();
        }
      }

      rafId = window.requestAnimationFrame(step);
    };

    rafId = window.requestAnimationFrame(step);
    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", setupCanvases);
    };
  }, [dismissed]);

  if (dismissed) return null;

  async function handleBannerClick() {
    const scrollToOffers = () => {
      const target =
        document.getElementById("selected-appliance-offers") ??
        document.getElementById("home-offers");
      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
        return true;
      }
      return false;
    };

    if (pathname === "/") {
      scrollToOffers();
      return;
    }

    await navigate({ to: "/" });
    window.setTimeout(() => {
      if (!scrollToOffers()) {
        window.setTimeout(scrollToOffers, 250);
      }
    }, 120);
  }

  return (
    <div
      aria-label="Festive Santa offers banner"
      className="pointer-events-none fixed inset-x-0 top-14 z-40 overflow-hidden py-2 sm:top-20 sm:py-3"
    >
      <style>{`
        @keyframes uks-sleigh-gallop-3d {
          0%, 100% { transform: perspective(900px) translateY(0px) rotateX(1deg) rotateY(-2deg) rotateZ(-0.9deg); }
          50% { transform: perspective(900px) translateY(-4px) rotateX(-1.5deg) rotateY(2deg) rotateZ(1.1deg); }
        }
        @keyframes uks-nose-glow {
          0%, 100% { opacity: 0.55; transform: scale(0.9); }
          50% { opacity: 1; transform: scale(1.25); }
        }
        .uks-sleigh-unified-3d { animation: uks-sleigh-gallop-3d 0.85s ease-in-out infinite; }
        .uks-rudolph-aura { animation: uks-nose-glow 1.2s ease-in-out infinite; }
      `}</style>

      {/* Real-time golden stardust wake behind the sleigh */}
      <canvas
        ref={particleCanvasRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0"
      />

      <div
        ref={trackRef}
        onMouseEnter={() => {
          pausedRef.current = true;
        }}
        onMouseLeave={() => {
          pausedRef.current = false;
        }}
        className="pointer-events-auto relative inline-flex items-center will-change-transform"
        style={{ transform: "translate3d(-780px, 0px, 0)" }}
      >
        <div className="inline-flex origin-left scale-[0.58] items-center sm:scale-100">
          {/* Unified Canvas Aerial Tow Banner (zero drop-shadow halo, cloth + text wave together) */}
        <div className="relative flex items-center">
          <button
            type="button"
            onClick={handleBannerClick}
            aria-label="Have you checked the offers? Click here to view offers"
            className="group relative cursor-pointer text-left transition-transform duration-300 hover:scale-[1.02]"
          >
            <canvas ref={bannerCanvasRef} className="block" />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setDismissed(true);
            }}
            aria-label="Close festive offers banner"
            className="z-20 -mt-14 -ml-8 inline-flex size-5 items-center justify-center rounded-full border border-[#f3d488]/80 bg-[#6d0914] text-white transition-colors hover:bg-[#8f0d1c]"
          >
            <X className="size-3" />
          </button>

          {/* Single main tow cable from swivel ring to Santa's sleigh */}
          <svg
            width="36"
            height="36"
            viewBox="0 0 36 36"
            fill="none"
            aria-hidden="true"
            className="-mr-3 -ml-0.5 shrink-0"
          >
            <path d="M0 17 Q 18 22, 36 19" stroke="#f3d488" strokeWidth="1.6" />
          </svg>
        </div>

        {/* Unified 3D Santa & Reindeer Sleigh (clean transparent cutout, zero shadow halo) */}
        <div className="uks-sleigh-unified-3d relative h-24 w-[288px] shrink-0 select-none sm:h-28 sm:w-[336px] md:h-32 md:w-[384px]">
          <img
            src="/images/santa-sleigh-3d.png"
            alt="Santa Claus in his sleigh with reindeer"
            draggable={false}
            className="size-full object-contain"
          />
          <span
            aria-hidden="true"
            className="uks-rudolph-aura pointer-events-none absolute top-[35%] right-[1.5%] size-4 rounded-full bg-red-500/75 blur-[5px]"
          />
        </div>
        </div>
      </div>
    </div>
  );
}
