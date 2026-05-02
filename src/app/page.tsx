import Hero from "@/components/Hero";
import Pillars from "@/components/Pillars";
import World from "@/components/World";
import ClosingCTA from "@/components/ClosingCTA";

export default function Home() {
  return (
    <main className="relative">
      <div className="grain" aria-hidden="true" />
      <div className="vignette" aria-hidden="true" />

      <Hero />
      <Pillars />
      <World />
      <ClosingCTA />
    </main>
  );
}
