import { useRef } from "react";
import { motion, useInView, useReducedMotion, useScroll, useTransform } from "motion/react";
import { ArrowRight, Sparkle } from "lucide-react";
import { useImageReady, useKitMotion } from "@/components/kit/kitMotion";
import MutedAccentTitle from "@/components/kit/MutedAccentTitle";
import FluidPanel from "@/components/kit/FluidPanel";
import DepthTiltCard from "@/components/library/effects/DepthTiltCard";
import { MotionMedia } from "@/components/kit/Media";

type Member = {
  name: string;
  role?: string;
  imageSrc: string;
  imageAlt?: string;
  imageClassName?: string;
};

type JoinCard = { title?: string; description?: string; button?: { text: string; href: string }; imageSrc?: string; imageAlt?: string };

type TeamFluidPortraitsProps = {
  label?: string;
  title?: string;
  mutedTitle?: string;
  description?: string;
  items?: Member[];
  joinCard?: JoinCard | null;
  ariaLabel?: string;
  className?: string;
};

const photo = (id: number) => `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=800`;

const defaultItems: Member[] = [
  { name: "Sanne Bakker", role: "Co-founder, CEO", imageSrc: photo(14055666) },
  { name: "Milan Brouwer", role: "Co-founder, CTO", imageSrc: photo(36085104) },
  { name: "Lina Osei", role: "Head of Product", imageSrc: photo(7900679) },
  { name: "Tomas Berg", role: "Lead Engineer", imageSrc: photo(8801041) },
  { name: "Mara Lind", role: "Customer Success", imageSrc: photo(8727530) },
  { name: "Caleb Moore", role: "Finance Lead", imageSrc: photo(220453) },
  { name: "Ines Walker", role: "Design Lead", imageSrc: photo(5737830) },
];

const defaultJoin: JoinCard = {
  title: "Join the team",
  description: "We are hiring engineers and designers in Amsterdam and remote.",
  button: { text: "See open roles", href: "#" },
};

const Portrait = ({ item, index }: { item: Member; index: number }) => {
  const ref = useRef<HTMLLIElement>(null);
  const reduce = useReducedMotion() ?? false;
  const kit = useKitMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], reduce ? ["0%", "0%"] : ["-1.5%", "1.5%"]);
  const delay = (index % 4) * 0.08;
  const inView = useInView(ref, { once: true, margin: "0px 0px -10% 0px" });
  const ready = useImageReady(ref, inView);

  return (
    <motion.li
      ref={ref}
      initial={reduce ? false : "hide"}
      animate={reduce || (inView && ready) ? "show" : "hide"}
      className="kit-card flex min-w-0 flex-col p-2"
    >
      <DepthTiltCard maxTilt={6} className="relative aspect-[4/5] w-full">
        <motion.div
          variants={{ hide: { clipPath: "inset(48% 0% 48% 0% round 14px)" }, show: { clipPath: "inset(0% 0% 0% 0% round 14px)" } }}
          transition={{ duration: 0.9, ease: kit.ease, delay }}
          className="relative size-full overflow-hidden rounded-[var(--radius-image)] bg-muted"
        >
          <motion.div style={{ y }} className="absolute inset-[-2%_0]">
            <MotionMedia
              src={item.imageSrc}
              alt={item.imageAlt ?? item.name}
              loading="lazy"
              decoding="async"
              draggable={false}
              variants={{ hide: { scale: 1.06 }, show: { scale: 1 } }}
              transition={{ duration: kit.slow, ease: kit.ease, delay }}
              className={`size-full object-cover object-top ${item.imageClassName ?? "saturate-[0.76] contrast-[1.03] brightness-[0.98] sepia-[0.04]"}`}
            />
          </motion.div>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-[var(--radius-image)] bg-accent/[0.05] mix-blend-multiply"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-[var(--radius-image)] bg-gradient-to-t from-deep/30 via-transparent to-deep/10 ring-1 ring-inset ring-foreground/10"
          />
        </motion.div>
      </DepthTiltCard>
      <motion.div
        variants={{ hide: { opacity: 0, y: 16 }, show: { opacity: 1, y: 0 } }}
        transition={{ duration: kit.base, ease: kit.ease, delay: delay + 0.3 }}
        className="px-2 pb-2 pt-4"
      >
        <h3 className="text-[length:var(--text-h3)] font-medium tracking-[-0.02em] [overflow-wrap:anywhere]">{item.name}</h3>
        {item.role && <p className="mt-1 text-[length:var(--text-small)] leading-[1.4] text-muted-foreground">{item.role}</p>}
      </motion.div>
    </motion.li>
  );
};

const TeamFluidPortraits = ({
  label = "Team",
  title = "The people behind the numbers.",
  mutedTitle = "behind the numbers.",
  description = "A small team in Amsterdam that has run finance for startups, shops and studios.",
  items = defaultItems,
  joinCard = defaultJoin,
  ariaLabel,
  className = "",
}: TeamFluidPortraitsProps) => {
  const reduce = useReducedMotion() ?? false;
  const kit = useKitMotion();
  const joinRef = useRef<HTMLLIElement>(null);
  const joinIn = useInView(joinRef, { once: true, margin: "0px 0px -10% 0px" });
  const joinReady = useImageReady(joinRef, joinIn);
  const rise = (delay: number) => ({
    initial: reduce ? false : { opacity: 0, y: 16 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "0px 0px -8% 0px" },
    transition: { duration: kit.base, ease: kit.ease, delay },
  });

  return (
    <section aria-label={ariaLabel ?? title ?? "Team"} className={`relative py-[var(--section-space)] text-foreground ${className}`}>
      <div className="mx-auto w-[var(--container)]">
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,24rem)] lg:items-end lg:gap-12">
          <div className="min-w-0">
            {label && (
              <motion.div {...rise(0)} className="inline-flex items-center gap-2 rounded-lg border border-border bg-card px-3 py-1.5 text-foreground/85">
                <Sparkle size={12} fill="currentColor" aria-hidden="true" />
                <p className="whitespace-nowrap text-[length:var(--text-small)]">{label}</p>
              </motion.div>
            )}
            {title && <MutedAccentTitle as="h2" text={title} muted={mutedTitle} className="mt-5 max-w-[18ch] text-[length:var(--text-h1)]" />}
          </div>
          {description && (
            <motion.p {...rise(0.12)} className="min-w-0 text-balance text-[length:var(--text-body-lg)] leading-[1.55] text-muted-foreground">
              {description}
            </motion.p>
          )}
        </div>

        <ul className="mt-[clamp(2rem,4vw,3.5rem)] grid grid-cols-2 gap-[var(--gap)] lg:grid-cols-3 xl:grid-cols-4">
          {items.map((item, i) => (
            <Portrait key={i} item={item} index={i} />
          ))}
          {joinCard && (
            <motion.li
              ref={joinRef}
              initial={reduce ? false : "hide"}
              animate={reduce || (joinIn && joinReady) ? "show" : "hide"}
              className={`kit-card flex min-w-0 flex-col p-2 ${["col-span-2", "col-span-1"][items.length % 2]} ${["lg:col-span-3", "lg:col-span-2", "lg:col-span-1"][items.length % 3]} ${["xl:col-span-4", "xl:col-span-3", "xl:col-span-2", "xl:col-span-1"][items.length % 4]}`}
            >
              <motion.div
                variants={{ hide: { clipPath: "inset(48% 0% 48% 0% round 14px)" }, show: { clipPath: "inset(0% 0% 0% 0% round 14px)" } }}
                transition={{ duration: 0.9, ease: kit.ease }}
                className="h-full min-h-[14rem] lg:min-h-[16rem]"
              >
                <FluidPanel seed={60 + items.length} imageSrc={joinCard.imageSrc} imageAlt={joinCard.imageAlt} className="flex size-full items-end rounded-[var(--radius-image)] p-3">
                  <motion.div
                    variants={{ hide: { opacity: 0, y: 24, scale: 0.96 }, show: { opacity: 1, y: 0, scale: 1 } }}
                    transition={{ duration: kit.base, ease: kit.ease, delay: 0.5 }}
                    className="w-full rounded-[var(--radius)] border border-white/15 bg-black/30 p-4 text-white backdrop-blur-md"
                  >
                    {joinCard.title && <h3 className="text-[length:var(--text-h3)] font-medium tracking-[-0.02em]">{joinCard.title}</h3>}
                    {joinCard.description && <p className="mt-2 text-balance text-[length:var(--text-small)] leading-[1.5] text-white/75">{joinCard.description}</p>}
                    {joinCard.button && (
                      <a href={joinCard.button.href} className="mt-4 inline-flex min-h-10 shrink-0 items-center self-start whitespace-nowrap justify-center gap-2 rounded-lg bg-white px-4 text-[length:var(--text-small)] font-medium text-black transition-opacity duration-300 hover:opacity-90">
                        {joinCard.button.text}
                        <ArrowRight size={14} aria-hidden="true" />
                      </a>
                    )}
                  </motion.div>
                </FluidPanel>
              </motion.div>
            </motion.li>
          )}
        </ul>
      </div>
    </section>
  );
};

export default TeamFluidPortraits;
