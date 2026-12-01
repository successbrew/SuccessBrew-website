"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, MotionConfig } from "framer-motion";
import { MOTION_CONFIG_REDUCED } from "@/lib/motion-policy";
import NavBar from "@/components/NavBar";
import type { SiteSettings } from "@/components/SocialLinks";
import { Footer } from "@/components/Footer";
import { Arrow, Glow, GradientBorder, GradientText, Mark, Reveal, SectionLabel, fadeUp, stagger } from "@/components/LandingPrimitives";
import { BOOKING_URL, ECOSYSTEMS, FOUNDER_STATS } from "@/lib/content/founder-branding";
import { ECOSYSTEM, FOUNDER, FOUNDER_GALLERY, LETTER, ORIGIN_STORY } from "@/lib/content/about";

/** One photo per ECOSYSTEM row, in the same order (community, studio, podcast, events). */
const VENTURE_IMAGES = [
  "/founder-branding/community-meetup.jpg",
  "/grid-images/service-page.jpg",
  "/grid-images/Sourabh-sir.jpg",
  "/grid-images/TEdx 1.jpeg",
];

/* ──────────────────────────────────────────────────────────────────────────
 * /about/sourabh-goyal — the founder's profile.
 * Pattern (personal-site style): full-bleed motto hero → "spoken at" strip →
 * story → socials + reach → ventures (alternating rows) → philosophy →
 * moments → letter → contact.
 * ────────────────────────────────────────────────────────────────────────── */

const btn =
  "group inline-flex h-12 items-center justify-center gap-2 rounded-[6px] px-6 text-[15px] font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-ink";
const btnBlue = `${btn} bg-gradient-to-r from-primary to-[#1F55E8] text-white shadow-[0_10px_30px_-10px_rgba(0,60,209,0.8)] hover:from-white hover:to-white hover:text-ink`;
const btnLime = `${btn} bg-accent text-ink shadow-[0_10px_30px_-10px_rgba(198,255,58,0.55)] hover:bg-white`;
const btnGhost = `${btn} border border-white/15 text-white hover:border-white/40 hover:bg-white/5`;

export function FounderProfilePageClient({ siteSettings }: { siteSettings: SiteSettings }) {
  const SOCIALS = [
    { label: "LinkedIn", href: siteSettings.linkedinUrl },
    { label: "Instagram", href: siteSettings.instagramUrl },
    { label: "YouTube", href: siteSettings.youtubeUrl },
  ];

  return (
    <MotionConfig reducedMotion={MOTION_CONFIG_REDUCED}>
      <NavBar variant="dark" activePage="About" ctaText="Work with Sourabh" ctaHref="/personal-branding" />
      <main className="overflow-x-hidden bg-ink font-sans text-white">

        {/* ══ HERO — full-bleed photo, motto set into the empty side ═══════ */}
        <section className="relative flex min-h-[88svh] items-end overflow-hidden bg-[#E9E9E7] pt-28 text-ink lg:items-center">
          <Image src="/grid-images/our-why-founder.jpg" alt={`${FOUNDER.name}, ${FOUNDER.role}`} fill loading="eager" fetchPriority="high"
            sizes="100vw" className="object-cover object-[72%_12%]" />
          {/* Fades the photo out under the copy (bottom on phones, left on desktop). */}
          <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-[#E9E9E7] via-[#E9E9E7]/70 to-transparent lg:bg-gradient-to-r lg:from-[#E9E9E7] lg:via-[#E9E9E7]/50 lg:to-transparent" />
          <motion.div initial="hidden" animate="visible" variants={stagger(0.1)}
            className="relative mx-auto w-full max-w-7xl px-6 pb-16 lg:px-10 lg:pb-0">
            <motion.p variants={fadeUp} className="text-sm font-semibold uppercase tracking-[0.14em] text-ink/55">{FOUNDER.name} · {FOUNDER.role}</motion.p>
            <motion.h1 variants={fadeUp} className="mt-5 max-w-[11ch] text-[clamp(3rem,7.5vw,6.5rem)] font-black leading-[0.92] tracking-tight">
              teach what you <span className="text-primary">do.</span>
            </motion.h1>
            <motion.p variants={fadeUp} className="mt-6 max-w-md text-lg text-ink/70">
              Not just what you know. That&rsquo;s what people trust.
            </motion.p>
            <motion.div variants={fadeUp} className="mt-9 flex flex-wrap items-center gap-3">
              <Link href="/personal-branding" className={btnBlue}>
                Work with Sourabh <Arrow className="transition-transform group-hover:translate-x-0.5" />
              </Link>
              <a href="#story" className={`${btn} border border-ink/15 text-ink hover:bg-ink/5`}>His story <span aria-hidden="true">↓</span></a>
            </motion.div>
          </motion.div>
        </section>

        {/* ══ SPOKEN AT — the "as featured on" strip ════════════════════════ */}
        <section className="border-b border-ink/5 bg-[#F4F4F2] py-10 text-ink">
          <div className="mx-auto max-w-7xl px-6 lg:px-10">
            <p className="text-center text-[11px] font-semibold uppercase tracking-[0.18em] text-ink/45">Spoken at &amp; worked with</p>
            <ul className="mt-6 flex flex-wrap items-center justify-center gap-x-10 gap-y-4">
              {ECOSYSTEMS.map((e) => (
                <li key={e} className="text-base font-semibold tracking-tight text-ink/45 transition-colors hover:text-ink md:text-lg">{e}</li>
              ))}
            </ul>
          </div>
        </section>

        {/* ══ 01 STORY ═══════════════════════════════════════════════════ */}
        <section id="story" className="scroll-mt-20 py-24 lg:py-32">
          <div className="mx-auto grid max-w-7xl gap-14 px-6 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:gap-20 lg:px-10">
            <Reveal>
              <SectionLabel n="01" text="His story" tone="dark" />
              <h2 className="mt-5 text-balance text-[clamp(2.25rem,4.6vw,4rem)] font-black leading-[1.02] tracking-tight">
                Why do talented people stay <Mark>invisible?</Mark>
              </h2>
              <div className="mt-8 space-y-5 text-[17px] text-white/55">
                {ORIGIN_STORY.map((p) => <p key={p}>{p}</p>)}
              </div>
              <p className="mt-6 text-2xl font-black leading-snug tracking-tight">
                He built it himself. That room became <GradientText>Successbrew.</GradientText>
              </p>
              <Link href="/about" className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-white underline-offset-4 hover:underline">
                The Successbrew story <Arrow />
              </Link>
            </Reveal>
            <Reveal delay={0.1} className="relative">
              <div className="relative aspect-[4/5] overflow-hidden rounded-xl border border-white/10 sm:aspect-[5/4] lg:aspect-[4/5]">
                <Image src="/founder-branding/sourabh-stool.jpg" alt="Sourabh Goyal" fill sizes="(max-width:1024px) 100vw, 40vw"
                  className="object-cover object-top" />
              </div>
            </Reveal>
          </div>
        </section>

        {/* ══ FIND SOURABH ON — reach + socials ═══════════════════════════ */}
        <section className="border-y border-white/[0.06] bg-[#0B0B0B]">
          <div className="mx-auto grid max-w-7xl gap-10 px-6 py-14 lg:grid-cols-[0.8fr_1.2fr] lg:items-center lg:px-10">
            <Reveal>
              <h2 className="text-[clamp(1.75rem,3vw,2.5rem)] font-black leading-[1.05] tracking-tight">Find Sourabh on</h2>
              <ul className="mt-6 flex flex-wrap gap-2">
                {SOCIALS.filter((x) => x.href).map((x) => (
                  <li key={x.label}>
                    <a href={x.href!} target="_blank" rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-4 py-2 text-sm font-semibold text-white/80 transition-colors hover:border-accent hover:text-white">
                      {x.label} <Arrow className="h-3.5 w-3.5" />
                    </a>
                  </li>
                ))}
              </ul>
            </Reveal>
            <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-xl bg-white/10 lg:grid-cols-4">
              {FOUNDER_STATS.map((s) => (
                <div key={s.label} className="flex flex-col-reverse bg-[#0B0B0B] px-5 py-6">
                  <dt className="mt-1 text-sm text-white/50">{s.label}</dt>
                  <dd className="text-3xl font-black tracking-tight md:text-4xl"><GradientText>{s.value}</GradientText></dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* ══ 02 WHAT HE'S BUILDING — alternating venture rows ════════════ */}
        <section className="py-24 lg:py-32">
          <div className="mx-auto max-w-7xl px-6 lg:px-10">
            <Reveal>
              <SectionLabel n="02" text="What he's building" tone="dark" />
              <h2 className="mt-5 max-w-3xl text-balance text-[clamp(2.25rem,4.4vw,3.75rem)] font-black leading-[1.03] tracking-tight">
                Where content, community and entrepreneurship <GradientText>meet.</GradientText>
              </h2>
            </Reveal>
            <div className="mt-16 space-y-20 lg:space-y-28">
              {ECOSYSTEM.map((v, i) => (
                <div key={v.title} className="grid gap-8 lg:grid-cols-2 lg:items-center lg:gap-16">
                  <Reveal className={i % 2 ? "lg:order-2" : ""}>
                    <div className="relative aspect-[4/3] overflow-hidden rounded-xl border border-white/10">
                      <Image src={VENTURE_IMAGES[i % VENTURE_IMAGES.length]} alt={v.title} fill sizes="(max-width:1024px) 100vw, 50vw" className="object-cover" />
                    </div>
                  </Reveal>
                  <Reveal delay={0.1}>
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent">0{i + 1}</p>
                    <h3 className="mt-3 text-[clamp(2rem,4vw,3.25rem)] font-black leading-[1] tracking-tight">{v.title}</h3>
                    <p className="mt-5 max-w-md text-[17px] text-white/60">{v.desc}</p>
                    <Link href={v.href} className={`${btnLime} mt-8`}>
                      {v.cta} <Arrow className="transition-transform group-hover:translate-x-0.5" />
                    </Link>
                  </Reveal>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ══ PHILOSOPHY ═════════════════════════════════════════════════ */}
        <section className="relative overflow-hidden bg-[linear-gradient(135deg,#003CD1_0%,#002A93_55%,#0B1640_100%)] py-28 lg:py-36">
          <div aria-hidden="true" className="pointer-events-none absolute -left-24 -bottom-32 h-[420px] w-[420px] rounded-full bg-accent/20 blur-[130px]" />
          <Reveal className="relative mx-auto max-w-5xl px-6 text-center lg:px-10">
            <svg className="mx-auto h-10 w-10 text-accent" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M9.5 6C6.5 7.2 4.5 9.8 4.5 13v5h6v-6H7.6c.2-2 1.4-3.5 3.3-4.3L9.5 6zm9 0c-3 1.2-5 3.8-5 7v5h6v-6h-2.9c.2-2 1.4-3.5 3.3-4.3L18.5 6z" />
            </svg>
            <blockquote className="mt-8 text-balance text-[clamp(2.25rem,5.5vw,4.75rem)] font-black leading-[1.02] tracking-tight">
              Teach what you do, not just what you know. <GradientText>That&rsquo;s what people trust.</GradientText>
            </blockquote>
            <p className="mt-8 text-sm font-semibold uppercase tracking-[0.1em] text-white/60">— {FOUNDER.name}</p>
          </Reveal>
        </section>

        {/* ══ 04 MOMENTS ═════════════════════════════════════════════════ */}
        <section className="border-t border-white/[0.06] py-24 lg:py-32">
          <div className="mx-auto max-w-7xl px-6 lg:px-10">
            <Reveal>
              <SectionLabel n="03" text="Moments" tone="dark" />
              <h2 className="mt-5 text-balance text-[clamp(2.25rem,4.4vw,3.75rem)] font-black leading-[1.03] tracking-tight">
                In the room with founders.
              </h2>
            </Reveal>
            <div className="mt-14 grid auto-rows-[240px] gap-3 sm:grid-cols-2 md:auto-rows-[280px] lg:grid-cols-3">
              {FOUNDER_GALLERY.map((g, i) => (
                <Reveal key={g.src} delay={i * 0.05}
                  className={`group relative overflow-hidden rounded-xl border border-white/10 ${i === 0 ? "sm:col-span-2 sm:row-span-2" : i === FOUNDER_GALLERY.length - 1 ? "sm:col-span-2 lg:col-span-3" : ""}`}>
                  <Image src={g.src} alt={g.alt} fill sizes="(max-width:640px) 100vw, (max-width:1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-[1.03]" />
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ══ 05 LETTER ══════════════════════════════════════════════════ */}
        <section className="relative overflow-hidden border-t border-white/[0.06] bg-[#0B0B0B] py-24 lg:py-32">
          <Glow variant="corner" />
          <div className="relative mx-auto max-w-3xl px-6 lg:px-10">
            <Reveal>
              <SectionLabel n="04" text="A personal note" tone="dark" />
              <h2 className="mt-5 text-[clamp(2rem,4vw,3rem)] font-black tracking-tight">A letter from Sourabh</h2>
            </Reveal>
            <Reveal delay={0.1} className="mt-10">
              <GradientBorder innerClassName="bg-[#111111] p-8 md:p-12">
                <p className="text-2xl font-black leading-snug tracking-tight">
                  &ldquo;If one person receives an opportunity because of this community, <GradientText>the mission is worth it.</GradientText>&rdquo;
                </p>
                <div className="mt-8 space-y-5 text-[17px] leading-relaxed text-white/65">
                  {LETTER.map((p) => <p key={p}>{p}</p>)}
                </div>
                <div className="mt-10 flex items-center gap-4 border-t border-white/10 pt-8">
                  <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-full ring-2 ring-accent/60">
                    <Image src="/founder-branding/sourabh-portrait.jpg" alt="" fill sizes="48px" loading="eager" className="object-cover object-top" />
                  </div>
                  <div>
                    <p className="font-semibold">{FOUNDER.name}</p>
                    <p className="text-sm text-white/50">{FOUNDER.role}</p>
                  </div>
                </div>
              </GradientBorder>
            </Reveal>
          </div>
        </section>

        {/* ══ CONTACT ════════════════════════════════════════════════════ */}
        <section className="relative overflow-hidden border-t border-white/[0.06] bg-[#0B0B0B]">
          <Glow variant="center" grid />
          <div className="relative mx-auto max-w-4xl px-6 py-28 text-center lg:px-10 lg:py-36">
            <Reveal>
              <p className="text-xs font-semibold uppercase tracking-[0.1em] text-white/50">Work with Sourabh&rsquo;s team</p>
              <h2 className="mt-5 text-balance text-[clamp(2.5rem,6vw,5rem)] font-black leading-[0.98] tracking-tight">
                Build a brand people <GradientText>trust.</GradientText>
              </h2>
              <p className="mx-auto mt-6 max-w-xl text-lg text-white/60">
                The same playbook that built Successbrew — positioning, content and community — for founders and leaders.
              </p>
              <div className="mt-12 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <Link href="/personal-branding" className={`${btnLime} h-14 px-8 text-base`}>
                  Explore Founder Led Growth <Arrow className="transition-transform group-hover:translate-x-0.5" />
                </Link>
                <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" className={`${btnGhost} h-14 px-8 text-base`}>
                  Book a discovery call
                </a>
              </div>
            </Reveal>
          </div>
        </section>
      </main>
      <Footer siteSettings={siteSettings} />
    </MotionConfig>
  );
}
