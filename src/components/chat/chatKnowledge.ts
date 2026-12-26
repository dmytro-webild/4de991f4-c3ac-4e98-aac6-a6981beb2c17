export type ChatAction =
  | { label: string; kind: "book"; topicId?: string }
  | { label: string; kind: "link"; href: string }
  | { label: string; kind: "prompt"; prompt: string };

export type ChatReply = {
  text: string;
  actions?: ChatAction[];
};

export type BookingTopic = {
  id: string;
  title: string;
  duration: string;
  description: string;
};

export type DayOption = {
  id: string;
  dayShort: string;
  dateShort: string;
  fullLabel: string;
};

export const BOOKING_TOPICS: BookingTopic[] = [
  {
    id: "audit",
    title: "Free Digital Presence Audit",
    duration: "20 min",
    description: "Review your website, after-hours reply speed, and booking path.",
  },
  {
    id: "walkthrough",
    title: "AI Follow-Up Walkthrough",
    duration: "30 min",
    description: "See how instant SMS replies, qualification, and reminders fit your team.",
  },
  {
    id: "consultation",
    title: "Plan & CRM Consultation",
    duration: "30 min",
    description: "Compare Launch, Growth, and Dominance around your current stack.",
  },
];

export const TIME_SLOTS = [
  "9:30 AM",
  "10:30 AM",
  "1:00 PM",
  "2:00 PM",
  "3:30 PM",
  "4:30 PM",
] as const;

export const STARTER_PROMPTS = [
  "What's in the free audit?",
  "Compare plans",
  "CRM integrations",
  "How fast do you reply?",
  "Book an appointment",
] as const;

export function getUpcomingBusinessDays(count = 5): DayOption[] {
  const days: DayOption[] = [];
  const cursor = new Date();
  cursor.setHours(12, 0, 0, 0);

  while (days.length < count) {
    cursor.setDate(cursor.getDate() + 1);
    const weekday = cursor.getDay();
    if (weekday === 0 || weekday === 6) continue;

    const id = `${cursor.getFullYear()}-${String(cursor.getMonth() + 1).padStart(2, "0")}-${String(
      cursor.getDate(),
    ).padStart(2, "0")}`;
    const dayShort = cursor.toLocaleDateString("en-US", { weekday: "short" });
    const dateShort = cursor.toLocaleDateString("en-US", { month: "short", day: "numeric" });
    const fullLabel = cursor.toLocaleDateString("en-US", {
      weekday: "long",
      month: "long",
      day: "numeric",
    });

    days.push({ id, dayShort, dateShort, fullLabel });
  }

  return days;
}

export function getLocalTimezoneLabel(): string {
  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
    return tz ? tz.replace(/_/g, " ") : "Local time";
  } catch {
    return "Local time";
  }
}

type IntentRule = {
  keywords: RegExp;
  reply: ChatReply;
};

const INTENT_RULES: IntentRule[] = [
  {
    keywords: /\b(book|schedule|appointment|call|meeting|slot|calendar|availability|reserve|demo|talk to|speak with)\b/i,
    reply: {
      text: "Happy to get you on the calendar. Choose a topic, day, and time right here — it takes less than a minute and sends your request directly to the NuvaLuxe team.",
      actions: [
        { label: "Choose a time", kind: "book", topicId: "audit" },
        { label: "See the 8:47 p.m. demo", kind: "link", href: "#process" },
      ],
    },
  },
  {
    keywords: /\b(audit|free review|digital presence|what('s| is) included)\b/i,
    reply: {
      text: "The free Digital Presence Audit reviews four things: your website conversion path, form and ad capture, after-hours response speed, and calendar booking flow. You get a concise roadmap showing exactly where leads get stuck.",
      actions: [
        { label: "Book my free audit", kind: "book", topicId: "audit" },
        { label: "Go to audit form", kind: "link", href: "#contact" },
      ],
    },
  },
  {
    keywords: /\b(price|pricing|cost|how much|plan|plans|tier|tiers|package|launch|growth|dominance|compare|offer)\b/i,
    reply: {
      text: [
        "There are three transparent tiers — one-time setup fee on every plan, with no long-term contracts (cancel anytime):",
        "",
        "• Launch ($99/month, $497 setup) — website essentials, hosting, mobile design, lead capture forms, basic SEO & analytics, and support.",
        "• Growth ($397/month, $1,497 setup — Most Popular, Best Value) — everything in Launch plus AI lead qualification, automated scheduling, email & SMS follow-up, CRM pipeline, missed-call text-back, reminders, reactivation, review requests, and conversion reporting.",
        "• Dominance ($997/month, $2,997 setup) — everything in Growth plus 24/7 AI phone receptionist, phone booking, advanced routing, custom AI agent workflows, custom integrations, advanced reporting, and priority support.",
      ].join("\n"),
      actions: [
        { label: "Compare plans side-by-side", kind: "link", href: "#compare" },
        { label: "Book plan consultation", kind: "book", topicId: "consultation" },
      ],
    },
  },
  {
    keywords: /\b(crm|integrat|hubspot|google calendar|outlook|gmail|twilio|stripe|zapier|slack|tools|stack|connect)\b/i,
    reply: {
      text: "NuvaLuxe plugs straight into the tools you already pay for — no rip-and-replace. Supported connections include Google Calendar, Outlook, Gmail, Twilio SMS, Stripe, Zapier, HubSpot CRM, and Slack, so every lead, transcript, and booking stays in sync.",
      actions: [
        { label: "View integrations", kind: "link", href: "#integrations" },
        { label: "Book a consultation", kind: "book", topicId: "consultation" },
      ],
    },
  },
  {
    keywords: /\b(fast|speed|response|reply|after.?hours|night|weekend|24\/7|45|missed.?call|voicemail|seconds)\b/i,
    reply: {
      text: "Inquiries receive a tailored reply within seconds — day, night, and weekends — inside a sub-45-second response window. Missed calls also trigger an automatic text-back so prospects stay engaged instead of calling the next business.",
      actions: [
        { label: "Watch the 8:47 p.m. flow", kind: "link", href: "#process" },
        { label: "Book a walkthrough", kind: "book", topicId: "walkthrough" },
      ],
    },
  },
  {
    keywords: /\b(tone|sound|robot|brand|voice|human|handoff|real person|team member|escalat)\b/i,
    reply: {
      text: "Every response flow is tuned to match your business tone, phrasing, and boundaries — calm, direct, and never robotic. Whenever a prospect is qualified or asks a nuanced question, your team gets an instant alert with the full conversation transcript for a seamless handoff.",
      actions: [
        { label: "Read the FAQ", kind: "link", href: "#faq" },
        { label: "Book a walkthrough", kind: "book", topicId: "walkthrough" },
      ],
    },
  },
  {
    keywords: /\b(how it works|process|steps|setup|timeline|launch|get started|onboard)\b/i,
    reply: {
      text: [
        "It runs in three focused moves:",
        "",
        "1. Get online in days — a mobile-optimized site built to convert inquiries.",
        "2. Turn the AI loose — instant qualification, missed-call text-back, and after-hours follow-up go live.",
        "3. Let appointments book themselves — qualified prospects schedule directly onto your live calendar with automated reminders.",
      ].join("\n"),
      actions: [
        { label: "See how it works", kind: "link", href: "#how-it-works" },
        { label: "Book my free audit", kind: "book", topicId: "audit" },
      ],
    },
  },
  {
    keywords: /\b(industr|business|who is this for|contractor|real estate|salon|spa|auto|health|dental|medical|home service|advisor)\b/i,
    reply: {
      text: "NuvaLuxe is built for growing service businesses where every inquiry counts — including contractors, real estate teams, salons and spas, auto services, health and wellness, dental and medical practices, professional services, and home services.",
      actions: [
        { label: "Book a free audit", kind: "book", topicId: "audit" },
        { label: "Compare plans", kind: "link", href: "#compare" },
      ],
    },
  },
  {
    keywords: /\b(capabilit|feature|what do you do|sms|qualif|reminder|follow.?up|workflow|automation)\b/i,
    reply: {
      text: "Five core capabilities run as one connected system: AI Lead Qualification, Automated Scheduling, Missed-Call Text-Back, Smart Follow-Up (email and SMS), and a Unified CRM with full conversation context.",
      actions: [
        { label: "Explore capabilities", kind: "link", href: "#capabilities" },
        { label: "Book a walkthrough", kind: "book", topicId: "walkthrough" },
      ],
    },
  },
  {
    keywords: /\b(team|founder|who builds|architect|strategist|specialist|about)\b/i,
    reply: {
      text: "NuvaLuxe Collective brings together conversion strategists, AI systems architects, automation engineers, analytics leads, and CRM specialists focused on one goal: turning inbound interest into booked appointments.",
      actions: [
        { label: "Meet the team", kind: "link", href: "#team" },
        { label: "Book an intro call", kind: "book", topicId: "audit" },
      ],
    },
  },
  {
    keywords: /\b(hi|hello|hey|good morning|good afternoon|good evening)\b/i,
    reply: {
      text: "Hi there — I'm the NuvaLuxe assistant. Ask me anything about the free Digital Presence Audit, plans, CRM integrations, or after-hours follow-up, or book a time straight on the calendar.",
      actions: [
        { label: "What's in the free audit?", kind: "prompt", prompt: "What's in the free audit?" },
        { label: "Compare plans", kind: "prompt", prompt: "Compare plans" },
        { label: "Book an appointment", kind: "book", topicId: "audit" },
      ],
    },
  },
  {
    keywords: /\b(thank|thanks|appreciate|great|awesome|perfect)\b/i,
    reply: {
      text: "Glad that helped. Whenever you're ready, you can pick a slot for your free Digital Presence Audit or ask another question here.",
      actions: [{ label: "Book my free audit", kind: "book", topicId: "audit" }],
    },
  },
];

export function generateAssistantReply(input: string): ChatReply {
  const cleaned = input.trim();
  for (const rule of INTENT_RULES) {
    if (rule.keywords.test(cleaned)) {
      return rule.reply;
    }
  }

  return {
    text: "I can help with questions about NuvaLuxe's free Digital Presence Audit, Launch / Growth / Dominance plans, CRM integrations, after-hours AI follow-up, and how booking works. If you'd like tailored guidance for your business, grab a quick slot on the calendar.",
    actions: [
      { label: "Book an appointment", kind: "book", topicId: "audit" },
      { label: "What's in the free audit?", kind: "prompt", prompt: "What's in the free audit?" },
      { label: "Compare plans", kind: "prompt", prompt: "Compare plans" },
    ],
  };
}
