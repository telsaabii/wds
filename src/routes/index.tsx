import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site/SiteLayout";
import { Reveal } from "@/components/site/Reveal";
import { images, WHATSAPP_URL } from "@/lib/site";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Wafica Design | Wedding Planning & Event Design in Lebanon" },
      {
        name: "description",
        content:
          "Wafica Design creates thoughtfully planned weddings and elegant celebrations across Lebanon, from concept to final detail.",
      },
      { property: "og:title", content: "Wafica Design | Wedding Planning & Event Design in Lebanon" },
      {
        property: "og:description",
        content:
          "Wafica Design creates thoughtfully planned weddings and elegant celebrations across Lebanon, from concept to final detail.",
      },
      { property: "og:type", content: "website" },
      { property: "og:image", content: images.hero },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Wafica Design | Wedding Planning & Event Design in Lebanon" },
      {
        name: "twitter:description",
        content:
          "Thoughtfully planned weddings and elegant celebrations across Lebanon, from concept to final detail.",
      },
      { name: "twitter:image", content: images.hero },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: Home,
});

const featured = [
  { img: images.work2, type: "Wedding", venue: "Sursock Palace, Beirut" },
  { img: images.work3, type: "Engagement", venue: "Private Garden, Faqra" },
  { img: images.work7, type: "Reception", venue: "Phoenicia, Beirut" },
  { img: images.work1, type: "Tablescape", venue: "Hilton, Sin El Fil" },
  { img: images.work4, type: "Celebration", venue: "Beirut Souks" },
];

const testimonials = [
  {
    quote:
      "Wafica understood our vision before we could finish a sentence. Every corner of the night felt like it belonged only to us.",
    name: "Rana & Karim",
    detail: "Wedding, Beirut",
  },
  {
    quote:
      "From the first sketch to the last candle, every detail was effortless. Our guests still talk about that evening.",
    name: "Maya & Elie",
    detail: "Engagement, Faqra",
  },
  {
    quote:
      "She turned a simple idea into something we never imagined possible. Pure magic, handled with such calm.",
    name: "Nour & Tarek",
    detail: "Reception, Phoenicia",
  },
  {
    quote:
      "An empty hall became a world of its own. Wafica builds from scratch, and you feel the obsession in every flower.",
    name: "Lara & Ziad",
    detail: "Wedding, Sursock Palace",
  },
  {
    quote:
      "Calm, precise and endlessly creative. The day unfolded exactly as we dreamed, without a single worry on our part.",
    name: "Yara & Fadi",
    detail: "Celebration, Beirut",
  },
  {
    quote:
      "Every guest asked who designed it. The room felt like a fairytale we got to live inside for one perfect night.",
    name: "Joelle & Marc",
    detail: "Reception, Hilton",
  },
];



const services = [
  { n: "01", name: "Full Wedding Design", desc: "Concept to last candle, built around you." },
  { n: "02", name: "Engagements & Proposals", desc: "Intimate moments, staged to perfection." },
  { n: "03", name: "Floral & Stage Installations", desc: "Kosha, arches and statement florals." },
  { n: "04", name: "Private Celebrations", desc: "Showers, birthdays and milestones." },
];

const instaImgs = [
  images.work1,
  images.work5,
  images.work6,
  images.work4,
  images.work3,
  images.work2,
];

function Home() {
  return (
    <SiteLayout heroDark>
      {/* Hero */}
      <section className="relative flex h-screen min-h-[640px] items-end overflow-hidden">
        <video
          className="hero-img-anim absolute inset-0 h-full w-full object-cover"
          autoPlay
          muted
          loop
          playsInline
          poster={images.hero}
          aria-label="Cinematic montage of a luxury wedding reception designed by Wafica Design"
        >
          <source src={images.heroVideo} type="video/mp4" />
        </video>
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to top, rgba(42,32,24,0.78) 0%, rgba(42,32,24,0.32) 38%, rgba(42,32,24,0.08) 65%, rgba(42,32,24,0.18) 100%)",
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to right, rgba(42,32,24,0.5) 0%, rgba(42,32,24,0.15) 45%, rgba(42,32,24,0) 70%)",
          }}
        />
        <div className="relative z-10 w-full px-6 pb-24 md:px-16 md:pb-28">
          <h1
            className="hero-rise max-w-3xl font-display text-[clamp(44px,6.4vw,86px)] font-medium leading-[0.98] tracking-[-1px] text-ivory"
            style={{ animationDelay: "420ms", textShadow: "0 2px 24px rgba(42,32,24,0.4)" }}
          >
            <span className="block">We design the day</span>
            <span className="block">you'll <em className="italic text-gold-glow">never forget.</em></span>
          </h1>
          <p
            className="hero-rise mt-8 max-w-lg text-[17px] leading-relaxed text-ivory/85"
            style={{ animationDelay: "640ms", textShadow: "0 1px 10px rgba(42,32,24,0.5)" }}
          >
            Every detail crafted from scratch for weddings and celebrations across Lebanon.
          </p>
          <div className="hero-rise mt-11 flex flex-wrap gap-4" style={{ animationDelay: "860ms" }}>
            <Link
              to="/portfolio"
              className="group inline-flex h-[56px] items-center justify-center bg-gold px-11 text-[12px] uppercase tracking-[3px] text-ivory shadow-[0_10px_30px_-12px_rgba(42,32,24,0.6)] transition-all duration-300 hover:bg-gold-deep hover:shadow-[0_16px_38px_-12px_rgba(42,32,24,0.7)]"
              style={{ borderRadius: "1px" }}
            >
              View Our Work
            </Link>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-[56px] items-center justify-center border border-ivory/70 bg-ivory/5 px-11 text-[12px] uppercase tracking-[3px] text-ivory backdrop-blur-sm transition-all duration-300 hover:border-ivory hover:bg-ivory/15"
              style={{ borderRadius: "1px" }}
            >
              WhatsApp Us
            </a>
          </div>
        </div>
        <div
          className="hero-rise absolute bottom-8 right-6 z-10 hidden items-center gap-3 md:right-16 md:flex"
          style={{ animationDelay: "1100ms" }}
        >
          <span className="text-[10px] uppercase tracking-[3px] text-ivory/60">Scroll</span>
          <span className="h-10 w-px bg-ivory/40" />
        </div>
      </section>

      {/* Intro strip */}
      <section className="bg-ivory py-24 md:py-36">
        <div className="lux-container grid grid-cols-1 gap-8 md:grid-cols-12">
          <Reveal className="md:col-span-4">
            <p className="eyebrow">The Studio</p>
          </Reveal>
          <Reveal className="md:col-span-8" delay={100}>
            <p className="font-display text-[clamp(22px,2.4vw,28px)] leading-[1.5] text-espresso">
              Since 2013, Wafica Ramadan and her team have designed over a thousand weddings and
              celebrations across Lebanon, each one built from scratch, never from a formula.
            </p>
            <Link to="/about" className="lux-link mt-9 inline-block">
              About the studio →
            </Link>
          </Reveal>
        </div>
      </section>

      {/* Featured work — immersive horizontal scroll */}
      <section className="overflow-hidden border-y border-line bg-ivory py-24 md:py-36">
        <div className="lux-container mb-14 flex flex-wrap items-end justify-between gap-6">
          <Reveal>
            <p className="eyebrow">Selected Work</p>
            <h2 className="mt-5 font-display text-[clamp(30px,3.5vw,44px)] leading-[1.15]">
              Recent celebrations
            </h2>
          </Reveal>
          <Reveal delay={100}>
            <Link to="/portfolio" className="lux-link">
              Full portfolio →
            </Link>
          </Reveal>
        </div>

        <div
          className="hide-scrollbar flex snap-x snap-mandatory gap-6 overflow-x-auto px-6 pb-6 md:gap-10 md:px-16"
          style={{ scrollPaddingLeft: "1.5rem" }}
        >
          {featured.map((f, i) => (
            <article
              key={f.venue}
              className="group relative w-[78vw] shrink-0 snap-start sm:w-[58vw] md:w-[38vw] lg:w-[30vw]"
            >
              <div className="img-frame aspect-[4/5] w-full overflow-hidden">
                <img
                  src={f.img}
                  alt={`${f.type} designed by Wafica Design at ${f.venue}`}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-[1.06]"
                />
              </div>
              <div className="mt-5 flex items-baseline justify-between gap-4">
                <h3 className="font-display text-[22px] italic leading-tight text-espresso">
                  {f.type}
                </h3>
                <span className="font-display text-sm text-gold/70">
                  0{i + 1}
                </span>
              </div>
              <p className="mt-1.5 text-[11px] uppercase tracking-[3px] text-taupe">
                {f.venue}
              </p>
            </article>
          ))}
          <div className="hidden shrink-0 md:block md:w-6" aria-hidden />
        </div>

        <div className="lux-container mt-6">
          <p className="text-[11px] uppercase tracking-[3px] text-taupe/70">
            Scroll to explore →
          </p>
        </div>
      </section>


      {/* Services teaser — numbered list (light) */}
      <section className="border-y border-line bg-ivory py-24 md:py-36">
        <div className="lux-container">
          <Reveal className="mb-16">
            <p className="eyebrow">What We Do</p>
            <h2 className="mt-5 font-display text-[clamp(30px,3.5vw,44px)] leading-[1.15] text-espresso">
              A studio for the whole celebration
            </h2>
          </Reveal>

          <div className="border-t border-line">
            {services.map((s) => (
              <Reveal key={s.n}>
                <div className="group flex items-center gap-6 border-b border-line py-8 transition-all duration-300 md:gap-12">
                  <span className="font-sans text-3xl font-light tabular-nums text-gold transition-all duration-300 group-hover:text-gold-deep">
                    {s.n}
                  </span>
                  <div className="flex-1 transition-transform duration-300 group-hover:translate-x-2">
                    <h3 className="font-display text-2xl text-espresso md:text-[28px]">{s.name}</h3>
                    <p className="mt-1 text-[15px] text-taupe">{s.desc}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal>
            <Link to="/services" className="mt-12 inline-block text-[13px] uppercase tracking-[2px] text-gold transition-colors hover:text-gold-deep">
              All services →
            </Link>
          </Reveal>
        </div>
      </section>

      {/* Testimonials — auto-scrolling marquee (light) */}
      <section className="overflow-hidden border-y border-line bg-ivory py-24 md:py-32">
        <div className="lux-container">
          <Reveal className="mb-14 max-w-xl">
            <p className="eyebrow">In Their Words</p>
            <h2 className="mt-5 font-display text-[clamp(28px,3.2vw,42px)] leading-[1.15] text-espresso">
              The stories behind the celebrations
            </h2>
          </Reveal>
        </div>

        <div
          className="marquee-mask group relative flex overflow-hidden"
          aria-label="Client testimonials"
        >
          <div className="marquee-track flex shrink-0 gap-6 pr-6 md:gap-8 md:pr-8">
            {[...testimonials, ...testimonials].map((t, i) => (
              <figure
                key={i}
                className="flex w-[80vw] shrink-0 flex-col justify-between rounded-[2px] border border-line bg-ivory p-8 shadow-[0_18px_50px_-30px_rgba(152,116,63,0.4)] sm:w-[58vw] md:w-[400px] md:p-10"
              >
                <blockquote className="font-display text-[clamp(19px,1.5vw,23px)] italic leading-[1.5] text-espresso/90">
                  {t.quote}
                </blockquote>
                <figcaption className="mt-9">
                  <span className="block h-px w-10 bg-gold" />
                  <p className="mt-5 font-display text-lg text-espresso">{t.name}</p>
                  <p className="mt-1 text-[11px] uppercase tracking-[3px] text-taupe">
                    {t.detail}
                  </p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>


      {/* Instagram strip */}
      <section className="bg-ivory">
        <Reveal className="lux-container py-16 text-center">
          <p className="eyebrow">Follow Along</p>
          <h2 className="mt-4 font-display text-[clamp(26px,3vw,38px)]">@waficadesign</h2>
        </Reveal>
        <div className="grid grid-cols-3 md:grid-cols-6">
          {instaImgs.map((src, i) => (
            <a
              key={i}
              href="https://www.instagram.com/waficadesign/"
              target="_blank"
              rel="noopener noreferrer"
              className="group relative aspect-square overflow-hidden"
            >
              <img
                src={src}
                alt="Wafica Design event detail on Instagram"
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
              />
              <span className="absolute inset-0 flex items-center justify-center bg-gold/0 text-center text-[11px] uppercase tracking-[2px] text-ivory opacity-0 transition-all duration-300 group-hover:bg-gold/70 group-hover:opacity-100">
                @waficadesign
                <br />Follow
              </span>
            </a>
          ))}
        </div>
      </section>
    </SiteLayout>
  );
}
