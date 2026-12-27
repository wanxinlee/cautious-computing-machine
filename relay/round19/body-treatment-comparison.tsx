import { Link } from "@tanstack/react-router";

import { Reveal } from "./cta-buttons";

export interface BodyComparisonRow {
  aspect: string;
  left: string;
  right: string;
  checkable?: boolean;
}

export interface BodyComparisonPanel {
  title: string;
  copy: string;
  ctaLabel: string;
  ctaHref: string;
}

function CheckIcon() {
  return (
    <svg viewBox="0 0 20 20" className="mx-auto h-4 w-4 text-copper" aria-hidden>
      <path
        d="M4 10.5l3.5 3.5L16 5"
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function DashIcon() {
  return (
    <svg viewBox="0 0 20 20" className="mx-auto h-4 w-4 text-taupe/50" aria-hidden>
      <path d="M5 10h10" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" />
    </svg>
  );
}

function Cell({ value, checkable }: { value: string; checkable?: boolean }) {
  if (!checkable) return <>{value}</>;
  if (value === "Not included") return <DashIcon />;
  return <CheckIcon />;
}

/**
 * Reusable two-treatment comparison table + recommendation panels for body
 * treatments (ThermalX vs ThermalX Pro). Supports an optional handle photo
 * above each column header, and checkmark-style rows for boolean
 * availability aspects. Generic over labels/rows/images so it can be reused
 * on the ThermalX Pro page.
 */
export function BodyTreatmentComparison({
  leftLabel,
  rightLabel,
  leftImage,
  rightImage,
  rows,
  tableImage,
  leftPanel,
  rightPanel,
}: {
  leftLabel: string;
  rightLabel: string;
  leftImage?: { src: string; alt: string };
  rightImage?: { src: string; alt: string };
  rows?: BodyComparisonRow[];
  tableImage?: { src: string; alt: string };
  leftPanel: BodyComparisonPanel;
  rightPanel: BodyComparisonPanel;
}) {
  return (
    <div>
      {tableImage ? (
        <Reveal>
          <img
            src={tableImage.src}
            alt={tableImage.alt}
            className="mx-auto w-full rounded-2xl"
            loading="lazy"
          />
        </Reveal>
      ) : (
        <>
      {leftImage || rightImage ? (
        <Reveal className="mb-6 grid grid-cols-2 gap-4">
          {leftImage ? (
            <div className="overflow-hidden rounded-2xl bg-ivory" style={{ aspectRatio: "1 / 1" }}>
              <img
                src={leftImage.src}
                alt={leftImage.alt}
                className="h-full w-full object-contain"
                loading="lazy"
              />
            </div>
          ) : (
            <div />
          )}
          {rightImage ? (
            <div className="overflow-hidden rounded-2xl bg-ivory" style={{ aspectRatio: "1 / 1" }}>
              <img
                src={rightImage.src}
                alt={rightImage.alt}
                className="h-full w-full object-contain"
                loading="lazy"
              />
            </div>
          ) : (
            <div />
          )}
        </Reveal>
      ) : null}

      {/* Desktop / tablet: table */}
      <Reveal className="hidden overflow-hidden rounded-2xl border border-blush md:block">
        <table className="w-full border-collapse text-sm">
          <thead>
            <tr className="bg-cream text-left text-xs tracking-wide text-taupe uppercase">
              <th className="px-5 py-3 font-medium">Treatment</th>
              <th className="px-5 py-3 font-medium">{leftLabel}</th>
              <th className="bg-champagne/40 px-5 py-3 font-semibold text-espresso">
                {rightLabel}
              </th>
            </tr>
          </thead>
          <tbody>
            {(rows ?? []).map((row) => (
              <tr key={row.aspect} className="border-t border-blush/60">
                <td className="px-5 py-3 font-medium text-cocoa">{row.aspect}</td>
                <td className={"px-5 py-3 text-espresso/90" + (row.checkable ? " text-center" : "")}>
                  <Cell value={row.left} checkable={row.checkable} />
                </td>
                <td
                  className={
                    "bg-champagne/10 px-5 py-3 font-medium text-espresso" +
                    (row.checkable ? " text-center" : "")
                  }
                >
                  <Cell value={row.right} checkable={row.checkable} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Reveal>

      {/* Mobile: stacked rows, both columns visible */}
      <Reveal delay={0.03} className="space-y-3 md:hidden">
        {(rows ?? []).map((row) => (
          <div key={row.aspect} className="rounded-xl border border-blush p-4">
            <p className="text-xs font-semibold tracking-wide text-taupe uppercase">
              {row.aspect}
            </p>
            <div className="mt-2 grid grid-cols-2 gap-3 text-sm">
              <div>
                <p className="text-xs text-taupe">{leftLabel}</p>
                <p className="mt-0.5 text-espresso/90">
                  <Cell value={row.left} checkable={row.checkable} />
                </p>
              </div>
              <div className="rounded-lg bg-champagne/15 p-2">
                <p className="text-xs text-taupe">{rightLabel}</p>
                <p className="mt-0.5 font-medium text-espresso">
                  <Cell value={row.right} checkable={row.checkable} />
                </p>
              </div>
            </div>
          </div>
        ))}
      </Reveal>

        </>
      )}

      <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2">
        <Reveal className="rounded-2xl border border-blush bg-ivory p-7">
          <h3 className="font-display text-lg text-cocoa">{leftPanel.title}</h3>
          <p className="mt-2 text-sm leading-relaxed text-espresso/80">{leftPanel.copy}</p>
          {leftPanel.ctaHref.startsWith("/") ? (
            <Link
              to={leftPanel.ctaHref}
              className="mt-5 inline-block text-xs font-semibold tracking-wide text-copper uppercase hover:text-cocoa"
            >
              {leftPanel.ctaLabel} &rarr;
            </Link>
          ) : (
            <a
              href={leftPanel.ctaHref}
              className="mt-5 inline-block text-xs font-semibold tracking-wide text-copper uppercase hover:text-cocoa"
            >
              {leftPanel.ctaLabel} &rarr;
            </a>
          )}
        </Reveal>
        <Reveal delay={0.04} className="rounded-2xl border border-copper/30 bg-champagne/15 p-7">
          <h3 className="font-display text-lg text-cocoa">{rightPanel.title}</h3>
          <p className="mt-2 text-sm leading-relaxed text-espresso/80">{rightPanel.copy}</p>
          {rightPanel.ctaHref.startsWith("/") ? (
            <Link
              to={rightPanel.ctaHref}
              className="mt-5 inline-block text-xs font-semibold tracking-wide text-copper uppercase hover:text-cocoa"
            >
              {rightPanel.ctaLabel} &rarr;
            </Link>
          ) : (
            <a
              href={rightPanel.ctaHref}
              className="mt-5 inline-block text-xs font-semibold tracking-wide text-copper uppercase hover:text-cocoa"
            >
              {rightPanel.ctaLabel} &rarr;
            </a>
          )}
        </Reveal>
      </div>
    </div>
  );
}
