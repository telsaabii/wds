import { Link } from "@tanstack/react-router";
import {
  NAV_LINKS,
  WHATSAPP_URL,
  INSTAGRAM_URL,
  TIKTOK_URL,
  WHATSAPP_DISPLAY,
  LANDLINE_DISPLAY,
  MAP_LINK_URL,
  images,
} from "@/lib/site";

export function Footer() {
  return (
    <footer className="bg-espresso text-ivory">
      <div className="lux-container grid grid-cols-1 gap-12 pb-12 pt-24 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="flex items-center">
            <img src={images.logo} alt="Wafica Design" className="h-10 w-auto" width={53} height={40} />
          </div>
          <p className="mt-5 max-w-xs text-[15px] leading-relaxed text-ivory/60">
            Working for your events. Since 2013.
          </p>
        </div>

        <div>
          <p className="eyebrow">Pages</p>
          <ul className="mt-5 space-y-3">
            {NAV_LINKS.map((l) => (
              <li key={l.to}>
                <Link
                  to={l.to}
                  className="text-[15px] text-ivory/70 transition-colors hover:text-gold"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="eyebrow">Contact</p>
          <ul className="mt-5 space-y-3 text-[15px] text-ivory/70">
            <li>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-gold"
              >
                WhatsApp {WHATSAPP_DISPLAY}
              </a>
            </li>
            <li>{LANDLINE_DISPLAY}</li>
            <li>
              <a
                href={MAP_LINK_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-gold"
              >
                Beirut, Lebanon
              </a>
            </li>

          </ul>
        </div>

        <div>
          <p className="eyebrow">Social</p>
          <ul className="mt-5 space-y-3 text-[15px] text-ivory/70">
            <li>
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-gold"
              >
                Instagram @waficadesign
              </a>
            </li>
            <li>
              <a
                href={TIKTOK_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-gold"
              >
                TikTok @waficadesign.events
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-ivory/15">
        <div className="lux-container py-6">
          <p className="text-[13px] tracking-wide text-ivory/50">
            © 2026 Wafica Design · Beirut, Lebanon
          </p>
        </div>
      </div>
    </footer>
  );
}
