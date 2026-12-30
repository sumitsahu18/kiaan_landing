import { BRAND } from "./siteData";

interface BrandLogoProps {
  forceLightText?: boolean;
  size?: "sm" | "md" | "lg";
}

export default function BrandLogo({
  forceLightText = false,
  size = "md",
}: BrandLogoProps) {
  const imgSize = size === "sm" ? 30 : size === "lg" ? 42 : 36;

  return (
    <span className="inline-flex items-center gap-2.5 select-none">
      <img
        src={BRAND.logoPath}
        alt="KIAAN Technology logo"
        width={imgSize}
        height={imgSize}
        className="shrink-0 object-contain drop-shadow-[0_1px_2px_rgba(14,25,41,0.2)]"
        style={{ width: imgSize, height: imgSize }}
      />
      <span className="flex items-baseline gap-1.5 leading-none">
        <span
          className={`font-extrabold tracking-tight ${
            size === "sm" ? "text-[17px]" : "text-[19px]"
          } ${forceLightText ? "text-white" : "text-[var(--hcm-text-primary)]"}`}
        >
          {BRAND.shortName}
        </span>
        <span className="text-[11px] font-bold uppercase tracking-[0.12em] px-1.5 py-0.5 rounded-md bg-[var(--hcm-accent-soft)] text-[var(--hcm-accent-400)] border border-[var(--hcm-accent-500)]/25">
          {BRAND.productTag}
        </span>
      </span>
    </span>
  );
}
