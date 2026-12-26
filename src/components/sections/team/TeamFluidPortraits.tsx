import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";
import { ArrowRight, Sparkle } from "lucide-react";
import { useImageReady, useKitMotion } from "@/components/kit/kitMotion";
import MutedAccentTitle from "@/components/kit/MutedAccentTitle";
import FluidPanel from "@/components/kit/FluidPanel";
import SpatialCardSlider from "@/components/showcase/SpatialCardSlider";

type Member = {
  name: string;
  role?: string;
  imageSrc: string;
  imageAlt?: string;
  imageClassName?: string;
};

type JoinCard = {
  title?: string;
  description?: string;
  button?: { text: string; href: string };
  imageSrc?: string;
  imageAlt?: string;
};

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
  const joinRef = useRef<HTMLDivElement>(null);
  const joinIn = useInView(joinRef, { once: true, margin: "0px 0px -10% 0px" });
  const joinReady = useImageReady(joinRef, joinIn);
  const rise = (delay: number) => ({
    initial: reduce ? false : { opacity: 0, y: 16 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "0px 0px -8% 0px" },
    transition: { duration: kit.base, ease: kit.ease, delay },
  });

  const sliderItems = items.map((item) => ({
    title: item.name,
    description: item.role,
    imageSrc: item.imageSrc,
    imageAlt: item.imageAlt ?? item.name,
    imageClassName: item.imageClassName,
  }));

  return (
    <section
      aria-label={ariaLabel ?? title ?? "Team"}
      className={`relative border-t border-border/70 bg-background py-[var(--section-space)] text-foreground overflow-x-clip ${className}`}
    >
      <div className="mx-auto w-[var(--container)]">
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,24rem)] lg:items-end lg:gap-12">
          <div className="min-w-0">
            {label && (
              <motion.div
                {...rise(0)}
                className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3.5 py-1.5 text-foreground/85"
              >
                <Sparkle size={11} fill="currentColor" className="text-accent" aria-hidden="true" />
                <p className="whitespace-nowrap text-[length:var(--text-label)] font-medium leading-none">{label}</p>
              </motion.div>
            )}
            {title && (
              <MutedAccentTitle
                as="h2"
                text={title}
                muted={mutedTitle}
                className="mt-5 max-w-[18ch] text-[length:var(--text-h1)]"
              />
            )}
          </div>
          {description && (
            <motion.p
              {...rise(0.12)}
              className="min-w-0 text-balance text-[length:var(--text-body-lg)] leading-[1.55] text-muted-foreground"
            >
              {description}
            </motion.p>
          )}
        </div>

        <div className="mt-[clamp(1.75rem,3.5vw,3rem)]">
          <SpatialCardSlider
            items={sliderItems}
            curve={28}
            prevLabel="Prev"
            nextLabel="Next"
            ariaLabel={ariaLabel ?? label ?? "Specialists"}
          />
        </div>

        {joinCard && (
          <motion.div
            ref={joinRef}
            initial={reduce ? false : "hide"}
            animate={reduce || (joinIn && joinReady) ? "show" : "hide"}
            className="kit-card mt-[clamp(2rem,4vw,3.25rem)] overflow-hidden p-2"
          >
            <motion.div
              variants={{
                hide: { opacity: 0, y: 18 },
                show: { opacity: 1, y: 0 },
              }}
              transition={{ duration: kit.base, ease: kit.ease }}
            >
              <FluidPanel
                seed={60 + items.length}
                imageSrc={joinCard.imageSrc}
                imageAlt={joinCard.imageAlt}
                className="flex min-h-[12rem] w-full items-end rounded-[var(--radius-image)] p-3 sm:min-h-[13.5rem] sm:p-4"
              >
                <div className="flex w-full flex-col items-start justify-between gap-4 rounded-[var(--radius)] border border-white/15 bg-black/45 p-5 text-white backdrop-blur-md sm:flex-row sm:items-center sm:px-7 sm:py-6">
                  <div className="min-w-0 max-w-[38rem]">
                    {joinCard.title && (
                      <h3 className="font-heading text-[length:var(--text-h3)] font-medium tracking-[-0.02em]">
                        {joinCard.title}
                      </h3>
                    )}
                    {joinCard.description && (
                      <p className="mt-1.5 text-balance text-[length:var(--text-small)] leading-[1.5] text-white/80">
                        {joinCard.description}
                      </p>
                    )}
                  </div>
                  {joinCard.button && (
                    <a
                      href={joinCard.button.href}
                      className="btn-primary shrink-0 border-white bg-white text-black hover:bg-white/90"
                    >
                      <span>{joinCard.button.text}</span>
                      <ArrowRight size={14} aria-hidden="true" />
                    </a>
                  )}
                </div>
              </FluidPanel>
            </motion.div>
          </motion.div>
        )}
      </div>
    </section>
  );
};

export default TeamFluidPortraits;
