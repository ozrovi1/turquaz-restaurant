
"use client";

import Link from "next/link";
import Image from "next/image";
import { useState, useEffect, useRef } from "react";
import type { Branch } from "@/data/branches";
import { getOpenStatus } from "@/utils/openStatus";
import { getBookingPartners, reserveTargetForBranch } from "@/utils/reserveLinks";
import { hasMenu } from "@/data/menus";
import { BranchImagePlaceholder } from "./BranchImagePlaceholder";

interface LocationCardProps {
  branch: Branch;
  /** @deprecated — ignored, status is now computed from branch hours */
  badge?: "open" | "closes";
  /** When false, card itself is not clickable (buttons/links inside still work). */
  withCardLink?: boolean;
}

export function LocationCard({ branch, withCardLink = true }: LocationCardProps) {
  if (branch.comingSoon) {
    const showDetails = branch.slug !== "trowbridge";
    const clickable = withCardLink && showDetails;
    const cardInner = (
      <>
        <div className="relative aspect-[4/3] overflow-hidden bg-[#0d1f0d]">
          {branch.imageUrl ? (
            <>
              <Image
                src={branch.imageUrl}
                alt={`Turquaz ${branch.name}`}
                fill
                className={`object-cover transition-transform duration-500 ${clickable ? "group-hover:scale-[1.03]" : ""}`}
                style={{ objectPosition: "center 35%" }}
                sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 16vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#081408]/95 via-[#081408]/30 to-transparent" />
            </>
          ) : (
            <div className="absolute inset-0 flex items-center justify-center">
              {!showDetails && <h2 className="text-base sm:text-lg font-medium text-[#faf8f5] px-4 text-center">{branch.name}</h2>}
            </div>
          )}
          <span className="absolute top-3 right-3 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-black/45 px-2.5 py-1 text-[10px] font-medium tracking-wide text-white/90 shadow-sm shadow-black/20 backdrop-blur-md">
            <span className="h-1.5 w-1.5 rounded-full bg-[#d4a017]" />
            <span className="font-semibold uppercase whitespace-nowrap">Coming Soon</span>
          </span>
        </div>
        {showDetails && (
          <div className="flex flex-1 flex-col p-4 sm:p-5 min-h-[140px] sm:min-h-[160px]">
            <p className="text-[10px] sm:text-[11px] text-[#166534] tracking-[0.2em] uppercase mb-1">
              {branch.area}
            </p>
            <h2 className="text-base sm:text-lg font-medium text-[#faf8f5] leading-tight mb-2">
              <span className={`inline-block transition-all duration-300 ${clickable ? "group-hover:text-[#166534] border-b-2 border-transparent group-hover:border-[#d4a017]/60" : ""}`}>
                {branch.name}
              </span>
            </h2>
            {branch.address && (
              <p className="text-[11px] sm:text-xs text-[#e8c547]/90 line-clamp-2 leading-relaxed">
                {branch.address}
              </p>
            )}
            {branch.phone && branch.phone.trim().length > 0 && (
              <p className="text-[10px] sm:text-[11px] text-[#e8c547]/80 mt-2 flex items-center gap-1.5">
                <svg className="w-3 h-3 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                {branch.phone}
              </p>
            )}
            {clickable && (
              <p className="mt-auto pt-3 text-[11px] sm:text-xs font-semibold text-[#d4a017] tracking-[0.15em] uppercase transition-colors duration-200 group-hover:text-[#f4d03f] flex items-center gap-1">
                Preview
                <span aria-hidden className="transition-transform duration-200 group-hover:translate-x-0.5">→</span>
              </p>
            )}
          </div>
        )}
      </>
    );

    if (clickable) {
      return (
        <Link
          href={`/locations/${branch.slug}`}
          aria-label={`Preview upcoming ${branch.name} location`}
          className="group flex flex-col overflow-hidden rounded-2xl border border-[#d4a017]/25 bg-[#0d1f0d]/60 shadow-lg shadow-black/20 transition-all duration-300 hover:scale-[1.02] hover:border-[#d4a017]/50 hover:shadow-[0_0_24px_rgba(212,160,23,0.12)]"
        >
          {cardInner}
        </Link>
      );
    }

    return (
      <article className="flex flex-col overflow-hidden rounded-2xl border border-[#d4a017]/25 bg-[#0d1f0d]/60 shadow-lg shadow-black/20 cursor-default">
        {cardInner}
      </article>
    );
  }

  const [status, setStatus] = useState(() => getOpenStatus(branch));
  const [orderOpen, setOrderOpen] = useState(false);
  const orderRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const interval = setInterval(() => setStatus(getOpenStatus(branch)), 60_000);
    return () => clearInterval(interval);
  }, [branch]);

  useEffect(() => {
    if (!orderOpen) return;
    function handleClick(e: MouseEvent) {
      if (orderRef.current && !orderRef.current.contains(e.target as Node)) {
        setOrderOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, [orderOpen]);

  const partners = getBookingPartners(branch);
  const reserve = reserveTargetForBranch(branch);

  const orderPlatforms = [
    branch.uberEatsUrl ? { label: "Uber Eats", url: branch.uberEatsUrl } : null,
    branch.deliverooUrl ? { label: "Deliveroo", url: branch.deliverooUrl } : null,
    branch.justEatUrl ? { label: "Just Eat", url: branch.justEatUrl } : null,
  ].filter(Boolean) as { label: string; url: string }[];

  return (
    <article className="group relative flex flex-col overflow-hidden rounded-2xl border border-[#d4a017]/25 bg-[#0d1f0d]/60 shadow-lg shadow-black/20 transition-all duration-300 hover:scale-[1.02] hover:border-[#d4a017]/50 hover:shadow-[0_0_28px_rgba(212,160,23,0.15)]">
      {/* Optional stretched link: entire card → location */}
      {withCardLink && (
        <Link
          href={`/locations/${branch.slug}`}
          className="absolute inset-0 z-0"
          aria-label={`View ${branch.name} location`}
        />
      )}

      <div className="relative z-10 flex flex-1 flex-col pointer-events-none">
        {/* Image + bottom gradient overlay */}
        <div className="relative aspect-[4/3] overflow-hidden">
          {branch.imageUrl ? (
            <>
              <Image
                src={branch.imageUrl}
                alt={`Turquaz ${branch.name}`}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                style={{ objectPosition: "center 35%" }}
                sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 16vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#081408]/95 via-[#081408]/30 to-transparent" />
            </>
          ) : (
            <BranchImagePlaceholder />
          )}
          {/* Status badge — glass pill with a live dot, clear on any photo */}
          <span className="absolute top-3 right-3 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-black/45 px-2.5 py-1 text-[10px] font-medium tracking-wide text-white/90 shadow-sm shadow-black/20 backdrop-blur-md">
            {status.isOpen ? (
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#5cd65c] opacity-70" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#5cd65c]" />
              </span>
            ) : (
              <span className="h-1.5 w-1.5 rounded-full bg-[#d4a017]" />
            )}
            <span className="whitespace-nowrap">
              <span className="font-semibold uppercase">{status.isOpen ? "Open" : "Closed"}</span>
              {status.detail && <span className="text-white/65"> · {status.detail}</span>}
            </span>
          </span>
        </div>

        {/* Content - fixed heights for consistent alignment across cards */}
        <div className="flex flex-1 flex-col p-4 sm:p-5 min-h-[180px] sm:min-h-[200px]">
          <p className="text-[10px] sm:text-[11px] text-[#166534] tracking-[0.2em] uppercase mb-1">
            {branch.area}
          </p>
          <h2 className="text-base sm:text-lg font-medium text-[#faf8f5] leading-tight mb-2">
            <span className="inline-block transition-all duration-300 group-hover:text-[#166534] border-b-2 border-transparent group-hover:border-[#d4a017]/60">
              {branch.name}
            </span>
          </h2>
          <p className="text-[11px] sm:text-xs text-[#e8c547]/90 line-clamp-2 leading-relaxed min-h-[2.5rem]">
            {branch.address}
          </p>
          {branch.phone.trim().length > 0 && (
            <p className="text-[10px] sm:text-[11px] text-[#e8c547]/80 mt-2 flex items-center gap-1.5">
              <svg className="w-3 h-3 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              {branch.phone}
            </p>
          )}
          {/* Primary CTA: Reserve a Table | Secondary: View Menu */}
          <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 pointer-events-auto">
            {partners.length > 1 ? (
              partners.map((p) => (
                <Link
                  key={p.label}
                  href={p.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[11px] sm:text-xs font-semibold text-[#166534] tracking-[0.15em] uppercase hover:text-[#f4d03f] transition-colors"
                  aria-label={`Reserve via ${p.label} at ${branch.name}`}
                >
                  {p.label}
                  <span className="card-arrow" aria-hidden>
                    →
                  </span>
                </Link>
              ))
            ) : (
              <Link
                href={reserve.href}
                target={reserve.external ? "_blank" : undefined}
                rel={reserve.external ? "noopener noreferrer" : undefined}
                className="inline-flex items-center gap-1 text-[11px] sm:text-xs font-semibold text-[#166534] tracking-[0.15em] uppercase hover:text-[#f4d03f] transition-colors"
                aria-label={
                  partners.length === 1
                    ? `Reserve via ${partners[0].label} at ${branch.name}`
                    : `Reserve a table at ${branch.name}`
                }
              >
                {partners.length === 1 ? `Reserve — ${partners[0].label}` : "Reserve a Table"}
                <span className="card-arrow" aria-hidden>
                  →
                </span>
              </Link>
            )}
            {hasMenu(branch.slug) && (
              <Link
                href={`/menu/${branch.slug}`}
                className="inline-flex items-center gap-1 text-[11px] sm:text-xs font-semibold text-white tracking-[0.15em] uppercase hover:text-[#faf8f5]/90 transition-colors"
                aria-label={`View menu for ${branch.name}`}
              >
                View Menu
                <span className="card-arrow" aria-hidden>→</span>
              </Link>
            )}
            {orderPlatforms.length > 0 && (
              <div ref={orderRef} className="relative">
                <button
                  onClick={() => setOrderOpen((v) => !v)}
                  className="inline-flex items-center gap-1 text-[11px] sm:text-xs font-semibold text-[#d4a017] tracking-[0.15em] uppercase hover:text-[#f4d03f] transition-colors"
                  aria-label={`Order online from ${branch.name}`}
                >
                  Order Online
                  <svg className={`w-3 h-3 transition-transform duration-200 ${orderOpen ? "rotate-180" : ""}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
                {orderOpen && (
                  <div className="absolute bottom-full left-0 mb-2 min-w-[140px] rounded-lg border border-[#d4a017]/30 bg-[#0d1f0d]/95 backdrop-blur-sm shadow-xl shadow-black/30 py-1.5 z-50">
                    {orderPlatforms.map((p) => (
                      <a
                        key={p.label}
                        href={p.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="block px-3 py-1.5 text-[11px] text-[#faf8f5] hover:bg-[#d4a017]/15 hover:text-[#f4d03f] transition-colors"
                      >
                        {p.label}
                      </a>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
