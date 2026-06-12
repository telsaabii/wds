import heroImg from "@/assets/hero.jpg";
import work1 from "@/assets/work-1.jpg";
import work2 from "@/assets/work-2.jpg";
import work3 from "@/assets/work-3.jpg";
import work4 from "@/assets/work-4.jpg";
import work5 from "@/assets/work-5.jpg";
import work6 from "@/assets/work-6.jpg";
import work7 from "@/assets/work-7.jpg";
import waficaImg from "@/assets/wafica.png";
import wdLogo from "@/assets/wd-logo.png";
import wdLogoGold from "@/assets/wd-logo-gold.png";
import heroVideo from "@/assets/hero-video.mp4";

export const WHATSAPP_URL =
  "https://wa.me/96176996667?text=Hello%2C%20I%20would%20like%20to%20inquire%20about%20wedding%20planning%20services.";
export const INSTAGRAM_URL = "https://www.instagram.com/waficadesign/";
export const TIKTOK_URL = "https://www.tiktok.com/@waficadesign.events";

export const WHATSAPP_DISPLAY = "+961 76 996 667";
export const LANDLINE_DISPLAY = "+961 1 311 944";

export const LOCATION_LABEL = "Beirut, Lebanon";
export const MAP_LINK_URL =
  "https://www.google.com/maps/search/?api=1&query=Wafica%20Design%20Lebanon";

export const NAV_LINKS = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/services", label: "Services" },
  { to: "/portfolio", label: "Portfolio" },
  { to: "/contact", label: "Contact" },
] as const;

export const images = {
  hero: heroImg,
  work1,
  work2,
  work3,
  work4,
  work5,
  work6,
  work7,
  wafica: waficaImg,
  logo: wdLogoGold,
  logoDark: wdLogo,
  heroVideo: heroVideo,
};
