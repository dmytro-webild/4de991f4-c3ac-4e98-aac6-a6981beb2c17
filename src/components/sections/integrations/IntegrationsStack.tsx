import { motion, useReducedMotion } from "motion/react";
import {
  Calendar,
  CreditCard,
  Database,
  Hash,
  Inbox,
  Mail,
  MessageSquare,
  Sparkle,
  Zap,
  type LucideIcon,
} from "lucide-react";
import MutedAccentTitle from "@/components/kit/MutedAccentTitle";
import { useKitMotion } from "@/components/kit/kitMotion";

type ToolItem = {
  name: string;
  icon: LucideIcon;
};

type IntegrationsStackProps = {
  label?: string;
  title?: string;
  mutedTitle?: string;
  description?: string;
  className?: string;
};

const TOOLS: ToolItem[] = [
  { name: "Google Calendar", icon: Calendar },
  { name: "Outlook", icon: Mail },
  { name: "Gmail", icon: Inbox },
  { name: "Twilio SMS", icon: MessageSquare },
  { name: "Stripe", icon: CreditCard },
  { name: "Zapier", icon: Zap },
  { name: "HubSpot CRM", icon: Database },
  { name: "Slack", icon: Hash },
];

export default function IntegrationsStack({
  label = "Works with your stack",
  title = "Plugs into the tools you already pay for.",
  mutedTitle = "you already pay for.",
  description = "No rip-and-replace and no messy migration project. NuvaLuxe connects to your calendar, inbox, phone, and CRM so appointments start landing cleanly from day one.",
  className = "",
}: IntegrationsStackProps) {
  const reduce = useReducedMotion();
  const { ease, base } = useKitMotion();

  return (
    <section
      aria-label={label}
      className={`relative border-t border-border/70 bg-card/45 py-[var(--section-space)] text-foreground ${className}`}
    >
      <div className="mx-auto w-[var(--container)]">
        <div className="mx-auto flex max-w-[44rem] flex-col items-center text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-border bg-background px-3.5 py-1.5 text-foreground/85">
            <Sparkle aria-hidden="true" size={11} className="text-accent" fill="currentColor" />
            <p className="text-[length:var(--text-label)] font-medium leading-none">{label}</p>
          </div>

          <MutedAccentTitle
            as="h2"
            text={title}
            muted={mutedTitle}
            className="mt-5 text-[length:var(--text-h1)] font-medium leading-[1.05] tracking-[-0.045em]"
          />

          <p className="mt-4 max-w-[38rem] text-balance text-[length:var(--text-body)] leading-[1.6] text-muted-foreground sm:text-[length:var(--text-body-lg)]">
            {description}
          </p>
        </div>

        <ul className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-8">
          {TOOLS.map((tool, i) => {
            const Icon = tool.icon;
            return (
              <motion.li
                key={tool.name}
                initial={reduce ? false : { opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: base * 0.7, ease, delay: i * 0.04 }}
                className="flex flex-col items-center justify-center gap-3 rounded-[var(--radius)] border border-border bg-background px-3 py-5 text-center transition-colors duration-300 hover:border-foreground/25"
              >
                <span className="flex size-10 items-center justify-center rounded-full bg-card text-foreground">
                  <Icon aria-hidden="true" size={17} />
                </span>
                <p className="text-[length:var(--text-label)] font-medium leading-tight text-foreground/85">
                  {tool.name}
                </p>
              </motion.li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
