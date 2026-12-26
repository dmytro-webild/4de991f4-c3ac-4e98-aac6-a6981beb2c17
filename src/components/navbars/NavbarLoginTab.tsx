"use client";

import { useRef, useState } from "react";
import { AnimatePresence, animate, motion, useMotionValue, useMotionValueEvent, useReducedMotion, useScroll } from "motion/react";
import { useKitMotion } from "@/components/kit/kitMotion";
import useMenuDialog from "@/components/kit/useMenuDialog";

type NavItem = { name: string; href: string };
type Button = { text: string; href: string };

type NavbarLoginTabProps = {
  brand?: string;
  logoSrc?: string;
  navItems?: NavItem[];
  primaryButton?: Button;
  secondaryButton?: Button;
  loginButton?: Button;
  menuText?: string;
  closeText?: string;
};

const DEFAULT_ITEMS: NavItem[] = [
  { name: "Features", href: "#how-it-works" },
  { name: "Use cases", href: "#services" },
  { name: "Pricing", href: "#pricing" },
  { name: "Demo", href: "#contact" },
  { name: "Blog", href: "#blog" },
];

export default function NavbarLoginTab({
  brand = "Veyra",
  logoSrc,
  navItems = DEFAULT_ITEMS,
  primaryButton = { text: "Start for free", href: "#pricing" },
  secondaryButton = { text: "Log in", href: "#" },
  loginButton,
  menuText = "Menu",
  closeText = "Close",
}: NavbarLoginTabProps) {
  const isLoginExternal = loginButton ? /^https?:\/\//i.test(loginButton.href) : false;
  const reduce = useReducedMotion();
  const { ease, base } = useKitMotion();
  const [open, setOpen] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const plateRef = useRef<HTMLDivElement>(null);
  const hidden = useRef(false);
  const y = useMotionValue("0%");
  const { scrollY } = useScroll();
  useMenuDialog(open, panelRef, () => setOpen(false));

  useMotionValueEvent(scrollY, "change", (now) => {
    const prev = scrollY.getPrevious() ?? 0;
    if (plateRef.current) plateRef.current.dataset.solid = now > 40 ? "true" : "false";
    const hide = now > 120 && now > prev;
    if (hide === hidden.current || reduce) return;
    hidden.current = hide;
    animate(y, hide ? "-100%" : "0%", { duration: base * 0.7, ease });
  });

  const mark = (
    <span aria-hidden="true" className="relative flex size-6 shrink-0 items-center justify-center rounded-[0.4rem] bg-foreground text-background">
      <svg viewBox="0 0 16 16" className="size-3.5 fill-none stroke-current" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3.5 12V4l9 8V4" />
      </svg>
      <span className="absolute -right-0.5 -top-0.5 size-1.5 rounded-full bg-accent" />
    </span>
  );

  return (
    <>
      <motion.nav aria-label="Main" style={{ y }} className="fixed inset-x-0 top-0 z-50">
        <div
          ref={plateRef}
          data-solid="false"
          className="border-b border-transparent transition-[background-color,border-color,backdrop-filter] duration-500 data-[solid=true]:border-border/80 data-[solid=true]:bg-background/80 data-[solid=true]:backdrop-blur-xl"
        >
          <motion.div
            initial={reduce ? false : { opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: base, ease, delay: 0.1 }}
            className="mx-auto flex h-[4.25rem] w-[var(--container)] items-center justify-between gap-4"
          >
            <a href="#" aria-label={brand} className="flex shrink-0 items-center gap-2.5 text-foreground">
              {logoSrc ? (
                <img
                  src={logoSrc}
                  alt={`${brand} logo`}
                  loading="eager"
                  decoding="async"
                  className="size-8 shrink-0 rounded-[0.5rem] bg-black object-contain ring-1 ring-foreground/10"
                />
              ) : (
                mark
              )}
              <p className="font-heading text-[length:1.05rem] font-medium leading-none tracking-[-0.03em]">{brand}</p>
            </a>

            <ul className="hidden items-center gap-1 lg:flex">
              {navItems.map((item, i) => (
                <li key={`${i}-${item.href}`}>
                  <a
                    href={item.href}
                    className="whitespace-nowrap rounded-full px-3 py-2 text-[length:var(--text-small)] font-normal text-foreground/70 transition-colors duration-200 hover:bg-foreground/[0.045] hover:text-foreground xl:px-3.5"
                  >
                    {item.name}
                  </a>
                </li>
              ))}
            </ul>

            <div className="flex shrink-0 items-center gap-2">
              {secondaryButton && (
                <a href={secondaryButton.href} className="hidden whitespace-nowrap px-3 py-2 text-[length:var(--text-small)] font-medium text-foreground/75 transition-colors hover:text-foreground xl:inline-flex">
                  <p>{secondaryButton.text}</p>
                </a>
              )}
              {loginButton && (
                <a
                  href={loginButton.href}
                  target={isLoginExternal ? "_blank" : undefined}
                  rel={isLoginExternal ? "noopener noreferrer" : undefined}
                  className="btn-secondary hidden min-h-[2.35rem] px-4 text-[length:0.8125rem] lg:inline-flex"
                >
                  <p>{loginButton.text}</p>
                </a>
              )}
              {primaryButton && (
                <a href={primaryButton.href} aria-label={primaryButton.text} className="btn-primary hidden min-h-[2.35rem] px-4 text-[length:0.8125rem] lg:inline-flex">
                  <p>Free Audit</p>
                </a>
              )}
              <button
                type="button"
                aria-expanded={open}
                aria-label={open ? closeText : menuText}
                onClick={() => setOpen((value) => !value)}
                className="flex size-10 flex-col items-center justify-center gap-[0.3rem] rounded-full border border-border bg-card/80 text-foreground backdrop-blur-md lg:hidden"
              >
                <div aria-hidden="true" className={`h-px w-4 bg-current transition-transform duration-300 ${open ? "translate-y-[0.19rem] rotate-45" : ""}`} />
                <div aria-hidden="true" className={`h-px w-4 bg-current transition-transform duration-300 ${open ? "-translate-y-[0.19rem] -rotate-45" : ""}`} />
              </button>
            </div>
          </motion.div>
        </div>
      </motion.nav>

      <AnimatePresence>
        {open && (
          <motion.div
            key="sheet"
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-label={menuText}
            initial={reduce ? { opacity: 0 } : { y: "-100%" }}
            animate={reduce ? { opacity: 1 } : { y: "0%" }}
            exit={reduce ? { opacity: 0 } : { y: "-100%" }}
            transition={{ duration: base, ease }}
            className="fixed inset-x-0 top-0 z-[45] flex max-h-svh flex-col overflow-y-auto border-b border-border bg-background px-[var(--gutter)] pb-6 pt-[6rem] lg:hidden"
          >
            <ul className="flex flex-col">
              {navItems.map((item, i) => (
                <li key={`${i}-${item.href}`} className="overflow-hidden pb-[0.15em] -mb-[0.15em]">
                  <motion.a
                    href={item.href}
                    onClick={() => setOpen(false)}
                    initial={reduce ? false : { y: "110%" }}
                    animate={{ y: "0%" }}
                    transition={{ duration: base, ease, delay: 0.15 + i * 0.05 }}
                    className="block py-2 text-[length:var(--text-h2)] font-medium leading-[1.15] tracking-[-0.03em] text-foreground [overflow-wrap:anywhere]"
                  >
                    {item.name}
                  </motion.a>
                </li>
              ))}
            </ul>
            {(primaryButton || loginButton || secondaryButton) && (
              <motion.div
                initial={reduce ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: base, ease, delay: 0.25 + navItems.length * 0.05 }}
                className="mt-8 grid gap-2"
              >
                {primaryButton && (
                  <a href={primaryButton.href} onClick={() => setOpen(false)} className="btn-primary w-full">
                    <p>{primaryButton.text}</p>
                  </a>
                )}
                {loginButton && (
                  <a
                    href={loginButton.href}
                    target={isLoginExternal ? "_blank" : undefined}
                    rel={isLoginExternal ? "noopener noreferrer" : undefined}
                    onClick={() => setOpen(false)}
                    className="btn-secondary w-full"
                  >
                    <p>{loginButton.text}</p>
                  </a>
                )}
                {secondaryButton && (
                  <a href={secondaryButton.href} onClick={() => setOpen(false)} className="btn-secondary w-full">
                    <p>{secondaryButton.text}</p>
                  </a>
                )}
              </motion.div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
