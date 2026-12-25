import { useEffect, useRef } from "react";

type FlakeLayer = 0 | 1 | 2;

type Snowflake = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  alpha: number;
  swayAmp: number;
  swayFreq: number;
  phase: number;
  layer: FlakeLayer;
  rotation: number;
  rotSpeed: number;
  crystalline: boolean;
};

type SpreadPuff = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  alpha: number;
  life: number;
  maxLife: number;
};

function randomRange(min: number, max: number): number {
  return min + Math.random() * (max - min);
}

function createFlake(width: number, height: number, spawnAtTop: boolean): Snowflake {
  const roll = Math.random();
  const layer: FlakeLayer = roll < 0.45 ? 0 : roll < 0.85 ? 1 : 2;

  const radius =
    layer === 0
      ? randomRange(1.1, 2.2)
      : layer === 1
        ? randomRange(2.2, 4.0)
        : randomRange(4.2, 6.8);

  const vy =
    layer === 0
      ? randomRange(0.45, 0.95)
      : layer === 1
        ? randomRange(0.85, 1.55)
        : randomRange(1.35, 2.2);

  const alpha =
    layer === 0
      ? randomRange(0.38, 0.62)
      : layer === 1
        ? randomRange(0.55, 0.82)
        : randomRange(0.35, 0.65);

  return {
    x: randomRange(-40, width + 40),
    y: spawnAtTop ? randomRange(-height * 0.18, -8) : randomRange(0, height),
    vx: randomRange(-0.25, 0.25),
    vy,
    radius,
    alpha,
    swayAmp: layer === 0 ? randomRange(0.18, 0.45) : randomRange(0.35, 0.95),
    swayFreq: randomRange(0.008, 0.022),
    phase: randomRange(0, Math.PI * 2),
    layer,
    rotation: randomRange(0, Math.PI * 2),
    rotSpeed: randomRange(-0.015, 0.015),
    crystalline: layer === 1 && Math.random() < 0.28,
  };
}

function drawCrystalFlake(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  radius: number,
  rotation: number,
  alpha: number,
) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rotation);
  ctx.strokeStyle = `rgba(255, 255, 255, ${alpha})`;
  ctx.shadowColor = `rgba(195, 215, 235, ${alpha * 0.55})`;
  ctx.shadowBlur = 3;
  ctx.lineWidth = Math.max(0.75, radius * 0.22);
  ctx.lineCap = "round";

  for (let i = 0; i < 6; i++) {
    ctx.rotate(Math.PI / 3);
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(0, -radius);
    ctx.moveTo(0, -radius * 0.55);
    ctx.lineTo(radius * 0.28, -radius * 0.78);
    ctx.moveTo(0, -radius * 0.55);
    ctx.lineTo(-radius * 0.28, -radius * 0.78);
    ctx.stroke();
  }
  ctx.restore();
}

function drawSoftFlake(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  radius: number,
  alpha: number,
  layer: FlakeLayer,
) {
  const glowRadius = layer === 2 ? radius * 1.9 : radius * 1.45;
  const gradient = ctx.createRadialGradient(x, y, 0, x, y, glowRadius);
  gradient.addColorStop(0, `rgba(255, 255, 255, ${alpha})`);
  gradient.addColorStop(0.5, `rgba(244, 249, 255, ${alpha * 0.72})`);
  gradient.addColorStop(0.85, `rgba(218, 232, 248, ${alpha * 0.24})`);
  gradient.addColorStop(1, "rgba(218, 232, 248, 0)");

  ctx.beginPath();
  ctx.fillStyle = gradient;
  ctx.arc(x, y, glowRadius, 0, Math.PI * 2);
  ctx.fill();
}

/**
 * Full-viewport realistic winter snowfall overlay with multi-layer parallax depth,
 * wind gusts, gentle cursor air-current dispersion, and soft bottom-edge spreading.
 */
export function WinterSnowfall() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();

    const targetCount =
      width < 640 ? 26 : Math.max(55, Math.min(135, Math.round((width * height) / 14500)));
    const flakes: Snowflake[] = Array.from({ length: targetCount }, () =>
      createFlake(width, height, false),
    );
    const puffs: SpreadPuff[] = [];

    const pointer = { x: -9999, y: -9999, vx: 0, vy: 0, active: false };
    let lastMouseX = -9999;
    let lastMouseY = -9999;

    const onPointerMove = (e: PointerEvent) => {
      if (lastMouseX !== -9999) {
        pointer.vx = Math.max(-18, Math.min(18, e.clientX - lastMouseX));
        pointer.vy = Math.max(-18, Math.min(18, e.clientY - lastMouseY));
      }
      lastMouseX = e.clientX;
      lastMouseY = e.clientY;
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.active = true;
    };

    const onPointerLeave = () => {
      pointer.active = false;
    };

    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerleave", onPointerLeave);

    let rafId = 0;
    let tick = 0;

    const render = () => {
      if (document.hidden) {
        rafId = window.requestAnimationFrame(render);
        return;
      }

      tick += 1;
      ctx.clearRect(0, 0, width, height);

      // Gentle layered winter breeze
      const globalWind =
        Math.sin(tick * 0.0045) * 0.35 +
        Math.sin(tick * 0.011 + 1.4) * 0.18 +
        0.12;

      pointer.vx *= 0.9;
      pointer.vy *= 0.9;

      for (let i = 0; i < flakes.length; i++) {
        const f = flakes[i]!;
        f.phase += f.swayFreq;
        f.rotation += f.rotSpeed;

        const layerWindScale = f.layer === 0 ? 0.65 : f.layer === 1 ? 1.0 : 1.35;
        const swayX = Math.sin(f.phase) * f.swayAmp;

        // Gentle air-current dispersion around pointer
        if (pointer.active) {
          const dx = f.x - pointer.x;
          const dy = f.y - pointer.y;
          const distSq = dx * dx + dy * dy;
          const radius = 120;
          if (distSq < radius * radius && distSq > 1) {
            const dist = Math.sqrt(distSq);
            const force = (1 - dist / radius) * 0.45 * layerWindScale;
            f.vx += (dx / dist) * force + pointer.vx * 0.018;
            f.vy = Math.max(0.25, f.vy + (dy / dist) * force * 0.25 + pointer.vy * 0.008);
          }
        }

        f.vx *= 0.96;
        f.x += f.vx + swayX + globalWind * layerWindScale;
        f.y += f.vy;

        // Wrap horizontally
        if (f.x > width + 36) f.x = -36;
        if (f.x < -36) f.x = width + 36;

        // Soft spreading puff when reaching the bottom edge
        if (f.y >= height - 4) {
          if (puffs.length < 70 && Math.random() < 0.55) {
            const puffCount = f.layer === 2 ? 3 : 2;
            for (let p = 0; p < puffCount; p++) {
              puffs.push({
                x: f.x + randomRange(-4, 4),
                y: height - randomRange(1, 5),
                vx: (p === 0 ? -1 : 1) * randomRange(0.4, 1.35) + globalWind * 0.6,
                vy: -randomRange(0.08, 0.38),
                radius: f.radius * randomRange(0.85, 1.45),
                alpha: f.alpha * 0.65,
                life: 0,
                maxLife: randomRange(22, 42),
              });
            }
          }
          flakes[i] = createFlake(width, height, true);
          continue;
        }

        if (f.crystalline) {
          drawCrystalFlake(ctx, f.x, f.y, f.radius * 1.45, f.rotation, f.alpha);
        } else {
          drawSoftFlake(ctx, f.x, f.y, f.radius, f.alpha, f.layer);
        }
      }

      // Render spreading snow puffs along the bottom edge
      for (let i = puffs.length - 1; i >= 0; i--) {
        const p = puffs[i]!;
        p.life += 1;
        if (p.life >= p.maxLife) {
          puffs.splice(i, 1);
          continue;
        }
        const progress = p.life / p.maxLife;
        p.x += p.vx;
        p.y += p.vy;
        p.vx *= 0.95;
        p.radius += 0.08;

        const currentAlpha = p.alpha * (1 - progress);
        drawSoftFlake(ctx, p.x, p.y, p.radius, currentAlpha, 1);
      }

      rafId = window.requestAnimationFrame(render);
    };

    rafId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerleave", onPointerLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-40"
    />
  );
}
