import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { ArrowUpRight, Compass, Layers, Tag } from "lucide-react";

type BottomNavItem = {
  id: string;
  label: string;
  href: string;
  targetIds: string[];
  kind: "link" | "cta";
};

const ITEMS: BottomNavItem[] = [
  {
    id: "process",
    label: "Process",
    href: "#how-it-works",
    targetIds: ["process", "how-it-works", "capabilities"],
    kind: "link",
  },
  {
    id: "solutions",
    label: "Solutions",
    href: "#services",
    targetIds: ["services", "integrations"],
    kind: "link",
  },
  {
    id: "offers",
    label: "Offers",
    href: "#pricing",
    targetIds: ["pricing", "compare"],
    kind: "link",
  },
  {
    id: "audit",
    label: "Free Audit",
    href: "#contact",
    targetIds: ["contact", "cta"],
    kind: "cta",
  },
];

const getIcon = (id: string) => {
  if (id === "process") return Compass;
  if (id === "solutions") return Layers;
  if (id === "offers") return Tag;
  return ArrowUpRight;
};

export default function MobileBottomNav() {
  const reduce = useReducedMotion();
  const [activeId, setActiveId] = useState<string>("");

  useEffect(() => {
    const sections = ITEMS.flatMap((item) =>
      item.targetIds
        .map((id) => ({ id, navId: item.id, el: document.getElementById(id) }))
        .filter((entry): entry is { id: string; navId: string; el: HTMLElement } => Boolean(entry.el)),
    );
    if (!sections.length) return;

    const visibleMap = new Map<string, number>();

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const match = sections.find((s) => s.el === entry.target);
          if (!match) continue;
          if (entry.isIntersecting) {
            visibleMap.set(match.navId, Math.max(visibleMap.get(match.navId) ?? 0, entry.intersectionRatio));
          } else {
            visibleMap.delete(match.navId);
          }
        }
        let bestId = "";
        let bestRatio = 0;
        for (const [navId, ratio] of visibleMap.entries()) {
          if (ratio > bestRatio) {
            bestRatio = ratio;
            bestId = navId;
          }
        }
        if (bestId) setActiveId(bestId);
      },
      {
        rootMargin: "-25% 0px -45% 0px",
        threshold: [0.1, 0.25, 0.5],
      },
    );

    for (const section of sections) observer.observe(section.el);
    return () => observer.disconnect();
  }, []);

  return (
    <nav
      aria-label="Quick mobile navigation"
      className="fixed inset-x-0 bottom-0 z-40 px-3 pb-[max(0.6rem,env(safe-area-inset-bottom))] pt-2 lg:hidden"
    >
      <div className="mx-auto flex max-w-[26rem] items-center justify-between gap-1 rounded-full border border-border/90 bg-background/92 p-1.5 shadow-[0_18px_48px_-16px_rgba(13,13,12,0.28)] backdrop-blur-xl">
        {ITEMS.map((item) => {
          const Icon = getIcon(item.id);
          const isActive = activeId === item.id;
          const isCta = item.kind === "cta";

          if (isCta) {
            return (
              <a
                key={item.id}
                href={item.href}
                onClick={() => setActiveId(item.id)}
                className="inline-flex min-h-[2.65rem] shrink-0 items-center justify-center gap-1.5 rounded-full bg-primary px-3.5 text-[0.75rem] font-medium leading-none text-primary-foreground transition-transform active:scale-95"
              >
                <span className="whitespace-nowrap">{item.label}</span>
                <Icon aria-hidden="true" size={13} strokeWidth={2.2} />
              </a>
            );
          }

          return (
            <a
              key={item.id}
              href={item.href}
              aria-current={isActive ? "location" : undefined}
              onClick={() => setActiveId(item.id)}
              className={`relative flex min-h-[2.65rem] min-w-0 flex-1 flex-col items-center justify-center gap-0.5 rounded-full px-2 text-[0.6875rem] font-medium leading-none transition-colors active:scale-95 ${
                isActive ? "text-foreground" : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId={reduce ? undefined : "mobile-bottom-nav-active"}
                  aria-hidden="true"
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute inset-0 -z-10 rounded-full bg-secondary"
                />
              )}
              <Icon
                aria-hidden="true"
                size={15}
                strokeWidth={isActive ? 2.2 : 1.75}
                className={isActive ? "text-accent" : "text-current"}
              />
              <span className="truncate">{item.label}</span>
            </a>
          );
        })}
      </div>
    </nav>
  );
}
