import Link from "next/link";
import Image from "next/image";
import { Instagram, Facebook, Youtube, Linkedin } from "lucide-react";
import { NAV_ITEMS } from "@/components/layout/navItems";
import { Container } from "@/components/ui/Container";
import { TikTokIcon } from "@/components/ui/TikTokIcon";

const SOCIAL_LINKS = [
  { label: "Instagram", href: "https://www.instagram.com/km_curtis_realty/", Icon: Instagram },
  { label: "Facebook", href: "https://www.facebook.com/KrissyCurtisRealty", Icon: Facebook },
  { label: "YouTube", href: "https://www.youtube.com/@KrissyCurtis", Icon: Youtube },
  { label: "TikTok", href: "https://www.tiktok.com/@krissy_curtis", Icon: TikTokIcon },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/kristen-curtis-9bb455181/", Icon: Linkedin },
];

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-mist bg-ink pb-28 pt-16 text-shell md:pb-16">
      <Container>
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <Link href="/" className="flex items-center gap-3">
              <Image src="/images/brand/km-logo-white.png" alt="KM Curtis Realty" width={44} height={44} />
              <span className="font-display text-lg">Krissy Curtis Realty</span>
            </Link>
            <div className="mt-4 flex items-center gap-3">
              <div className="inline-flex rounded-card bg-shell p-3">
                <Image
                  src="/images/brand/luxury-home-marketing-member.png"
                  alt="Institute for Luxury Home Marketing Member"
                  width={80}
                  height={81}
                />
              </div>
              <div className="inline-flex rounded-card bg-shell p-3">
                <Image
                  src="/images/brand/clhms-badge.png"
                  alt="Certified Luxury Home Marketing Specialist"
                  width={80}
                  height={80}
                />
              </div>
            </div>
            <div className="mt-6 flex items-center gap-4">
              {SOCIAL_LINKS.map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="text-shell/70 transition-colors hover:text-shell"
                >
                  <Icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <p className="mb-4 text-xs font-medium uppercase tracking-[0.15em] text-shell/50">Explore</p>
            <ul className="space-y-2 text-sm">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="text-shell/80 hover:text-shell">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="mb-4 text-xs font-medium uppercase tracking-[0.15em] text-shell/50">Brokerage</p>
            <ul className="space-y-2 text-sm text-shell/80">
              <li>Coldwell Banker Realty</li>
              <li>
                <a href="tel:+14102638686" className="hover:text-shell">
                  Office: (410) 263-8686
                </a>
              </li>
              <li>3 Church Circle, Annapolis, MD 21401</li>
            </ul>
          </div>

          <div>
            <p className="mb-4 text-xs font-medium uppercase tracking-[0.15em] text-shell/50">Contact</p>
            <ul className="space-y-2 text-sm text-shell/80">
              <li>
                <a href="mailto:Krissy@Kmcurtisrealty.com" className="hover:text-shell">
                  Krissy@Kmcurtisrealty.com
                </a>
              </li>
              <li>
                <a href="tel:+14437583501" className="hover:text-shell">
                  (443) 758-3501
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-shell/10 pt-8 text-xs text-shell/50 md:flex-row md:items-center md:justify-between">
          <p>&copy; {year} Krissy Curtis Realty. All rights reserved.</p>
          <p className="max-w-2xl leading-relaxed">
            Equal Housing Opportunity. Closed sales shown reflect transactions represented by
            Krissy Curtis. Information is deemed reliable but not guaranteed.
          </p>
        </div>
      </Container>
    </footer>
  );
}
