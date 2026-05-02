# SFTH Build — Continuation Brief

You are resuming an in-progress landing page build. Read this entire file before doing anything.

## Skill being followed

`game-landing-builder` — full skill at:
`/Users/sabadanelia/Library/CloudStorage/GoogleDrive-steadcontact29@gmail.com/My Drive/Claude Brain/projects/Website_Building/game-dev-client-websites/SKILL.md`

Read it. The hard rules in there (no Lorem Ipsum, no placeholder copy, palette derived from game art not references, etc.) all apply.

## Project context

- **Game:** Shrouded Frontier (working name SFTH)
- **Genre:** 3rd-person sci-fi bounty hunter sandbox. Star Wars / Mass Effect / Fallout NV / Dishonored inspirations.
- **Client doc summary:** Bounty hunter loop, reputation system, factions, 4 worlds, 4 companions (player can have 1 at a time), full customization, Wraith / Orion Vale = one-armed protagonist with a personal vendetta. Open-ended missions, no instant fails. Pre-development pitch stage — no Steam page yet, no demo, no crowdfunding.
- **Reference site (energy bar only, do NOT clone):** https://terminalwargame.com — single-screen atmospheric splash, dark BG (`#080b0e`), olive accent (`#5a7a5e`), Bebas Neue + Barlow Condensed + Rajdhani + Barlow type stack, slow fog drift, grain, vignette, staggered fade-up entrances on `cubic-bezier(.22, 1, .36, 1)`.

## Locked decisions from Phase 2 (all 6 strategic questions)

1. **Spectrum:** Option B — atmospheric scroller (mood-led but informative). Not a pure splash, not a dense pitch site.
2. **Primary CTA:** Steam wishlist. (Note: Steam page may not exist yet — link should still funnel there once live.)
3. **Three pillars:**
   - **Hunt Your Way.** Stealth, guns blazing, capture, kill, walk past — every contract's a sandbox.
   - **Build a Reputation.** Every shot fired, every life spared, every faction sided with bends the frontier's read on you.
   - **A Frontier Shaped by You.** Four worlds. A corrupt noble House. Companions with their own moral lines. Wraith's vendetta running underneath it all.
4. **Hero asset:** Lead with key art (no gameplay footage). Key art is wide landscape, the SHROUDED FRONTIER logo is already baked into the bottom-right of the image.
5. **Character/companion showcase:** Skipped for now (Option C). No character art available. Will add later when Saba generates portraits via higgsfield/nano banana.
6. **Secondary CTAs:** Discord, YouTube, Instagram, TikTok.

## Approved Phase 3 build plan (4 sections)

**1. Hero** — Full-bleed key art as background (logo's already in lower-right; vignette + grain + slow fog drift). Tagline + Steam wishlist (filled) + Discord (outlined) CTAs anchored center-lower. SG Prod studio mark pinned top-left. Loader bar in amber pulled from the sunset.

**2. Three Pillars** — Three columns with custom line-art glyphs nodding to the logo's industrial-rivet feel. Heading + one-line descriptor per card (copy above).

**3. The World** — Atmospheric text-led section. Two short paragraphs establishing the setting (outer solar system, the shrouded frontier, the corrupt noble House) and teasing Wraith's personal story (tragedy, missing limb, the hunt that's really a vendetta). Metallic-plate horizontal divider + quote-style callout. No image required now — environmental art slots in here later.

**4. Closing CTA** — Full-width amber-glow section. "WISHLIST ON STEAM" as the only primary button. Below: Discord / YouTube / Instagram / TikTok with per-platform brand-color hover glows. Footer: copyright + "Developed by SG Prod."

**Strategically:** This site is a wishlist conversion gate dressed as a film poster. Hero sells mood, pillars sell mechanics, world section sells the reason to care, closing CTA collects.

## Visual identity (derived from key art)

Palette (warm-undertone, west-meets-space-opera):
- `--bg`: `#0e0a08` (warm near-black)
- `--bone`: `#ebe2d4` (warm off-white)
- `--dim`: `rgba(235, 226, 212, 0.55)`
- `--muted`: `rgba(235, 226, 212, 0.3)`
- `--amber`: `#d97a1f` (sunset accent — primary glow)
- `--rust`: `#8b2a1a` (deep blood/rust — pulls from the logo's red claw marks)
- `--ember`: `#f5b042` (lighter golden glow for hover states)

Type stack (already wired in `layout.tsx`):
- Display: Bebas Neue
- Condensed labels: Barlow Condensed
- Body: Barlow
- CTAs: Rajdhani (uppercase, 4-5px letter-spacing)

Easing: `cubic-bezier(.22, 1, .36, 1)` aliased as `--ease` and Tailwind `ease-out3`.

## Asset constraints (current state)

What we have:
- `public/assets/sfth-CONCEPT_01_Title.png` — wide landscape key art, logo baked in
- `public/assets/sfth-logo.jpg` — standalone logo, **JPG with black background** (not transparent — limits placement; ask Saba for transparent PNG later)

What we don't have yet (will be added later):
- Gameplay screenshots
- Environmental shots / world art
- Character / companion portraits
- Gameplay footage
- Transparent logo PNG
- SG Prod studio wordmark (placeholder text "SG PROD" is fine for now)

Hard rule: do NOT add sections that need missing assets. No placeholders, no Coming Soon. Architecture supports adding them later without rebuild.

## Tech stack

- Next.js 14 with App Router
- TypeScript, src/ directory
- Tailwind CSS (extended theme already in `tailwind.config.ts`)
- Framer Motion (installed)
- Static export: `output: 'export'`, `images: { unoptimized: true }` (already set in `next.config.mjs`)

## Where the build is right now (Phase 4 in progress)

✅ Phase 4a — Local dev folder set up (`~/dev/SFTH/`), assets copied, `sync.sh` script created
✅ Phase 4b PARTIAL — Next.js scaffold done, Framer Motion installed, `next.config.mjs` configured for static export, `tailwind.config.ts` extended with palette + fonts + ease, `layout.tsx` rewritten with Google Fonts (Bebas/Barlow Condensed/Barlow/Rajdhani) and metadata

❌ Still needs:
- `globals.css` — needs CSS variables for the palette, base styles, fog-drift + grain + fade-up keyframes, vignette, scrollbar treatment, prefers-reduced-motion respect
- `src/app/page.tsx` — needs to be replaced with the four-section build (currently still create-next-app default content)
- Components: probably split into `components/Hero.tsx`, `components/Pillars.tsx`, `components/World.tsx`, `components/ClosingCTA.tsx` for clarity
- Custom SVG glyphs for the three pillars (line-art, industrial-rivet feel)
- Run `npm run dev`, verify on localhost:3000

## Drive sync setup

- Working folder: `~/dev/SFTH/` (npm runs here)
- Drive folder (archival): `/Users/sabadanelia/Library/CloudStorage/GoogleDrive-steadcontact29@gmail.com/My Drive/Claude Brain/projects/Website_Building/game-dev-client-websites/SFTH/`
- After meaningful changes: `cd ~/dev/SFTH && ./sync.sh` (rsyncs source to Drive, excludes node_modules + .next + out)

## How to resume

```
cd ~/dev/SFTH
claude
```

Then prompt: *"Read CONTINUE.md and pick up the build. Start with globals.css, then page.tsx and the four section components. When done, run npm run dev and confirm localhost is up."*

## Voice rules (Saba's preferences)

- Direct, no preamble. Skip "Great question" / "I'd be happy to help."
- Definitive language. "Here's what we do." Not "Maybe we should."
- Short paragraphs. No restating.
- One question at a time if you have to ask. Most decisions are already made above — proceed without asking unless you genuinely don't have an answer.
- All copy must be in his voice (load `G:\My Drive\Claude Brain\memory\saba_system_prompt.md` if writing copy).
