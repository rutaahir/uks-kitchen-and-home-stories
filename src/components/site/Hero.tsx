import { Link } from "@tanstack/react-router";
import { motion, useScroll, useTransform } from "motion/react";
import { Pause, Play } from "lucide-react";
import { useEffect, useRef, useState, type CSSProperties } from "react";

import { heroSlides } from "@/lib/site-data";
import { cn } from "@/lib/utils";

const HEADLINE = [
  { word: "Crafting" },
  { word: "Exceptional" },
  { word: "Kitchens", accent: true },
  { word: "for" },
  { word: "Modern" },
  { word: "Living" },
];

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);

  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "22%"]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "-18%"]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  // Decided after mount: the server cannot read the visitor's motion setting.
  useEffect(() => {
    setPlaying(!window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  useEffect(() => {
    if (!playing) return;
    const id = window.setInterval(() => setIndex((i) => (i + 1) % heroSlides.length), 6500);
    return () => window.clearInterval(id);
  }, [playing]);

  return (
    <section
      ref={ref}
      aria-label="Introduction"
      className="relative isolate flex min-h-svh items-end overflow-hidden bg-charcoal text-on-image"
    >
      <motion.div className="hero-open absolute inset-0 -z-10" style={{ y: imageY }}>
        {heroSlides.map((slide, i) => (
          <img
            key={slide.src}
            src={slide.src}
            alt={i === index ? slide.alt : ""}
            width={slide.width}
            height={slide.height}
            fetchPriority={i === 0 ? "high" : "low"}
            className={cn(
              "absolute inset-0 size-full object-cover brightness-105 transition-opacity duration-[1800ms] ease-in-out",
              i === index ? "kenburns opacity-100" : "opacity-0",
            )}
          />
        ))}
        <div className="absolute inset-0 bg-linear-to-t from-charcoal/45 via-charcoal/10 to-charcoal/20" />
      </motion.div>

      <motion.div
        className="mx-auto w-full max-w-[1400px] px-6 pt-28 pb-24 sm:pt-32 sm:pb-28 lg:px-10 lg:pb-32"
        style={{ y: textY, opacity: textOpacity }}
      >
        <div className="max-w-3xl lg:ml-[18%]">
          <p className="eyebrow hero-fade text-on-image/80">
            Bespoke Kitchens — Est. UKS Interiors
          </p>
          <h1 className="mt-4 text-[2.4rem] leading-[1.06] sm:mt-6 sm:text-6xl lg:text-[5.25rem]">
            {HEADLINE.map(({ word, accent }, i) => (
              <span key={word} className="hero-word" style={{ "--i": i } as CSSProperties}>
                <span className={accent ? "text-gold-light italic" : undefined}>
                  {word}
                  {i < HEADLINE.length - 1 ? "\u00A0" : ""}
                </span>
              </span>
            ))}
          </h1>
          <p className="hero-fade mt-5 max-w-xl text-sm leading-6 text-on-image/85 [--d:0.65s] sm:mt-7 sm:text-base sm:leading-7">
            Bespoke kitchen design combining elegance, functionality and uncompromising
            craftsmanship — created in close collaboration with discerning homeowners.
          </p>
          <div className="hero-fade mt-7 flex flex-wrap gap-3 [--d:0.85s] sm:mt-10 sm:gap-4">
            <Link to="/projects" className="btn-uks btn-uks-light">
              View Projects <span className="arrow">→</span>
            </Link>
            <Link to="/contact" className="btn-uks btn-uks-light">
              Schedule Consultation
            </Link>
          </div>
        </div>
      </motion.div>

      <div className="hero-fade absolute bottom-8 left-6 flex items-center gap-4 [--d:1.1s] lg:left-10">
        <div className="flex items-center gap-1">
          {heroSlides.map((slide, i) => (
            <button
              key={slide.src}
              type="button"
              aria-label={`Show photo ${i + 1} of ${heroSlides.length}`}
              aria-current={i === index}
              onClick={() => {
                setIndex(i);
                setPlaying(false);
              }}
              className="group/dot flex size-6 items-center justify-center focus-visible:outline-2 focus-visible:outline-gold-light"
            >
              <span
                className={cn(
                  "block h-px transition-all duration-700 ease-luxe",
                  i === index
                    ? "w-6 bg-gold-light"
                    : "w-3 bg-on-image/60 group-hover/dot:bg-on-image",
                )}
              />
            </button>
          ))}
        </div>
        <button
          type="button"
          onClick={() => setPlaying((p) => !p)}
          aria-label={playing ? "Pause slideshow" : "Play slideshow"}
          className="inline-flex size-8 items-center justify-center border border-on-image/50 transition-colors duration-300 hover:bg-on-image hover:text-charcoal focus-visible:outline-2 focus-visible:outline-gold-light"
        >
          {playing ? <Pause className="size-3" /> : <Play className="size-3" />}
        </button>
      </div>

      <div
        aria-hidden="true"
        className="hero-fade absolute right-6 bottom-8 hidden flex-col items-center gap-3 [--d:1.1s] md:flex lg:right-10"
      >
        <span className="eyebrow text-[0.6rem] [writing-mode:vertical-rl]">Scroll</span>
        <span className="scroll-cue block h-12 w-px bg-on-image" />
      </div>
    </section>
  );
}
