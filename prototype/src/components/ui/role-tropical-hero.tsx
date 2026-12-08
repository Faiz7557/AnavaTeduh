import type { ComponentType, ReactNode } from "react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { TropicalEyebrow } from "@/components/ui/tropical-brand";
import { cn } from "@/lib/utils";

export interface RoleHeroKpi {
  icon: ComponentType<{ className?: string }>;
  value: string;
  label: string;
  caption?: string;
  accentClass: string;
  badgeClass: string;
}

export interface RoleTropicalHeroProps {
  ariaLabel: string;
  eyebrow: string;
  badges?: ReactNode;
  headline: ReactNode;
  description: ReactNode;
  imageSrc: string;
  imageAlt: string;
  imagePositionClass?: string;
  controls: ReactNode;
  extraLeftContent?: ReactNode;
  rightCard: ReactNode;
  kpis: RoleHeroKpi[];
}

/**
 * Pure 2D Tropical Split-Aerial Editorial Hero optimized individually per Teduh Role:
 * - Crisp static 2D full-bleed right-anchored tropical backdrop (zero 3D/parallax overhead)
 * - Luminous sunlit alabaster mist feathering on the left for effortless typography legibility
 * - Role-specific floating frosted glass card on the right
 * - 4 role-specific frosted glass KPI tiles at the bottom
 */
export function RoleTropicalHero({
  ariaLabel,
  eyebrow,
  badges,
  headline,
  description,
  imageSrc,
  imageAlt,
  imagePositionClass = "object-[72%_center] sm:object-right",
  controls,
  extraLeftContent,
  rightCard,
  kpis,
}: RoleTropicalHeroProps) {
  return (
    <section
      aria-label={ariaLabel}
      className="relative overflow-hidden border-b border-[#063B4D]/8 bg-[#F7FAF9]"
    >
      {/* Pure 2D Full-bleed Right-Anchored Tropical Backdrop */}
      <div className="pointer-events-none absolute inset-0">
        <img
          src={imageSrc}
          alt={imageAlt}
          className={cn("h-full w-full object-cover opacity-92", imagePositionClass)}
        />

        {/* Sunlit alabaster atmospheric mist feathering into vibrant tropical backdrop */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(96deg, #F7FAF9 0%, #F7FAF9 35%, rgba(247,250,249,0.93) 51%, rgba(247,250,249,0.5) 68%, rgba(6,59,77,0.18) 100%)",
          }}
        />
        <div
          className="absolute inset-x-0 bottom-0 h-24"
          style={{
            background:
              "linear-gradient(180deg, rgba(247,250,249,0) 0%, rgba(247,250,249,0.9) 78%, #F7FAF9 100%)",
          }}
        />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 pb-9 pt-7 sm:px-6 sm:pb-11 sm:pt-10">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
          {/* LEFT: Editorial Eyebrow + 2-Color Headline + Description + Pill Controls */}
          <div className="space-y-4.5 lg:col-span-7">
            <div className="flex flex-wrap items-center gap-2">
              <TropicalEyebrow>{eyebrow}</TropicalEyebrow>
              {badges}
            </div>

            <h1 className="font-display text-3xl font-semibold leading-[1.06] tracking-[-0.03em] text-[#063B4D] sm:text-5xl lg:text-[52px]">
              {headline}
            </h1>

            <p className="max-w-xl text-sm leading-relaxed text-[#365964] sm:text-[15px]">
              {description}
            </p>

            <div className="pt-0.5">{controls}</div>

            {extraLeftContent ? <div className="pt-1">{extraLeftContent}</div> : null}
          </div>

          {/* RIGHT: Crisp 2D Frosted Glass Contextual Card */}
          <div className="lg:col-span-5 lg:flex lg:justify-end">
            <div className="w-full max-w-md rounded-3xl bg-white/92 p-5 backdrop-blur-md ring-1 ring-white/90 shadow-[0_18px_40px_-16px_rgba(6,59,77,0.28)]">
              {rightCard}
            </div>
          </div>
        </div>

        {/* BOTTOM: 4 Role-Specific Frosted Glass KPI Tiles */}
        <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {kpis.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.label}
                className="flex items-center gap-3.5 rounded-2xl bg-white/94 px-4 py-3.5 backdrop-blur-md ring-1 ring-[#063B4D]/10 shadow-[0_8px_24px_-12px_rgba(6,59,77,0.12)] transition-colors hover:bg-white hover:ring-[#0A8F9D]/25"
              >
                <Avatar className="size-11.5 shrink-0 rounded-2xl after:border-0">
                  <AvatarFallback className={cn("rounded-2xl ring-1 ring-[#063B4D]/8", item.badgeClass)}>
                    <Icon className="size-7" />
                  </AvatarFallback>
                </Avatar>
                <div className="min-w-0">
                  <div
                    className={cn(
                      "font-display text-2xl font-semibold leading-tight tracking-tight tabular-nums",
                      item.accentClass,
                    )}
                  >
                    {item.value}
                  </div>
                  <div className="truncate text-xs font-semibold text-[#063B4D]">{item.label}</div>
                  {item.caption ? (
                    <div className="truncate text-[10px] text-[#466873]">{item.caption}</div>
                  ) : null}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
