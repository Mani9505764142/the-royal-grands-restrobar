import { MapPin, Phone, Clock, Instagram, Facebook, ArrowUpRight } from 'lucide-react';

const NAV_LINKS = [
  { label: 'The Experience', href: '#experience' },
  { label: 'Royal Culinary', href: '#culinary' },
  { label: 'Signature Mixology', href: '#mixology' },
  { label: 'Private Dining', href: '#vip-lounges' },
  { label: 'Reserve a Table', href: '#reserve' },
];

export function Footer() {
  return (
    <footer
      id="footer"
      className="relative overflow-hidden bg-[#050507] pt-16 pb-10 text-[#E5E7EB]"
    >
      {/* Top 24K Gold Hairline Divider */}
      <div
        aria-hidden="true"
        className="absolute top-0 right-0 left-0 h-px bg-gradient-to-r from-transparent via-[#D4AF37]/70 to-transparent"
      />

      {/* Subtle Radial Gold Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 h-64 w-[680px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(212,175,55,0.12)_0%,transparent_70%)] blur-2xl"
      />

      <div className="relative z-10 mx-auto max-w-[1400px] px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-4">
          {/* Column 1: Brand */}
          <div className="flex flex-col items-start">
            <div className="flex items-center gap-3.5">
              <div className="h-14 w-14 overflow-hidden rounded-full border border-[#D4AF37]/60 bg-[#050507] p-0.5 shadow-[0_0_24px_rgba(212,175,55,0.25)]">
                <img
                  src="/img/ROYAL GRANDS.jpeg"
                  alt="The Royal Grand's Restrobar Crest"
                  className="h-full w-full rounded-full object-cover"
                />
              </div>
              <div>
                <h2 className="font-display text-sm font-bold tracking-[0.18em] text-gold-gradient">
                  THE ROYAL GRAND&apos;S
                </h2>
                <p className="text-[10px] tracking-[0.3em] text-[#E5E7EB]/60 uppercase">
                  Restrobar
                </p>
              </div>
            </div>

            <p className="mt-5 text-xs leading-relaxed text-[#E5E7EB]/70">
              Middlesbrough&apos;s premier sanctuary of royal Indian gastronomy, slow-cooked dum
              biryanis, and bespoke late-night mixology crafted with timeless hospitality.
            </p>

            <div className="mt-6 flex items-center gap-3">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#D4AF37]/30 bg-black/50 text-[#F3E5AB] transition-all duration-300 hover:border-[#D4AF37] hover:bg-[#D4AF37]/15 hover:shadow-[0_0_18px_rgba(212,175,55,0.3)]"
              >
                <Instagram className="h-4 w-4" />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#D4AF37]/30 bg-black/50 text-[#F3E5AB] transition-all duration-300 hover:border-[#D4AF37] hover:bg-[#D4AF37]/15 hover:shadow-[0_0_18px_rgba(212,175,55,0.3)]"
              >
                <Facebook className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Column 2: Navigation */}
          <div>
            <h3 className="font-display text-xs font-bold tracking-[0.26em] text-[#D4AF37] uppercase">
              Navigation
            </h3>
            <ul className="mt-5 space-y-3">
              {NAV_LINKS.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-xs tracking-[0.12em] text-[#E5E7EB]/75 transition-colors duration-200 hover:text-[#F3E5AB]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Visit & Concierge */}
          <div id="contact">
            <h3 className="font-display text-xs font-bold tracking-[0.26em] text-[#D4AF37] uppercase">
              Visit &amp; Concierge
            </h3>
            <div className="mt-5 space-y-4 text-xs text-[#E5E7EB]/80">
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#D4AF37]" />
                <p className="leading-relaxed">
                  Unit 2, 243 Linthorpe Rd, Middlesbrough TS1 4AU, United Kingdom
                </p>
              </div>

              <div className="flex items-center gap-3">
                <Phone className="h-4 w-4 shrink-0 text-[#D4AF37]" />
                <a
                  href="tel:+447448110361"
                  className="font-medium tracking-wide text-[#F3E5AB] transition-colors hover:text-[#D4AF37]"
                >
                  +44 7448 110361
                </a>
              </div>

              <a
                href="https://maps.app.goo.gl/AaFVMy2KZqS68Rtg9"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-[#D4AF37]/40 bg-[#D4AF37]/10 px-4 py-2 text-[11px] font-semibold tracking-[0.2em] text-[#F3E5AB] uppercase transition-all duration-300 hover:border-[#D4AF37] hover:bg-[#D4AF37]/20"
              >
                <span>GET DIRECTIONS</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          {/* Column 4: Opening Hours */}
          <div>
            <h3 className="font-display text-xs font-bold tracking-[0.26em] text-[#D4AF37] uppercase">
              Opening Hours
            </h3>
            <div className="mt-5 space-y-3.5 text-xs">
              <div className="flex items-start gap-3">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#D4AF37]" />
                <div className="w-full space-y-2.5">
                  <div className="flex items-center justify-between gap-3 border-b border-white/10 pb-2">
                    <span className="text-[#E5E7EB]/70">Monday</span>
                    <span className="font-medium text-[#F3E5AB]">5:00 AM – 12:00 AM</span>
                  </div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-[#E5E7EB]/70">Tuesday – Sunday</span>
                    <span className="font-medium text-[#E5E7EB]">5:00 AM – 11:00 PM</span>
                  </div>
                </div>
              </div>
              <p className="pt-1 text-[11px] text-[#991B1B] font-medium tracking-wider uppercase">
                ✦ Late Night Restrobar &amp; VIP Booths
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="mt-14 flex flex-col items-center justify-between gap-3 border-t border-[#D4AF37]/20 pt-6 text-center text-[10px] tracking-[0.22em] text-[#E5E7EB]/55 uppercase sm:flex-row">
          <p>© 2026 THE ROYAL GRAND&apos;S RESTROBAR. ALL RIGHTS RESERVED.</p>
          <p className="text-[#D4AF37]/70">LINTHORPE ROAD • MIDDLESBROUGH</p>
        </div>
      </div>
    </footer>
  );
}
