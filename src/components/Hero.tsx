"use client";

import { motion } from "framer-motion";

const ease = [0.22, 1, 0.36, 1] as const;

export default function Hero() {
  return (
    <section className="relative h-screen min-h-[700px] w-full overflow-hidden">
      {/* Key art background — static, full-bleed. The Shrouded Frontier logo is baked into the lower-right of the image. */}
      <div className="absolute inset-0">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: "url(/assets/sfth-CONCEPT_01_Title.jpg)" }}
        />
        {/* Edge darkening to seat the image on the page and improve CTA readability */}
        <div className="absolute inset-0 bg-gradient-to-b from-bg/20 via-transparent to-bg/85" />
        <div className="absolute inset-0 bg-gradient-to-r from-bg/30 via-transparent to-bg/30" />
      </div>

      {/* Tagline + CTAs — vertically centered */}
      <div className="relative z-10 flex h-full flex-col items-center justify-center px-6 text-center">
        {/* Radial darkening behind text for legibility against the sunset */}
        <div
          className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-[60%] w-[120%] max-w-[1200px]"
          style={{
            background:
              "radial-gradient(ellipse at center, rgba(14,10,8,0.7) 0%, rgba(14,10,8,0.45) 35%, transparent 70%)",
          }}
        />

        <motion.h1
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3, ease }}
          className="relative font-display text-[clamp(2.4rem,5.5vw,4.8rem)] tracking-[0.04em] leading-[1.05] text-bone mb-3 max-w-[22ch]"
          style={{
            textShadow:
              "0 2px 24px rgba(0,0,0,0.85), 0 0 40px rgba(0,0,0,0.6)",
          }}
        >
          Every contract <span className="text-amber">bends the frontier.</span>
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, scaleX: 0 }}
          animate={{ opacity: 1, scaleX: 1 }}
          transition={{ duration: 0.9, delay: 0.7, ease }}
          className="relative mb-8 h-px w-16 bg-amber/60 origin-center"
        />

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.85, ease }}
          className="relative flex flex-wrap items-center justify-center gap-4"
        >
          <a
            href="https://store.steampowered.com/app/4544460/Shrouded_Frontier/"
            target="_blank"
            rel="noopener noreferrer"
            className="group relative font-cta text-[13px] font-bold tracking-cta uppercase px-9 py-4 bg-amber text-bg rounded-[3px] transition-all duration-300 ease-out3 hover:bg-ember hover:-translate-y-0.5 hover:shadow-[0_10px_40px_rgba(217,122,31,0.4)] active:scale-[0.98]"
          >
            Wishlist on Steam
          </a>
          <a
            href="https://discord.gg/F989mkaRgR"
            target="_blank"
            rel="noopener noreferrer"
            className="group relative font-cta text-[13px] font-bold tracking-cta uppercase px-9 py-4 text-bone rounded-[3px] transition-all duration-300 ease-out3 hover:-translate-y-0.5 hover:bg-bone/[0.06] active:scale-[0.98]"
            style={{ boxShadow: "inset 0 0 0 1.5px rgba(235,226,212,0.4)" }}
          >
            Join Discord
          </a>
        </motion.div>
      </div>
    </section>
  );
}
