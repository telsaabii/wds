import { useEffect, useState } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { NAV_LINKS, WHATSAPP_URL, images } from "@/lib/site";
import { WhatsAppIcon } from "@/components/site/WhatsAppIcon";

interface NavProps {
  heroDark?: boolean;
}

export function Nav({ heroDark = false }: NavProps) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  // Text colour: ivory when transparent over a dark hero, else espresso
  const lightText = heroDark && !scrolled;
  const textColor = lightText ? "text-ivory" : "text-espresso";

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color] duration-300 ${
          scrolled
            ? "bg-ivory/95 border-b border-line backdrop-blur-sm"
            : "bg-transparent border-b border-transparent"
        }`}
      >
        {lightText && (
          <div
            aria-hidden
            className="pointer-events-none absolute inset-x-0 top-0 h-32"
            style={{
              background:
                "linear-gradient(to bottom, rgba(42,32,24,0.62) 0%, rgba(42,32,24,0.30) 55%, rgba(42,32,24,0) 100%)",
            }}
          />
        )}
        <nav className="relative lux-container flex h-20 items-center justify-between">
          <Link to="/" className="flex items-center gap-3" aria-label="Wafica Design home">
            <img src={images.logo} alt="Wafica Design" className="h-7 w-auto" width={37} height={28} />
            <span
              className={`font-display text-2xl font-medium leading-none transition-colors ${textColor} ${
                scrolled ? "hidden" : "hidden lg:inline"
              }`}
            >
              Wafica Design
            </span>
          </Link>

          <div className="hidden items-center gap-9 lg:flex">
            {NAV_LINKS.map((l) => {
              const active = pathname === l.to;
              return (
                <Link
                  key={l.to}
                  to={l.to}
                  className={`relative text-[13px] uppercase tracking-[2px] transition-colors ${textColor} hover:text-gold`}
                >
                  {l.label}
                  <span
                    className={`absolute -bottom-1.5 left-0 h-px w-full origin-left bg-gold transition-transform duration-300 ${
                      active ? "scale-x-100" : "scale-x-0"
                    }`}
                  />
                </Link>
              );
            })}
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Book a Consultation on WhatsApp"
              className={`lux-btn gap-2.5 ${lightText ? "lux-btn-ghost-light" : "lux-btn-ghost"} !min-h-[44px] !px-6`}
            >
              <WhatsAppIcon size={18} />
              Book a Consultation
            </a>
          </div>

          <button
            type="button"
            onClick={() => setOpen(true)}
            className={`flex h-12 w-12 items-center justify-center lg:hidden ${textColor}`}
            aria-label="Open menu"
          >
            <span className="relative block h-3 w-7">
              <span className="absolute left-0 top-0 h-px w-full bg-current" />
              <span className="absolute bottom-0 left-0 h-px w-full bg-current" />
            </span>
          </button>
        </nav>
      </header>

      {/* Mobile overlay */}
      <div
        className={`fixed inset-0 z-[60] flex flex-col bg-espresso transition-opacity duration-300 lg:hidden ${
          open ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
        }`}
      >
        <div className="lux-container flex h-20 items-center justify-between">
          <span className="font-display text-2xl text-ivory">Wafica Design</span>
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="flex h-12 w-12 items-center justify-center text-ivory"
            aria-label="Close menu"
          >
            <span className="relative block h-5 w-5">
              <span className="absolute left-0 top-1/2 h-px w-full rotate-45 bg-current" />
              <span className="absolute left-0 top-1/2 h-px w-full -rotate-45 bg-current" />
            </span>
          </button>
        </div>
        <nav className="flex flex-1 flex-col justify-center gap-2 px-6">
          {NAV_LINKS.map((l, i) => (
            <Link
              key={l.to}
              to={l.to}
              className="font-display text-[40px] leading-tight text-ivory transition-colors hover:text-gold"
              style={{
                transitionDelay: open ? `${i * 60}ms` : "0ms",
                opacity: open ? 1 : 0,
                transform: open ? "none" : "translateY(12px)",
                transitionProperty: "opacity, transform, color",
                transitionDuration: "450ms",
              }}
            >
              {l.label}
            </Link>
          ))}
        </nav>
        <div className="px-6 pb-10">
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Book a Consultation on WhatsApp"
            className="lux-btn lux-btn-primary w-full gap-2.5"
          >
            <WhatsAppIcon size={18} />
            Book a Consultation
          </a>
        </div>
      </div>
    </>
  );
}
