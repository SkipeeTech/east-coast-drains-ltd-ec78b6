/**
 * VARIANT 0: BASE HERO — FIXED
 */

import React from "react";
import { useHeroData } from "../hooks/useHeroData";
import { HeroHeadline } from "../components/HeroHeadline";
import { HeroSubhead } from "../components/HeroSubhead";
import { HeroCTAs } from "../components/HeroCTAs";
import { HeroImage } from "../components/HeroImage";
import { CheckCircle2 } from "lucide-react";
import { SectionContainer } from "../../layouts/SectionContainer";
import { getSectionLayoutTokens } from "../../layouts/getSectionLayoutTokens";
import { hasSiteLayout } from "../../../layout/resolve-section-layout";
import type { HeroVariantProps } from "../types";

const HERO_V0_CTA_BUTTON_CLASS =
  "max-md:!py-3 max-md:!px-3 max-md:!text-base max-md:!leading-normal max-md:[&_img]:!h-[17px] max-md:[&_img]:!w-[17px] max-md:[&_svg]:!size-[17px] md:!py-[1.1rem] md:!px-[2.2rem] md:!text-[1.2375rem] md:!leading-snug";

/** Slightly below full viewport so the hero does not feel flush with the fold. */
const HERO_V0_MIN_HEIGHT =
  "calc(92svh - var(--sk-fixed-header-height, 4rem))";

export function HeroVariant0({ siteData, Button }: HeroVariantProps) {
  const {
    headline,
    subhead,
    cta1,
    cta2,
    heroImageSrc,
    spacing,
    gridMaxWidth,
    microVariations,
    heroBullets,
    trustItems,
  } = useHeroData(siteData);

  const hasLayout = hasSiteLayout(siteData);
  const heroLayoutTokens = getSectionLayoutTokens("hero", siteData);

  const heroSectionTokens = siteData.sectionTokens?.hero || {};
  const heroStyleVars: React.CSSProperties = {
    "--bg": heroSectionTokens.backgroundColor || undefined,
    "--text": heroSectionTokens.textColor || undefined,
    "--font-family": heroSectionTokens.fontFamily || undefined,
    "--font-weight": heroSectionTokens.fontWeight
      ? String(heroSectionTokens.fontWeight)
      : undefined,
    "--accent": heroSectionTokens.primaryColor || undefined,
    "--accent2": heroSectionTokens.secondaryColor || undefined,
  } as React.CSSProperties;

  return (
    <div
      id="hero"
      className={
        hasLayout
          ? "relative flex min-h-0 flex-col overflow-hidden !mt-0"
          : "relative flex min-h-0 flex-col overflow-hidden !mt-0 !mb-0 !pt-0 !pb-0"
      }
      style={{
        ...heroStyleVars,
        minHeight: HERO_V0_MIN_HEIGHT,
      }}
    >
      <style>{`
        #PAGE > #hero {
          display: flex !important;
          flex-direction: column !important;
        }
        #PAGE > #hero > section {
          flex: 1 1 0 !important;
          min-height: 0 !important;
          display: flex !important;
          flex-direction: column !important;
        }
        #PAGE > #hero [data-skipee-section-inner="true"] {
          flex: 1 1 0 !important;
          min-height: 0 !important;
          display: flex !important;
          flex-direction: column !important;
          justify-content: center !important;
        }
      `}</style>
      <SectionContainer
        siteData={siteData}
        maxWidth={gridMaxWidth}
        background="var(--bg)"
        layout={heroLayoutTokens}
        marginBottom={false}
        fillParent
        className="!mb-0"
        innerClassName={
          hasLayout
            ? undefined
            : "[--sk-pad-y-base:12px] [--sk-pad-y-md:16px] !pt-8 !pb-3 md:!pt-12 md:!pb-4"
        }
      >
        <div
          className={`grid w-full items-center gap-4 md:gap-8 lg:gap-10 ${heroImageSrc ? "lg:grid-cols-[minmax(0,1fr)_minmax(0,1.22fr)]" : ""}`}
        >
          <div className="flex min-w-0 flex-col order-2 gap-4 md:gap-6 lg:order-none">
            <HeroHeadline
              headline={headline}
              spacing={spacing.md}
              multiplier={1.15}
            />
            <HeroSubhead
              subhead={subhead}
              spacing={spacing.lg}
              className="text-lg sm:text-xl md:text-xl lg:text-2xl"
            />
            <div className="flex flex-col gap-4 md:gap-5">
              <div className="w-full max-w-[14rem]">
                <HeroCTAs
                  cta1={cta1}
                  cta2={cta2}
                  ctaOrder={microVariations.ctaOrder}
                  Button={Button}
                  siteData={siteData}
                  alignStart
                  buttonClassName={HERO_V0_CTA_BUTTON_CLASS}
                />
              </div>

              {heroBullets.length > 0 ? (
                <div className="flex flex-wrap gap-2 pt-1 md:gap-3">
                  {heroBullets.map((bullet: string, index: number) => (
                    <span
                      key={`${bullet}-${index}`}
                      className="inline-flex items-center gap-1.5 rounded-full border border-[var(--accent)]/40 bg-[var(--accent)]/5 px-3 py-1.5 text-xs font-medium text-[var(--text)] md:text-sm"
                    >
                      <CheckCircle2 className="h-4 w-4 text-[var(--accent)]" />
                      {bullet}
                    </span>
                  ))}
                </div>
              ) : trustItems.length > 0 ? (
                <div className="grid grid-cols-1 gap-3 pt-1 text-sm md:grid-cols-2 md:gap-5 md:text-base">
                  {trustItems.map((item: string, index: number) => (
                    <div
                      key={index}
                      className="flex items-center gap-2 font-[family-name:var(--font-family)] text-[var(--text)]"
                    >
                      <CheckCircle2 className="h-5 w-5 text-[var(--accent)]" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              ) : null}
            </div>
          </div>

          {heroImageSrc ? (
            <div className="order-1 min-w-0 lg:order-none">
              <HeroImage
                src={heroImageSrc}
                alt={headline}
                aspectRatio="none"
                sizes="(min-width: 1024px) 52vw, 100vw"
                className="h-[min(220px,30svh)] md:h-[min(320px,42svh)] lg:h-[min(440px,58svh)] shadow-2xl rounded-lg border-2 border-[var(--accent)]"
              />
            </div>
          ) : null}
        </div>
      </SectionContainer>
    </div>
  );
}
