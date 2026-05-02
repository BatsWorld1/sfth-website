"use client";

import { motion } from "framer-motion";

const ease = [0.22, 1, 0.36, 1] as const;

type PillarProps = {
  title: string;
  body: string;
  icon: React.ReactNode;
  delay: number;
};

function CrosshairIcon() {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-12 h-12"
    >
      <circle cx="32" cy="32" r="22" stroke="currentColor" strokeWidth="1.2" />
      <circle cx="32" cy="32" r="11" stroke="currentColor" strokeWidth="1.2" />
      <circle cx="32" cy="32" r="2" fill="currentColor" />
      <line x1="32" y1="2" x2="32" y2="14" stroke="currentColor" strokeWidth="1.2" />
      <line x1="32" y1="50" x2="32" y2="62" stroke="currentColor" strokeWidth="1.2" />
      <line x1="2" y1="32" x2="14" y2="32" stroke="currentColor" strokeWidth="1.2" />
      <line x1="50" y1="32" x2="62" y2="32" stroke="currentColor" strokeWidth="1.2" />
    </svg>
  );
}

function ChevronStackIcon() {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-12 h-12"
    >
      <path d="M10 22L32 8L54 22" stroke="currentColor" strokeWidth="1.2" />
      <path d="M10 36L32 22L54 36" stroke="currentColor" strokeWidth="1.2" />
      <path d="M10 50L32 36L54 50" stroke="currentColor" strokeWidth="1.2" />
      <circle cx="32" cy="58" r="1.6" fill="currentColor" />
    </svg>
  );
}

function FrontierIcon() {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-12 h-12"
    >
      <circle cx="32" cy="32" r="24" stroke="currentColor" strokeWidth="1.2" />
      <ellipse cx="32" cy="32" rx="24" ry="9" stroke="currentColor" strokeWidth="1.2" />
      <line x1="8" y1="32" x2="56" y2="32" stroke="currentColor" strokeWidth="1.2" />
      <circle cx="14" cy="22" r="2.2" fill="currentColor" />
      <circle cx="48" cy="22" r="2.2" fill="currentColor" />
      <circle cx="20" cy="48" r="2.2" fill="currentColor" />
      <circle cx="46" cy="46" r="2.2" fill="currentColor" />
    </svg>
  );
}

function Pillar({ title, body, icon, delay }: PillarProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8, delay, ease }}
      className="group relative flex flex-col items-center text-center"
    >
      <div className="mb-8 text-amber">{icon}</div>
      <h3 className="font-display text-[clamp(1.7rem,2.5vw,2.4rem)] tracking-[0.03em] text-bone mb-5 leading-tight">
        {title}
      </h3>
      <p className="font-body text-[15px] leading-[1.7] text-dim max-w-[36ch]">
        {body}
      </p>
    </motion.div>
  );
}

export default function Pillars() {
  return (
    <section className="relative z-10 py-32 md:py-40 px-6">
      <div className="mx-auto max-w-6xl">
        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease }}
          className="mb-20 md:mb-28 mx-auto font-display text-[clamp(2rem,4vw,3.5rem)] tracking-[0.03em] leading-[1.1] text-bone max-w-2xl text-center"
        >
          A sandbox built on freedom of approach, player expression, and real consequence.
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-14 md:gap-10">
          <Pillar
            title="A frontier shaped by you."
            body="A world crafted with multiple factions to choose what kind of hunter you want to be and who you want to align with. Wraith carries his own vendetta underneath every contract."
            icon={<FrontierIcon />}
            delay={0}
          />
          <Pillar
            title="Reputation is everything."
            body="Every shot, every life taken or spared, the world reacts and responds to you. Companions will stay or leave depending on who you become. Go too far and risk becoming the hunted by groups you've crossed."
            icon={<ChevronStackIcon />}
            delay={0.12}
          />
          <Pillar
            title="Hunt your way."
            body="Pick your weapons, strategize your load-out. Go in stealthy with your parkour skills, use your gadgets to utilize the environment, or go guns blazing so they never forget who you are. Stealthy, open combat, or anything in between for your play style."
            icon={<CrosshairIcon />}
            delay={0.24}
          />
        </div>
      </div>
    </section>
  );
}
