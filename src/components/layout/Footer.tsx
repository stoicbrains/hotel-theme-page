import Link from "next/link";
import { site } from "@/config/site";
import { Parallax } from "@/components/motion/Parallax";

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-ink text-stone">
      <div className="container-site pt-section pb-12">
        <div className="grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="eyebrow text-mute">Reservations</p>
            <a
              href={site.booking.engineUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group mt-6 block font-display text-display-md text-paper"
            >
              Book your stay <span className="inline-block transition-transform duration-(--duration-base) ease-out-expo group-hover:translate-x-2 group-hover:-translate-y-2">↗</span>
            </a>
            <ul className="mt-10 flex flex-wrap gap-x-8 gap-y-3">
              {site.booking.channels.map((c) => (
                <li key={c.label}>
                  <a href={c.href} target="_blank" rel="noopener noreferrer" className="text-eyebrow uppercase link-underline">
                    {c.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="grid grid-cols-2 gap-10 sm:grid-cols-3 lg:col-span-6">
            <div>
              <p className="eyebrow text-mute">Explore</p>
              <ul className="mt-6 space-y-3">
                {site.nav.map((n) => (
                  <li key={n.href}>
                    <Link href={n.href} className="link-underline">{n.label}</Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="eyebrow text-mute">Contact</p>
              <ul className="mt-6 space-y-3">
                <li><a className="link-underline" href={`tel:${site.booking.phone.replace(/\s/g, "")}`}>{site.booking.phone}</a></li>
                <li><a className="link-underline" href={`mailto:${site.booking.email}`}>{site.booking.email}</a></li>
                <li><a className="link-underline" href={site.booking.whatsapp} target="_blank" rel="noopener noreferrer">WhatsApp</a></li>
                <li className="text-mute">{site.location}</li>
              </ul>
            </div>
            <div>
              <p className="eyebrow text-mute">Follow</p>
              <ul className="mt-6 space-y-3">
                {site.socials.map((s) => (
                  <li key={s.label}>
                    <a className="link-underline" href={s.href} target="_blank" rel="noopener noreferrer">{s.label}</a>
                  </li>
                ))}
                <li><a className="link-underline" href={site.booking.giftVoucherUrl} target="_blank" rel="noopener noreferrer">Gift vouchers</a></li>
              </ul>
            </div>
          </div>
        </div>

        <Parallax offset={-40} className="mt-section">
          <p aria-hidden className="select-none font-display text-[clamp(4rem,16vw,15rem)] leading-[0.8] text-graphite whitespace-nowrap">
            {site.name}
          </p>
        </Parallax>

        <div className="mt-10 flex flex-col justify-between gap-4 border-t border-graphite pt-8 text-sm text-mute sm:flex-row">
          <p>© {site.name}. Template content.</p>
          <p>Privacy · Terms · Cookies</p>
        </div>
      </div>
    </footer>
  );
}
