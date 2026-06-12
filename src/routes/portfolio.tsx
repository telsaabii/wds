import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { SiteLayout } from "@/components/site/SiteLayout";
import { Reveal } from "@/components/site/Reveal";
import { images, INSTAGRAM_URL } from "@/lib/site";

export const Route = createFileRoute("/portfolio")({
  head: () => ({
    meta: [
      { title: "Portfolio | Wafica Design | Weddings & Events in Beirut" },
      {
        name: "description",
        content:
          "A selection of weddings, engagements and celebrations designed and produced by Wafica Design across Lebanon.",
      },
      { property: "og:title", content: "Portfolio | Wafica Design" },
      { property: "og:description", content: "Celebrations we've built across Lebanon." },
      { property: "og:image", content: images.work2 },
    ],
    links: [{ rel: "canonical", href: "/portfolio" }],
  }),
  component: Portfolio,
});

type Cat = "Weddings" | "Engagements" | "Celebrations";

const items: { img: string; cat: Cat; type: string; venue: string }[] = [
  { img: images.work2, cat: "Weddings", type: "Wedding", venue: "Sursock Palace, Beirut" },
  { img: images.work3, cat: "Engagements", type: "Engagement", venue: "Private Garden, Faqra" },
  { img: images.work4, cat: "Celebrations", type: "Baby Shower", venue: "Private Residence" },
  { img: images.work5, cat: "Weddings", type: "Garden Wedding", venue: "Beit Misk" },
  { img: images.work1, cat: "Weddings", type: "Reception", venue: "Hilton, Sin El Fil" },
  { img: images.work7, cat: "Weddings", type: "Ballroom", venue: "Phoenicia, Beirut" },
  { img: images.work6, cat: "Weddings", type: "Tablescape", venue: "Le Maillon, Beirut" },
  { img: images.hero, cat: "Weddings", type: "Ceremony", venue: "Faqra Hills" },
  { img: images.work3, cat: "Engagements", type: "Proposal", venue: "Rooftop, Beirut" },
  { img: images.work4, cat: "Celebrations", type: "Birthday", venue: "Private Villa" },
  { img: images.work5, cat: "Engagements", type: "Engagement", venue: "Coastal Estate" },
  { img: images.work2, cat: "Weddings", type: "Kosha", venue: "Grand Hills, Broumana" },
];

const filters = ["All", "Weddings", "Engagements", "Celebrations"] as const;

function Portfolio() {
  const [filter, setFilter] = useState<(typeof filters)[number]>("All");
  const [light, setLight] = useState<number | null>(null);

  const visible = items.filter((it) => filter === "All" || it.cat === filter);

  useEffect(() => {
    if (light === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLight(null);
      if (e.key === "ArrowRight") setLight((p) => (p === null ? p : (p + 1) % visible.length));
      if (e.key === "ArrowLeft")
        setLight((p) => (p === null ? p : (p - 1 + visible.length) % visible.length));
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [light, visible.length]);

  return (
    <SiteLayout>
      {/* Hero */}
      <section className="flex min-h-[40vh] items-center bg-ivory pt-20">
        <div className="lux-container py-20">
          <Reveal>
            <p className="eyebrow">Our Work</p>
            <h1 className="mt-5 max-w-3xl font-display text-[clamp(36px,5vw,60px)] leading-[1.1]">
              Celebrations we've <em className="italic text-gold">built.</em>
            </h1>
          </Reveal>
        </div>
      </section>

      {/* Filters */}
      <section className="bg-ivory">
        <div className="lux-container flex flex-wrap gap-8 border-y border-line py-6">
          {filters.map((f) => {
            const active = filter === f;
            return (
              <button
                key={f}
                type="button"
                onClick={() => setFilter(f)}
                className={`relative pb-1 text-[13px] uppercase tracking-[2px] transition-colors ${
                  active ? "text-gold" : "text-taupe hover:text-espresso"
                }`}
              >
                {f}
                <span
                  className={`absolute -bottom-0.5 left-0 h-px w-full bg-gold transition-transform duration-300 ${
                    active ? "scale-x-100" : "scale-x-0"
                  }`}
                />
              </button>
            );
          })}
        </div>
      </section>

      {/* Masonry */}
      <section className="bg-ivory py-16 md:py-24">
        <div className="lux-container">
          <div className="columns-1 gap-8 sm:columns-2 lg:columns-3 [&>*]:mb-8">
            {visible.map((it, i) => {
              const ratios = ["aspect-[3/4]", "aspect-[4/5]", "aspect-square", "aspect-[4/5]", "aspect-[3/4]"];
              const ratio = ratios[i % ratios.length];
              return (
                <Reveal
                  key={`${it.venue}-${i}`}
                  variant="image"
                  className="group relative block w-full cursor-pointer break-inside-avoid"
                >
                  <button
                    type="button"
                    onClick={() => setLight(i)}
                    className="block w-full text-left"
                    aria-label={`View ${it.type} at ${it.venue}`}
                  >
                    <div className={`img-frame ${ratio} w-full overflow-hidden`}>
                      <img
                        src={it.img}
                        alt={`${it.type} at ${it.venue}`}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.06]"
                      />
                      <span className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-espresso/85 via-espresso/10 to-transparent p-6 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                        <span className="eyebrow text-gold">{it.type}</span>
                        <span className="mt-1 text-[14px] text-ivory">{it.venue}</span>
                      </span>
                    </div>
                  </button>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Closing accent */}
      <section className="border-t border-line bg-ivory py-8">
        <Reveal>
          <div className="lux-container flex items-center justify-center">
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[13px] uppercase tracking-[2px] text-taupe transition-colors hover:text-gold"
            >
              More every week on Instagram · <span className="text-gold">@waficadesign →</span>
            </a>
          </div>
        </Reveal>
      </section>

      {/* Lightbox */}
      {light !== null && (
        <div
          className="fixed inset-0 z-[80] flex items-center justify-center bg-espresso/95 p-6"
          onClick={() => setLight(null)}
        >
          <button
            type="button"
            className="absolute right-6 top-6 text-3xl font-light text-ivory/80 hover:text-gold"
            onClick={() => setLight(null)}
            aria-label="Close"
          >
            ×
          </button>
          <button
            type="button"
            className="absolute left-4 text-4xl font-light text-ivory/70 hover:text-gold md:left-10"
            onClick={(e) => {
              e.stopPropagation();
              setLight((p) => (p === null ? p : (p - 1 + visible.length) % visible.length));
            }}
            aria-label="Previous"
          >
            ‹
          </button>
          <button
            type="button"
            className="absolute right-4 text-4xl font-light text-ivory/70 hover:text-gold md:right-10"
            onClick={(e) => {
              e.stopPropagation();
              setLight((p) => (p === null ? p : (p + 1) % visible.length));
            }}
            aria-label="Next"
          >
            ›
          </button>
          <figure className="max-h-[85vh] max-w-4xl" onClick={(e) => e.stopPropagation()}>
            <img
              src={visible[light].img}
              alt={`${visible[light].type} at ${visible[light].venue}`}
              className="max-h-[78vh] w-auto object-contain"
            />
            <figcaption className="mt-4 text-center">
              <span className="eyebrow text-gold">{visible[light].type}</span>
              <span className="ml-3 text-[14px] text-ivory/70">{visible[light].venue}</span>
            </figcaption>
          </figure>
        </div>
      )}
    </SiteLayout>
  );
}
