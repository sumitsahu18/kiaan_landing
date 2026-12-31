"use client";

import { useEffect, useState } from "react";
import { LiveDemoLeadModal } from "./LiveDemoLeadModal";

function getSoftwareName(anchor: HTMLAnchorElement): string {
  const attr = anchor.getAttribute("data-software-name")?.trim();
  if (attr) return attr;

  if (typeof document !== "undefined" && document.title) {
    const cleaned = document.title.split("|")[0].split("—")[0].trim();
    if (cleaned) return cleaned;
  }
  return "Kiaan Technology Software";
}

export function LiveDemoLeadProvider() {
  const [demoModal, setDemoModal] = useState<{
    url: string;
    name: string;
  } | null>(null);

  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;

      const anchor = target.closest("a");
      if (!anchor) return;

      const href = anchor.getAttribute("href");
      if (!href || !/^https?:\/\//i.test(href)) return;

      const text = (anchor.textContent || "").toLowerCase();
      const isDemoLink =
        text.includes("live demo") ||
        href.includes("kiaansoftwaredemo.shop") ||
        href.includes("softwaredemolive.live");

      if (!isDemoLink) return;

      e.preventDefault();
      e.stopPropagation();

      setDemoModal({
        url: href,
        name: getSoftwareName(anchor),
      });
    };

    document.addEventListener("click", handleClick, true);
    return () => document.removeEventListener("click", handleClick, true);
  }, []);

  return (
    <LiveDemoLeadModal
      open={Boolean(demoModal)}
      demoUrl={demoModal?.url ?? null}
      softwareName={demoModal?.name ?? "Kiaan Technology Software"}
      onClose={() => setDemoModal(null)}
    />
  );
}
