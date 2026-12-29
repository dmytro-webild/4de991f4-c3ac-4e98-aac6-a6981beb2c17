import { useCallback, useMemo } from "react";
import { motion, useReducedMotion } from "motion/react";
import { ArrowRight, CalendarCheck2, Check, Clock, MessageSquareText, Sparkle } from "lucide-react";
import { useKitMotion } from "@/components/kit/kitMotion";
import LaptopScroll from "@/components/showcase/LaptopScroll";
import TypewriterText from "@/components/showcase/TypewriterText";

type Button = { text: string; href: string };

type HeroKeynoteShowcaseProps = {
  brand?: string;
  logoSrc?: string;
  tag?: string;
  title?: string;
  mutedTitle?: string;
  description?: string;
  primaryButton?: Button;
  secondaryButton?: Button;
  introDelay?: number;
  className?: string;
};

const NAV_LINKS = ["How It Works", "Solutions", "Offers", "About", "FAQ"];

const drawRoundRect = (
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
) => {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
};

const wrapLines = (ctx: CanvasRenderingContext2D, text: string, maxWidth: number): string[] => {
  const words = text.split(/\s+/).filter(Boolean);
  const lines: string[] = [];
  let line = "";
  for (const word of words) {
    const test = line ? `${line} ${word}` : word;
    if (ctx.measureText(test).width > maxWidth && line) {
      lines.push(line);
      line = word;
    } else {
      line = test;
    }
  }
  if (line) lines.push(line);
  return lines;
};

const readToken = (styles: CSSStyleDeclaration, name: string, fallback: string) =>
  styles.getPropertyValue(name).trim() || fallback;

const cleanWord = (word: string) => word.toLowerCase().replace(/[.,!?;:]+$/, "");

const splitTrailingPunct = (word: string): [string, string] => {
  const match = word.match(/^(.+?)([.,!?;:]*)$/);
  return match ? [match[1], match[2]] : [word, ""];
};

export default function HeroKeynoteShowcase({
  brand = "NuvaLuxe Collective",
  logoSrc,
  tag = "AI Marketing & Sales Systems",
  title = "Give every inquiry a clear path",
  mutedTitle = "to a booked appointment.",
  description = "NuvaLuxe Collective builds websites and AI follow-up systems that capture inquiries, respond after hours, and help your team book appointments.",
  primaryButton = { text: "Request My Free Digital Presence Audit", href: "#contact" },
  secondaryButton = { text: "See How It Works", href: "#how-it-works" },
  introDelay = 0,
  className = "",
}: HeroKeynoteShowcaseProps) {
  const reduce = useReducedMotion();
  const { ease, base } = useKitMotion();

  const { headlineBefore, headlineWords, headlineAfter, headlineWordClassName } = useMemo(() => {
    const trimmedTitle = title.trim();
    const trimmedMuted = mutedTitle?.trim() ?? "";

    const titleTokens = trimmedTitle.split(/\s+/).filter(Boolean);
    const mutedClean = trimmedMuted.split(/\s+/).filter(Boolean).map(cleanWord);
    const matchStart = mutedClean.length
      ? titleTokens.findIndex((_, i) =>
          mutedClean.every(
            (target, j) => titleTokens[i + j] !== undefined && cleanWord(titleTokens[i + j]) === target,
          ),
        )
      : -1;

    let mainText = trimmedTitle;
    let afterText = "";
    let muteTypedWord = false;

    if (trimmedMuted) {
      if (matchStart >= 0) {
        const matchEnd = matchStart + mutedClean.length;
        if (matchEnd === titleTokens.length && matchStart > 0) {
          mainText = titleTokens.slice(0, matchStart).join(" ");
          afterText = titleTokens.slice(matchStart).join(" ");
        } else if (matchEnd === titleTokens.length) {
          mainText = trimmedTitle;
          muteTypedWord = true;
        }
      } else {
        afterText = trimmedMuted;
      }
    }

    const parts = mainText.split(/\s+/).filter(Boolean);
    const rawLast = parts.pop() ?? "";
    const [lastBase, trailingPunct] = splitTrailingPunct(rawLast);
    const before = parts.join(" ");
    const shouldCycle = /^give every inquiry a clear path\.?$/i.test(mainText);
    const siteWords = ["reply", "handoff", "booking"].filter(
      (word) => word.toLowerCase() !== lastBase.toLowerCase(),
    );
    return {
      headlineBefore: before,
      headlineWords: shouldCycle
        ? [lastBase, ...siteWords].map((word) => `${word}${trailingPunct}`)
        : rawLast
          ? [rawLast]
          : [],
      headlineAfter: afterText || undefined,
      headlineWordClassName: muteTypedWord ? "text-muted-foreground" : undefined,
    };
  }, [title, mutedTitle]);

  const rise = (index: number) => ({
    initial: reduce ? false : { opacity: 0, y: 14 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: base * 0.9, ease, delay: introDelay + 0.12 + index * 0.06 },
  });

  const renderScreenCanvas = useCallback(
    (ctx: CanvasRenderingContext2D, w: number, h: number, onReady?: () => void) => {
      const styles = getComputedStyle(document.documentElement);
      const bg = readToken(styles, "--background", "#fbfaf8");
      const fg = readToken(styles, "--foreground", "#0d0d0c");
      const card = readToken(styles, "--card", "#f2f1ed");
      const mutedFg = readToken(styles, "--muted-foreground", "#66665f");
      const border = readToken(styles, "--border", "#e2e0d9");
      const accent = readToken(styles, "--accent", "#c9a227");
      const accentFg = readToken(styles, "--accent-foreground", "#0d0d0c");
      const deep = readToken(styles, "--deep", "#0b0b0a");
      const secondary = readToken(styles, "--secondary", "#eceae4");

      const headingFont = `"Inter Tight", "Helvetica Neue", Helvetica, Arial, sans-serif`;
      const bodyFont = `"Inter", "Helvetica Neue", Helvetica, Arial, sans-serif`;

      const paintBase = (logoImg?: HTMLImageElement) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = bg;
        ctx.fillRect(0, 0, w, h);

        // Mini navbar
        ctx.fillStyle = border;
        ctx.fillRect(0, 68, w, 1);

        // Brand tile + optional CORS-safe logo image
        drawRoundRect(ctx, 56, 18, 32, 32, 8);
        ctx.fillStyle = "#000000";
        ctx.fill();
        if (logoImg) {
          ctx.save();
          drawRoundRect(ctx, 56, 18, 32, 32, 8);
          ctx.clip();
          ctx.drawImage(logoImg, 56, 18, 32, 32);
          ctx.restore();
        }
        ctx.font = `500 17px ${headingFont}`;
        ctx.fillStyle = fg;
        ctx.textBaseline = "middle";
        ctx.fillText(brand, 98, 34);

        // Nav links
        ctx.font = `400 13.5px ${bodyFont}`;
        ctx.fillStyle = "rgba(13,13,12,0.72)";
        let navX = 435;
        for (const item of NAV_LINKS) {
          ctx.fillText(item, navX, 34);
          navX += ctx.measureText(item).width + 32;
        }

        // Right nav buttons
        ctx.font = `500 13px ${bodyFont}`;
        ctx.fillStyle = fg;
        ctx.fillText(secondaryButton.text, 945, 34);
        drawRoundRect(ctx, 1086, 16, 102, 36, 18);
        ctx.fillStyle = fg;
        ctx.fill();
        ctx.fillStyle = bg;
        ctx.textAlign = "center";
        ctx.fillText("Free Audit", 1137, 34);
        ctx.textAlign = "left";

        // Left column: eyebrow pill
        ctx.font = `500 12.5px ${bodyFont}`;
        const tagW = ctx.measureText(tag).width + 50;
        drawRoundRect(ctx, 56, 146, tagW, 30, 15);
        ctx.fillStyle = card;
        ctx.fill();
        ctx.strokeStyle = border;
        ctx.lineWidth = 1;
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(73, 161, 7, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(201,162,39,0.18)";
        ctx.fill();
        ctx.beginPath();
        ctx.arc(73, 161, 3, 0, Math.PI * 2);
        ctx.fillStyle = accent;
        ctx.fill();

        ctx.fillStyle = fg;
        ctx.fillText(tag, 88, 161);

        // Left column: headline
        ctx.font = `500 54px ${headingFont}`;
        ctx.textBaseline = "top";
        const mainLines = wrapLines(ctx, title, 510);
        let textY = 200;
        ctx.fillStyle = fg;
        for (const line of mainLines) {
          ctx.fillText(line, 56, textY);
          textY += 57;
        }
        if (mutedTitle) {
          const mutedLines = wrapLines(ctx, mutedTitle, 510);
          ctx.fillStyle = mutedFg;
          for (const line of mutedLines) {
            ctx.fillText(line, 56, textY);
            textY += 57;
          }
        }

        // Left column: description
        ctx.font = `400 16.5px ${bodyFont}`;
        ctx.fillStyle = mutedFg;
        let descY = textY + 18;
        for (const line of wrapLines(ctx, description, 480)) {
          ctx.fillText(line, 56, descY);
          descY += 26;
        }

        // Left column: CTAs
        const btnY = descY + 24;
        ctx.font = `500 13.5px ${bodyFont}`;
        const pW = ctx.measureText(primaryButton.text).width + 58;
        drawRoundRect(ctx, 56, btnY, pW, 44, 22);
        ctx.fillStyle = fg;
        ctx.fill();
        ctx.fillStyle = bg;
        ctx.textBaseline = "middle";
        ctx.fillText(primaryButton.text, 78, btnY + 22);
        ctx.fillText("→", 56 + pW - 28, btnY + 22);

        const sW = ctx.measureText(secondaryButton.text).width + 44;
        const inlineX = 56 + pW + 12;
        const sX = inlineX + sW < 596 ? inlineX : 56;
        const sY = inlineX + sW < 596 ? btnY : btnY + 56;
        drawRoundRect(ctx, sX, sY, sW, 44, 22);
        ctx.fillStyle = secondary;
        ctx.fill();
        ctx.strokeStyle = border;
        ctx.stroke();
        ctx.fillStyle = fg;
        ctx.fillText(secondaryButton.text, sX + 22, sY + 22);

        // Trust strip
        const trustY = Math.min(sY + 72, 710);
        ctx.fillStyle = border;
        ctx.fillRect(56, trustY, 500, 1);
        ctx.beginPath();
        ctx.arc(62, trustY + 24, 3.2, 0, Math.PI * 2);
        ctx.fillStyle = accent;
        ctx.fill();
        ctx.font = `400 12.5px ${bodyFont}`;
        ctx.fillStyle = mutedFg;
        ctx.fillText("Replies in seconds after hours", 74, trustY + 24);
        ctx.beginPath();
        ctx.arc(286, trustY + 24, 3.2, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(13,13,12,0.4)";
        ctx.fill();
        ctx.fillText("Direct CRM & calendar sync", 298, trustY + 24);

        // Right column: obsidian product stage
        const stageX = 636;
        const stageY = 128;
        const stageW = 552;
        const stageH = 588;
        drawRoundRect(ctx, stageX, stageY, stageW, stageH, 28);
        ctx.fillStyle = deep;
        ctx.fill();
        ctx.strokeStyle = "rgba(13,13,12,0.12)";
        ctx.stroke();

        // Warm gold glow inside stage
        ctx.save();
        drawRoundRect(ctx, stageX, stageY, stageW, stageH, 28);
        ctx.clip();
        const glow = ctx.createRadialGradient(
          stageX + stageW * 0.85,
          stageY + stageH * 0.14,
          10,
          stageX + stageW * 0.85,
          stageY + stageH * 0.14,
          290,
        );
        glow.addColorStop(0, "rgba(201,162,39,0.28)");
        glow.addColorStop(1, "rgba(201,162,39,0)");
        ctx.fillStyle = glow;
        ctx.fillRect(stageX, stageY, stageW, stageH);

        const glow2 = ctx.createRadialGradient(
          stageX + stageW * 0.18,
          stageY + stageH * 0.88,
          10,
          stageX + stageW * 0.18,
          stageY + stageH * 0.88,
          260,
        );
        glow2.addColorStop(0, "rgba(201,162,39,0.16)");
        glow2.addColorStop(1, "rgba(201,162,39,0)");
        ctx.fillStyle = glow2;
        ctx.fillRect(stageX, stageY, stageW, stageH);
        ctx.restore();

        // Stage header
        ctx.beginPath();
        ctx.arc(stageX + 46, stageY + 50, 4.5, 0, Math.PI * 2);
        ctx.fillStyle = accent;
        ctx.fill();
        ctx.font = `500 13px ${bodyFont}`;
        ctx.fillStyle = "rgba(255,255,255,0.92)";
        ctx.fillText("Live inquiry flow", stageX + 60, stageY + 50);
        ctx.fillStyle = "rgba(255,255,255,0.65)";
        ctx.textAlign = "right";
        ctx.fillText("8:47 PM", stageX + stageW - 42, stageY + 50);
        ctx.textAlign = "left";

        // Card 1: Incoming inquiry
        const c1X = stageX + 38;
        const c1Y = stageY + 80;
        const c1W = stageW - 76;
        drawRoundRect(ctx, c1X, c1Y, c1W, 134, 18);
        ctx.fillStyle = "rgba(255,255,255,0.06)";
        ctx.fill();
        ctx.strokeStyle = "rgba(255,255,255,0.12)";
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(c1X + 36, c1Y + 38, 15, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(255,255,255,0.1)";
        ctx.fill();
        ctx.font = `500 14px ${bodyFont}`;
        ctx.fillStyle = "#ffffff";
        ctx.fillText("New web inquiry", c1X + 62, c1Y + 31);
        ctx.font = `400 11.5px ${bodyFont}`;
        ctx.fillStyle = "rgba(255,255,255,0.58)";
        ctx.fillText("Estimate request · After hours", c1X + 62, c1Y + 48);

        drawRoundRect(ctx, c1X + c1W - 86, c1Y + 26, 66, 22, 11);
        ctx.fillStyle = "rgba(255,255,255,0.06)";
        ctx.fill();
        ctx.strokeStyle = "rgba(255,255,255,0.12)";
        ctx.stroke();
        ctx.font = `400 11px ${bodyFont}`;
        ctx.fillStyle = "rgba(255,255,255,0.72)";
        ctx.textAlign = "center";
        ctx.fillText("8:47 PM", c1X + c1W - 53, c1Y + 37);
        ctx.textAlign = "left";

        ctx.font = `400 14px ${bodyFont}`;
        ctx.fillStyle = "rgba(255,255,255,0.88)";
        ctx.textBaseline = "top";
        let qY = c1Y + 72;
        for (const line of wrapLines(
          ctx,
          "“Hi, looking for a consultation on Oakridge Dr. Do you have availability this week?”",
          c1W - 44,
        )) {
          ctx.fillText(line, c1X + 22, qY);
          qY += 22;
        }

        // Card 2: AI reply
        const c2X = c1X + 28;
        const c2Y = c1Y + 154;
        const c2W = c1W - 28;
        drawRoundRect(ctx, c2X, c2Y, c2W, 132, 18);
        ctx.fillStyle = "rgba(255,255,255,0.11)";
        ctx.fill();
        ctx.strokeStyle = "rgba(255,255,255,0.16)";
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(c2X + 34, c2Y + 34, 13, 0, Math.PI * 2);
        ctx.fillStyle = accent;
        ctx.fill();
        ctx.font = `500 13.5px ${bodyFont}`;
        ctx.fillStyle = "#ffffff";
        ctx.textBaseline = "middle";
        ctx.fillText("NuvaLuxe AI reply", c2X + 56, c2Y + 34);
        ctx.font = `500 11.5px ${bodyFont}`;
        ctx.fillStyle = accent;
        ctx.textAlign = "right";
        ctx.fillText("18 sec later", c2X + c2W - 22, c2Y + 34);
        ctx.textAlign = "left";

        ctx.font = `400 14px ${bodyFont}`;
        ctx.fillStyle = "rgba(255,255,255,0.92)";
        ctx.textBaseline = "top";
        let rY = c2Y + 62;
        for (const line of wrapLines(
          ctx,
          "“Received — happy to help. I have Thursday at 10:30 AM or Friday at 2:00 PM open. Which works best?”",
          c2W - 44,
        )) {
          ctx.fillText(line, c2X + 22, rY);
          rY += 22;
        }

        // Card 3: Booking confirmed climax
        const c3Y = c2Y + 154;
        drawRoundRect(ctx, c1X, c3Y, c1W, 146, 20);
        ctx.fillStyle = "#121210";
        ctx.fill();
        ctx.strokeStyle = "rgba(201,162,39,0.55)";
        ctx.lineWidth = 1.5;
        ctx.stroke();
        ctx.lineWidth = 1;

        ctx.beginPath();
        ctx.arc(c1X + 44, c3Y + 48, 22, 0, Math.PI * 2);
        ctx.fillStyle = accent;
        ctx.fill();
        ctx.font = `600 16px ${bodyFont}`;
        ctx.fillStyle = accentFg;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText("✓", c1X + 44, c3Y + 49);
        ctx.textAlign = "left";

        ctx.font = `500 12px ${bodyFont}`;
        ctx.fillStyle = accent;
        ctx.fillText("BOOKING CONFIRMED", c1X + 80, c3Y + 36);
        ctx.font = `500 26px ${headingFont}`;
        ctx.fillStyle = "#ffffff";
        ctx.fillText("Thu, 10:30 AM", c1X + 80, c3Y + 60);

        ctx.fillStyle = "rgba(255,255,255,0.1)";
        ctx.fillRect(c1X + 22, c3Y + 98, c1W - 44, 1);

        ctx.font = `400 12.5px ${bodyFont}`;
        ctx.fillStyle = "rgba(255,255,255,0.72)";
        ctx.fillText("Synced to CRM & team calendar", c1X + 22, c3Y + 122);
        ctx.fillStyle = "rgba(255,255,255,0.92)";
        ctx.textAlign = "right";
        ctx.fillText("8:49 PM · 2 min total", c1X + c1W - 22, c3Y + 122);
        ctx.textAlign = "left";
      };

      paintBase();

      let cancelled = false;
      if (logoSrc) {
        const img = new Image();
        img.crossOrigin = "anonymous";
        img.onload = () => {
          if (cancelled) return;
          try {
            const probe = document.createElement("canvas");
            probe.width = 4;
            probe.height = 4;
            const pctx = probe.getContext("2d");
            if (pctx) {
              pctx.drawImage(img, 0, 0, 4, 4);
              pctx.getImageData(0, 0, 1, 1);
            }
            paintBase(img);
            onReady?.();
          } catch {
            // Keep base canvas untainted if cross-origin read is blocked; DOM screen overlay renders the real image.
          }
        };
        img.src = logoSrc;
      }

      return () => {
        cancelled = true;
      };
    },
    [brand, description, logoSrc, mutedTitle, primaryButton.text, secondaryButton.text, tag, title],
  );

  const headerContent = (
    <div className="mx-auto flex max-w-[60rem] flex-col items-center">
      {tag && (
        <motion.div
          {...rise(0)}
          className="inline-flex items-center gap-2 rounded-full border border-border bg-card/85 px-3.5 py-1.5 text-foreground/85 backdrop-blur-sm"
        >
          <span className="flex size-4 items-center justify-center rounded-full bg-accent/15 text-accent">
            <Sparkle aria-hidden="true" size={10} fill="currentColor" />
          </span>
          <p className="text-[length:var(--text-label)] font-medium tracking-[0.02em] leading-none">{tag}</p>
        </motion.div>
      )}

      <TypewriterText
        as="h1"
        before={headlineBefore}
        words={headlineWords}
        after={headlineAfter}
        wordClassName={headlineWordClassName}
        afterClassName="text-muted-foreground md:block"
        speed={8}
        pause={2200}
        className="mt-4 max-w-[24ch] text-balance text-center text-[length:var(--text-h1)] font-medium leading-[1.04] tracking-[-0.045em] text-foreground md:max-w-none"
      />

      {description && (
        <motion.p
          {...rise(2)}
          className="mt-4 max-w-[38rem] text-balance text-[length:var(--text-body)] leading-[1.55] text-muted-foreground sm:text-[length:var(--text-body-lg)]"
        >
          {description}
        </motion.p>
      )}

      {(primaryButton || secondaryButton) && (
        <motion.div {...rise(3)} className="mt-6 flex flex-wrap items-center justify-center gap-2.5 sm:gap-3">
          {primaryButton && (
            <a href={primaryButton.href} className="btn-primary group">
              <p>{primaryButton.text}</p>
              <ArrowRight
                aria-hidden="true"
                size={15}
                className="transition-transform duration-300 group-hover:translate-x-0.5"
              />
            </a>
          )}
          {secondaryButton && (
            <a href={secondaryButton.href} className="btn-secondary">
              <p>{secondaryButton.text}</p>
            </a>
          )}
        </motion.div>
      )}

      <motion.div
        {...rise(4)}
        className="mt-4 flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-[length:var(--text-label)] text-muted-foreground"
      >
        <span className="inline-flex items-center gap-1.5">
          <Check aria-hidden="true" size={12} className="text-accent" strokeWidth={2.5} />
          No long-term contracts
        </span>
        <span className="inline-flex items-center gap-1.5">
          <Check aria-hidden="true" size={12} className="text-accent" strokeWidth={2.5} />
          Free audit roadmap
        </span>
        <span className="inline-flex items-center gap-1.5">
          <Check aria-hidden="true" size={12} className="text-accent" strokeWidth={2.5} />
          Live in days, not months
        </span>
      </motion.div>
    </div>
  );

  const screenContent = (
    <div className="flex h-full w-full flex-col bg-background text-foreground">
      {/* Embedded Site Navbar */}
      <div className="flex h-[68px] shrink-0 items-center justify-between border-b border-border/90 px-14">
        <div className="flex items-center gap-2.5">
          {logoSrc ? (
            <img
              src={logoSrc}
              alt={`${brand} logo`}
              draggable={false}
              className="size-8 shrink-0 rounded-[8px] bg-black object-contain ring-1 ring-foreground/10"
            />
          ) : (
            <span className="size-8 shrink-0 rounded-[8px] bg-foreground" />
          )}
          <p className="font-heading text-[17px] font-medium leading-none tracking-[-0.03em] text-foreground">
            {brand}
          </p>
        </div>

        <div className="flex items-center gap-7 text-[13.5px] text-foreground/70">
          {NAV_LINKS.map((item) => (
            <span key={item}>{item}</span>
          ))}
        </div>

        <div className="flex items-center gap-4">
          {secondaryButton && (
            <a href={secondaryButton.href} className="text-[13px] font-medium text-foreground/75 transition-colors hover:text-foreground">
              {secondaryButton.text}
            </a>
          )}
          {primaryButton && (
            <a
              href={primaryButton.href}
              className="inline-flex h-9 items-center justify-center rounded-full bg-primary px-4 text-[13px] font-medium text-primary-foreground transition-opacity hover:opacity-90"
            >
              Free Audit
            </a>
          )}
        </div>
      </div>

      {/* Embedded Site Hero Body */}
      <div className="grid flex-1 grid-cols-12 items-center gap-10 px-14">
        <div className="col-span-6 flex flex-col items-start pr-4">
          <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3.5 py-1.5 text-foreground/85">
            <span className="flex size-4 items-center justify-center rounded-full bg-accent/15 text-accent">
              <Sparkle aria-hidden="true" size={10} fill="currentColor" />
            </span>
            <p className="text-[12.5px] font-medium leading-none tracking-[0.02em]">{tag}</p>
          </div>

          <h2 className="mt-5 max-w-[14ch] font-heading text-[54px] font-medium leading-[1.04] tracking-[-0.045em] text-foreground">
            {title}{" "}
            {mutedTitle && <span className="text-muted-foreground">{mutedTitle}</span>}
          </h2>

          {description && (
            <p className="mt-5 max-w-[30rem] text-[16.5px] leading-[1.55] text-muted-foreground">
              {description}
            </p>
          )}

          {(primaryButton || secondaryButton) && (
            <div className="mt-6 flex flex-wrap items-center gap-3">
              {primaryButton && (
                <a href={primaryButton.href} className="btn-primary group h-11 min-h-0 px-5 text-[13.5px]">
                  <span>{primaryButton.text}</span>
                  <ArrowRight
                    aria-hidden="true"
                    size={14}
                    className="transition-transform duration-300 group-hover:translate-x-0.5"
                  />
                </a>
              )}
              {secondaryButton && (
                <a href={secondaryButton.href} className="btn-secondary h-11 min-h-0 px-5 text-[13.5px]">
                  <span>{secondaryButton.text}</span>
                </a>
              )}
            </div>
          )}

          <div className="mt-9 flex items-center gap-6 border-t border-border/90 pt-5 text-[12.5px] text-muted-foreground">
            <div className="flex items-center gap-2">
              <span className="size-1.5 rounded-full bg-accent" aria-hidden="true" />
              <p>Replies in seconds after hours</p>
            </div>
            <div className="flex items-center gap-2">
              <span className="size-1.5 rounded-full bg-foreground/40" aria-hidden="true" />
              <p>Direct CRM &amp; calendar sync</p>
            </div>
          </div>
        </div>

        {/* Dark Obsidian Live Inquiry Stage */}
        <div className="col-span-6">
          <div className="relative overflow-hidden rounded-[28px] border border-foreground/10 bg-deep p-9 text-white shadow-[0_32px_80px_-24px_rgba(13,13,12,0.34)]">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-16 -top-16 size-64 rounded-full bg-accent/22 blur-3xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-20 -left-16 size-64 rounded-full bg-accent/12 blur-3xl"
            />

            <div className="relative z-10 flex flex-col gap-4">
              <div className="flex items-center justify-between px-1 text-[13px] text-white/70">
                <div className="flex items-center gap-2">
                  <span className="relative flex size-2">
                    <span className="absolute inline-flex size-full animate-ping rounded-full bg-accent opacity-75" />
                    <span className="relative inline-flex size-2 rounded-full bg-accent" />
                  </span>
                  <p className="font-medium tracking-[0.02em] text-white/90">Live inquiry flow</p>
                </div>
                <p className="tabular-nums text-white/65">8:47 PM</p>
              </div>

              {/* Stage 1: Incoming Inquiry */}
              <div className="rounded-[18px] border border-white/12 bg-white/[0.06] p-5 text-white backdrop-blur-xl">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span className="flex size-8 items-center justify-center rounded-full bg-white/10 text-white/90">
                      <MessageSquareText aria-hidden="true" size={15} />
                    </span>
                    <div>
                      <p className="text-[14px] font-medium leading-tight text-white">New web inquiry</p>
                      <p className="text-[11.5px] text-white/55">Estimate request · After hours</p>
                    </div>
                  </div>
                  <span className="rounded-full border border-white/12 bg-white/[0.06] px-2.5 py-0.5 text-[11px] tabular-nums text-white/70">
                    8:47 PM
                  </span>
                </div>
                <p className="mt-3 text-[14px] leading-[1.45] text-white/88">
                  “Hi, looking for a consultation on Oakridge Dr. Do you have availability this week?”
                </p>
              </div>

              {/* Stage 2: Instant AI Reply */}
              <div className="ml-7 rounded-[18px] border border-white/15 bg-white/[0.11] p-5 text-white backdrop-blur-xl">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <span className="flex size-6 items-center justify-center rounded-full bg-accent text-accent-foreground">
                      <Clock aria-hidden="true" size={12} />
                    </span>
                    <p className="text-[13.5px] font-medium text-white">NuvaLuxe AI reply</p>
                  </div>
                  <span className="text-[11.5px] tabular-nums text-accent">18 sec later</span>
                </div>
                <p className="mt-2.5 text-[14px] leading-[1.45] text-white/92">
                  “Received — happy to help. I have Thursday at 10:30 AM or Friday at 2:00 PM open. Which works best?”
                </p>
              </div>

              {/* Stage 3: Booking Confirmed */}
              <div className="relative overflow-hidden rounded-[20px] border border-accent/55 bg-[#121210]/95 p-5 text-white shadow-[0_0_0_1px_rgba(201,162,39,0.22),0_20px_50px_-15px_rgba(201,162,39,0.35)]">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-12 -top-12 size-36 rounded-full bg-accent/25 blur-3xl"
                />
                <div className="relative flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3.5">
                    <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-accent text-accent-foreground">
                      <CalendarCheck2 aria-hidden="true" size={20} />
                    </span>
                    <div>
                      <p className="text-[11.5px] font-medium uppercase tracking-[0.06em] text-accent">
                        Booking confirmed
                      </p>
                      <p className="mt-0.5 font-heading text-[24px] font-medium leading-tight tracking-[-0.025em] text-white">
                        Thu, 10:30 AM
                      </p>
                    </div>
                  </div>
                  <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-white/10 text-accent">
                    <Check aria-hidden="true" size={14} strokeWidth={2.5} />
                  </span>
                </div>
                <div className="relative mt-4 flex items-center justify-between border-t border-white/10 pt-3 text-[12.5px] text-white/70">
                  <p>Synced to CRM &amp; team calendar</p>
                  <p className="tabular-nums text-white/92">8:49 PM · 2 min total</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <LaptopScroll
      headerContent={headerContent}
      screenContent={screenContent}
      renderScreenCanvas={renderScreenCanvas}
      imageAlt={`${brand} website preview`}
      className={className}
    />
  );
}
