"use client";

import { motion } from "framer-motion";

const ease = [0.22, 1, 0.36, 1] as const;

export default function World() {
  return (
    <section className="relative z-10 py-32 md:py-40 px-6">
      {/* Faint amber glow behind copy */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
        <div className="h-[420px] w-[60%] max-w-[800px] rounded-full bg-amber/[0.04] blur-[120px]" />
      </div>

      <div className="relative mx-auto max-w-3xl">
        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease }}
          className="mb-12 text-center font-display text-[clamp(2rem,4vw,3.5rem)] tracking-[0.03em] leading-[1.1] text-bone"
        >
          The frontier doesn&apos;t forget. Neither does he.
        </motion.h2>

        <div className="divider-plate mb-14" />

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8, delay: 0.1, ease }}
          className="space-y-7 font-body text-[16px] md:text-[17px] leading-[1.8] text-bone/85 text-balance"
        >
          <p>
            The Shrouded Frontier sits at the galaxy&apos;s edge. Four worlds locked under a corrupt noble
            House. Wealth, weapons, and territory bent toward one purpose. Around them, smaller factions
            break and bend, some opposing the House, some serving it, all of them caught inside a war they
            didn&apos;t ask to fight.
          </p>
          <p>
            <span className="text-amber font-medium">Wraith</span> is a bounty hunter. One arm short of who he
            used to be. He takes contracts because that&apos;s what his hands know how to do. He hunts because
            somewhere out there are the people who took everything from him, and the contracts are how he gets
            close.
          </p>
        </motion.div>

        <motion.blockquote
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8, delay: 0.25, ease }}
          className="mt-16 border-l-2 border-amber pl-6 font-cond text-[clamp(1.1rem,1.6vw,1.4rem)] italic text-bone/90 max-w-[44ch] mx-auto"
        >
          &ldquo;You bring them in, or you bring them down. The frontier doesn&apos;t care which.&rdquo;
        </motion.blockquote>
      </div>
    </section>
  );
}
