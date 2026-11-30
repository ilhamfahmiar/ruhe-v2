import type { SiteSettings } from "@/types/ruheseele";

interface SiteFooterProps {
  site: SiteSettings;
}

export default function SiteFooter({ site }: SiteFooterProps) {
  return (
    <footer className="bg-ruhe-midnight-deep text-ruhe-ivory border-t border-white/10">
      <div className="mx-auto max-w-editorial px-5 py-20 md:px-10 lg:px-20">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Left: Brand & Location */}
          <div className="lg:col-span-5">
            <h2 className="font-display text-3xl font-semibold tracking-[0.14em] text-white">
              {site.brandName}
            </h2>
            <p className="mt-3 max-w-sm text-[15px] leading-relaxed text-ruhe-sand">
              {site.tagline}
            </p>
            <div className="mt-6 overflow-hidden rounded-[4px] border border-white/10">
              <iframe
                title="Ruhe Location"
                src={site.mapEmbedUrl}
                className="h-44 w-full border-0 grayscale contrast-105"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          {/* Right: Editorial Links */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-7 lg:pl-12">
            <div>
              <h3 className="text-[11px] font-medium uppercase tracking-[0.2em] text-ruhe-muted">
                Explore
              </h3>
              <ul className="mt-5 space-y-3 text-sm">
                <li>
                  <a
                    href="#experiences"
                    className="text-ruhe-ivory/85 transition hover:text-ruhe-bronze"
                  >
                    Experiences
                  </a>
                </li>
                <li>
                  <a
                    href="#services"
                    className="text-ruhe-ivory/85 transition hover:text-ruhe-bronze"
                  >
                    Services
                  </a>
                </li>
                <li>
                  <a
                    href="#standard"
                    className="text-ruhe-ivory/85 transition hover:text-ruhe-bronze"
                  >
                    The Standard
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-[11px] font-medium uppercase tracking-[0.2em] text-ruhe-muted">
                Company
              </h3>
              <ul className="mt-5 space-y-3 text-sm">
                <li>
                  <a
                    href="#philosophy"
                    className="text-ruhe-ivory/85 transition hover:text-ruhe-bronze"
                  >
                    Philosophy
                  </a>
                </li>
                <li>
                  <a
                    href="#our-story"
                    className="text-ruhe-ivory/85 transition hover:text-ruhe-bronze"
                  >
                    Our Story
                  </a>
                </li>
                <li>
                  <a
                    href="#stories"
                    className="text-ruhe-ivory/85 transition hover:text-ruhe-bronze"
                  >
                    Customer Stories
                  </a>
                </li>
                <li>
                  <a
                    href="/surveyangket"
                    className="text-ruhe-ivory/85 transition hover:text-ruhe-bronze"
                  >
                    Guest Survey
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-[11px] font-medium uppercase tracking-[0.2em] text-ruhe-muted">
                Connect
              </h3>
              <ul className="mt-5 space-y-3 text-sm">
                <li>
                  <a
                    href={site.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-ruhe-ivory/85 transition hover:text-ruhe-bronze"
                  >
                    Instagram ({site.instagramHandle})
                  </a>
                </li>
                <li>
                  <a
                    href="#consultation"
                    className="text-ruhe-ivory/85 transition hover:text-ruhe-bronze"
                  >
                    Consultation
                  </a>
                </li>
                <li className="text-ruhe-muted">{site.locationLabel}</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-16 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 text-xs tracking-wider text-ruhe-muted sm:flex-row sm:items-center">
          <span>{site.copyrightText}</span>
          <span>Quiet Luxury × Cinematic Editorial</span>
        </div>
      </div>
    </footer>
  );
}

