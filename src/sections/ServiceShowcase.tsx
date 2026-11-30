"use client";

import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import type { ServicePackage } from "@/types/ruheseele";

interface ServiceShowcaseProps {
  headline: string;
  packages: ServicePackage[];
  onSelectPackage: (pkgId: "reguler" | "exclusive") => void;
}

export default function ServiceShowcase({
  headline,
  packages,
  onSelectPackage,
}: ServiceShowcaseProps) {
  return (
    <section
      id="services"
      className="bg-ruhe-midnight-surface py-[88px] text-ruhe-ivory lg:py-[140px]"
    >
      <div className="mx-auto max-w-editorial px-5 md:px-10 lg:px-20">
        {/* Section Header */}
        <div className="max-w-3xl">
          <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-ruhe-bronze md:text-xs">
            Signature Services
          </p>
          <h2 className="mt-4 font-display text-[36px] font-normal leading-[1.1] text-white md:text-[54px] lg:text-[64px]">
            {headline}
          </h2>
        </div>

        {/* Package Hierarchy */}
        <div className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-2">
          {packages.map((pkg) => (
            <div
              key={pkg.id}
              className={`flex flex-col justify-between rounded-[6px] border p-8 transition duration-300 md:p-10 ${
                pkg.featured
                  ? "border-ruhe-bronze/60 bg-ruhe-ink/70"
                  : "border-white/15 bg-white/[0.03]"
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-4">
                  <span className="text-[11px] font-medium uppercase tracking-[0.22em] text-ruhe-sand">
                    {pkg.code} · {pkg.experienceType}
                  </span>
                  {pkg.featured && (
                    <span className="rounded-[2px] border border-ruhe-bronze/50 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-ruhe-bronze">
                      Signature Tier
                    </span>
                  )}
                </div>

                <h3 className="mt-4 font-display text-[28px] font-medium tracking-wide text-white md:text-[34px]">
                  {pkg.name}
                </h3>

                <p className="mt-3 text-[15px] leading-[1.7] text-ruhe-ivory/75">
                  {pkg.description}
                </p>

                <div className="mt-7 border-t border-white/10 pt-6">
                  <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-ruhe-muted">
                    Package Inclusions
                  </p>
                  <ul className="mt-4 space-y-3">
                    {pkg.inclusions.map((inc) => (
                      <li
                        key={inc}
                        className="flex items-start gap-3 text-sm text-ruhe-ivory/90"
                      >
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-ruhe-bronze" />
                        <span>{inc}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-10 border-t border-white/10 pt-7">
                <div className="flex flex-wrap items-end justify-between gap-4">
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.18em] text-ruhe-muted">
                      {pkg.duration}
                    </p>
                    <p className="mt-1 font-display text-3xl font-semibold text-white">
                      {pkg.priceFormatted}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                    {pkg.id === "exclusive" && (
                      <Link
                        href={pkg.detailHref}
                        className="inline-flex h-12 items-center gap-1.5 rounded-[10%] border border-white/25 px-5 text-[11px] font-medium uppercase tracking-[0.16em] text-white transition hover:border-white hover:bg-white/10"
                      >
                        Details
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </Link>
                    )}
                    <button
                      type="button"
                      onClick={() => onSelectPackage(pkg.id)}
                      className="inline-flex h-12 items-center justify-center rounded-[10%] bg-ruhe-ivory px-7 text-[12px] font-semibold uppercase tracking-[0.16em] text-ruhe-midnight transition hover:bg-ruhe-bronze hover:text-white lg:h-[52px]"
                    >
                      Select Package
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-12 flex justify-start">
          <button
            type="button"
            onClick={() => onSelectPackage("exclusive")}
            className="inline-flex h-[52px] items-center gap-2 rounded-[10%] border border-white/25 px-6 text-[12px] font-semibold uppercase tracking-[0.18em] text-ruhe-ivory transition hover:border-ruhe-bronze hover:bg-ruhe-bronze hover:text-white"
          >
            EXPLORE ALL SERVICES
            <ArrowUpRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </section>
  );
}

