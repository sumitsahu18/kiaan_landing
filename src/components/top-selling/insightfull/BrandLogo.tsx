import React from "react";

interface BrandLogoProps {
  variant?: "dark" | "light";
  subtitle?: string;
  compact?: boolean;
}

export function BrandLogo({
  variant = "dark",
  subtitle,
  compact = false,
}: BrandLogoProps) {
  const titleColor = variant === "light" ? "text-[#F2F0E5]" : "text-[#293729]";
  const subColor = variant === "light" ? "text-[#B99A5D]" : "text-[#77776B]";

  return (
    <div className="inline-flex items-center gap-2.5 select-none">
      <div className="relative h-9 w-9 shrink-0 overflow-hidden rounded-full border border-[#B99A5D]/50 bg-[#0D0D0D] shadow-xs">
        <img
          src="/images/top-selling/insightfull/logo.jpg"
          alt="Kiaan Technology logo"
          className="h-full w-full object-cover"
        />
      </div>
      {!compact && (
        <div className="flex flex-col leading-none">
          <span
            className={`text-[15px] font-semibold tracking-tight ${titleColor}`}
          >
            Kiaan Technology
          </span>
          {subtitle && (
            <span
              className={`mt-1 text-[9px] font-semibold uppercase tracking-[0.14em] ${subColor}`}
            >
              {subtitle}
            </span>
          )}
        </div>
      )}
    </div>
  );
}
