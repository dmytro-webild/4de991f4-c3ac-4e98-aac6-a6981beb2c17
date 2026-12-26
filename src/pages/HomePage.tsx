import HeroKeynoteShowcase from "@/components/sections/hero/HeroKeynoteShowcase";
import IndustriesTicker from "@/components/sections/marquee/IndustriesTicker";
import KeynoteManifesto from "@/components/sections/manifesto/KeynoteManifesto";
import SpeedCostStats from "@/components/sections/stats/SpeedCostStats";
import SignatureDemo847 from "@/components/sections/demo/SignatureDemo847";
import HowItWorksSteps from "@/components/sections/process/HowItWorksSteps";
import SystemCapabilities from "@/components/sections/features/SystemCapabilities";
import PricingFluidPlans from "@/components/sections/pricing/PricingFluidPlans";
import ComparePlansTable from "@/components/sections/pricing/ComparePlansTable";
import TeamFluidPortraits from "@/components/sections/team/TeamFluidPortraits";
import FeaturesFluidUseCases from "@/components/sections/features/FeaturesFluidUseCases";
import ParticleBento from "@/components/showcase/ParticleBento";
import IntegrationsStack from "@/components/sections/integrations/IntegrationsStack";
import TestimonialGlassSlider from "@/components/sections/testimonial/TestimonialGlassSlider";
import ClientStoriesSpotlight from "@/components/sections/testimonial/ClientStoriesSpotlight";
import FaqStickyAccordion from "@/components/sections/faq/FaqStickyAccordion";
import BookingCalendarSection from "@/components/sections/booking/BookingCalendarSection";
import ContactFluidForm from "@/components/sections/contact/ContactFluidForm";
import KeynoteAuditCta from "@/components/sections/cta/KeynoteAuditCta";

export default function HomePage() {
  return (
    <>
      <div id="hero" data-webild-section="HeroKeynoteShowcase" data-webild-section-id="HeroKeynoteShowcase-1" data-section="hero">
        <HeroKeynoteShowcase
          brand="NuvaLuxe Collective"
          logoSrc="https://storage.googleapis.com/webild/users/user_3NJIHmRbfE0tq10SMZSbWCMbEzm/uploaded-1798248287175-t06vqccp.png"
          tag="AI Marketing & Sales Systems"
          title="Give every inquiry a clear path"
          mutedTitle="to a booked appointment."
          description="NuvaLuxe Collective builds websites and AI follow-up systems that capture inquiries, respond after hours, and help your team book appointments."
          primaryButton={{
            text: "Request My Free Digital Presence Audit",
            href: "#contact"
          }}
          secondaryButton={{
            text: "See How It Works",
            href: "#how-it-works"
          }}
          introDelay={0}
        />
      </div>

      <div id="industries" data-webild-section="IndustriesTicker" data-webild-section-id="IndustriesTicker-1" data-section="industries">
        <IndustriesTicker />
      </div>

      <div id="manifesto" data-webild-section="KeynoteManifesto" data-webild-section-id="KeynoteManifesto-1" data-section="manifesto">
        <KeynoteManifesto
          label="The standard has shifted"
          statement="Every unanswered inquiry is revenue choosing the next name on the list. NuvaLuxe builds the quiet system that answers first, qualifies effortlessly, and fills your calendar while you sleep."
          metrics={[
            { value: "< 45s", label: "First response window", detail: "Day, night, and weekends" },
            { value: "24/7", label: "After-hours capture", detail: "Web forms, ads, and SMS" },
            { value: "100%", label: "Full context handoff", detail: "Synced directly to your CRM" }
          ]}
        />
      </div>

      <div id="cost-of-speed" data-webild-section="SpeedCostStats" data-webild-section-id="SpeedCostStats-1" data-section="cost-of-speed">
        <SpeedCostStats />
      </div>

      <div id="process" data-webild-section="SignatureDemo847" data-webild-section-id="SignatureDemo847-1" data-section="process">
        <SignatureDemo847
          tag="Illustrative workflow"
          title="What happens when a lead comes in"
          mutedTitle="at 8:47 p.m.?"
          description="Step through the quiet choreography from late-night inquiry to confirmed appointment — captured, replied to, qualified, and booked in under two minutes."
          ctaText="Request My Free Digital Presence Audit"
          ctaHref="#contact"
        />
      </div>

      <div id="how-it-works" data-webild-section="HowItWorksSteps" data-webild-section-id="HowItWorksSteps-1" data-section="how-it-works">
        <HowItWorksSteps />
      </div>

      <div id="capabilities" data-webild-section="SystemCapabilities" data-webild-section-id="SystemCapabilities-1" data-section="capabilities">
        <SystemCapabilities />
      </div>

      <div id="services" data-webild-section="FeaturesFluidUseCases" data-webild-section-id="FeaturesFluidUseCases-1" data-section="services">
        <FeaturesFluidUseCases
          label="Solutions"
          variant="timeline"
          title="One connected system. Zero dropped leads."
          mutedTitle="Zero dropped leads."
          description="Websites, paid media, CRM, and automated follow-up engineered to operate as one seamless pipeline around the clock."
          items={[
            {
              title: "Capture Inquiries",
              heading: "Turn attention into qualified inquiries.",
              description: "Editorial websites, focused landing pages, and precision paid campaigns built to turn high-intent visitors into active conversations.",
              points: [
                "Conversion-first web architecture",
                "Focused campaign landing pages",
                "Unified form and ad capture"
              ],
              panel: {
                variant: "status",
                icon: "chat",
                title: "Inquiry Queue",
                meta: "Live",
                rows: [
                  {
                    name: "Homeowner Estimate",
                    status: "Captured",
                    tone: "done"
                  },
                  {
                    name: "Real Estate Buyer",
                    status: "Captured",
                    tone: "done"
                  },
                  {
                    name: "Advisory Consultation",
                    status: "Captured",
                    tone: "done"
                  }
                ],
                note: "Every website and ad inquiry enters one central pipeline instantly.",
                action: "See the flow"
              }
            },
            {
              title: "Keep Leads Moving",
              heading: "Never let an inquiry sit cold.",
              description: "Connected CRM pipelines and instant AI follow-up maintain momentum after hours — escalating seamlessly when your team steps in.",
              points: [
                "Instant CRM synchronization",
                "Brand-matched AI follow-up",
                "Clean human handoff with context"
              ],
              panel: {
                variant: "timeline",
                icon: "tasks",
                title: "Lead Workflow",
                meta: "Live",
                steps: [
                  {
                    name: "Inquiry received",
                    time: "8:47 PM",
                    done: true
                  },
                  {
                    name: "Instant AI reply",
                    time: "8:47 PM",
                    done: true
                  },
                  {
                    name: "Qualification done",
                    time: "8:48 PM",
                    done: true
                  },
                  {
                    name: "Team notified",
                    time: "8:49 PM"
                  }
                ],
                action: "Inspect pipeline"
              }
            },
            {
              title: "Book Appointments",
              heading: "Fill your schedule without phone tag.",
              description: "Automated qualification, self-service calendar booking, timely SMS reminders, and clear reporting from first click to booked call.",
              points: [
                "Automated scope & urgency triage",
                "Direct live calendar scheduling",
                "Smart SMS reminders & reporting"
              ],
              panel: {
                variant: "metrics",
                icon: "calendar",
                title: "Bookings",
                meta: "Sample view",
                stats: [
                  {
                    label: "Booked calls",
                    value: "142",
                    delta: "+34%"
                  },
                  {
                    label: "Show rate",
                    value: "91%",
                    delta: "+12%"
                  }
                ],
                chart: [
                  12,
                  18,
                  24,
                  29,
                  35,
                  42,
                  48
                ],
                chartType: "line",
                action: "View overview"
              }
            }
          ]}
        />
      </div>

      <div id="pipeline-services" data-webild-section="ParticleBento" data-webild-section-id="ParticleBento-1" data-section="pipeline-services">
        <ParticleBento
          label="Connected Pipeline"
          title="Every service built to work as one pipeline."
          mutedTitle="as one pipeline."
          description="From the website that captures interest to the CRM, AI follow-up, and live calendar that book the call."
          primaryButton={{
            text: "Request My Free Audit",
            href: "#contact"
          }}
          items={[
            {
              title: "Websites & Lead Capture",
              description: "Conversion-first websites, focused landing pages, and unified form and ad capture built to turn visitors into active inquiries.",
              tags: ["Web architecture", "Landing pages", "Form & ad capture"],
              shape: "screen",
              featured: true
            },
            {
              title: "Unified CRM & Handoff",
              description: "Every contact, transcript, and pipeline stage synced instantly so your team steps in with full context.",
              tags: ["Instant CRM sync", "Context handoff"],
              shape: "database"
            },
            {
              title: "AI Follow-Up & Qualification",
              description: "Brand-matched replies engage leads after hours, confirm scope and urgency, and keep conversations moving.",
              tags: ["After-hours reply", "Lead qualification"],
              shape: "chat"
            },
            {
              title: "Automated Scheduling",
              description: "Qualified prospects pick a real opening on your live calendar with automated SMS reminders.",
              tags: ["Live calendar sync", "SMS reminders"],
              shape: "calendar"
            },
            {
              title: "Conversion Reporting",
              description: "Clear tracking from first click and paid campaign through booked appointments and show rates.",
              tags: ["Pipeline visibility", "Show-rate tracking"],
              shape: "chart"
            }
          ]}
        />
      </div>

      <div id="integrations" data-webild-section="IntegrationsStack" data-webild-section-id="IntegrationsStack-1" data-section="integrations">
        <IntegrationsStack />
      </div>

      <div id="team" data-webild-section="TeamFluidPortraits" data-webild-section-id="TeamFluidPortraits-1" data-section="team">
        <TeamFluidPortraits
          label="Our Specialists"
          title="Built by strategists and systems architects."
          mutedTitle="and systems architects."
          description="One focused collective combining conversion design, automation engineering, and CRM architecture."
          items={[
            {
              name: "Priya Turner",
              role: "AI Systems Architect",
              imageSrc: "https://img.b2bpic.net/free-photo/young-female-entrepreneur-working-her-office-using-laptop-typing-preparing-team-meeting_1258-194475.jpg",
              imageAlt: "Young female entrepreneur working in her office using laptop typing preparing for a team meeting"
            },
            {
              name: "James Hughes",
              role: "Head of Client Success",
              imageSrc: "https://img.b2bpic.net/free-photo/male-cool-it-expert-hosting-live-convention-with-hands-free-microphone_482257-127134.jpg",
              imageAlt: "Male cool IT expert hosting a live convention with hands free microphone"
            },
            {
              name: "Lauren Graham",
              role: "Automation Engineer",
              imageSrc: "https://img.b2bpic.net/free-photo/strict-business-woman-negotiates-with-clients-by-phone-sitting-her-bright-office_197531-10674.jpg",
              imageAlt: "Strict business woman negotiates with clients by phone, sitting in her bright office."
            },
            {
              name: "Connor Foster",
              role: "Growth & Analytics Lead",
              imageSrc: "https://img.b2bpic.net/free-photo/businessman-analyzing-data-computer-screen_23-2151962529.jpg",
              imageAlt: "Businessman analyzing data on computer screen"
            },
            {
              name: "Hannah Webb",
              role: "CRM Integration Specialist",
              imageSrc: "https://img.b2bpic.net/free-photo/executive-manager-taking-notes-financial-documents-create-data-charts-with-sales-statistics-accountant-analyzing-research-papers-report-laptop-business-development_482257-44242.jpg",
              imageAlt: "Executive manager taking notes on financial documents to create data charts with sales statistics. Accountant analyzing research papers and report on laptop for business development."
            }
          ]}
          joinCard={{
            title: "Partner with NuvaLuxe",
            description: "Start with a focused review of your current inquiry-to-booking path.",
            button: {
              text: "Request My Free Audit",
              href: "#contact"
            },
            imageSrc: "https://img.b2bpic.net/free-photo/modern-equipped-computer-lab_23-2149241197.jpg?_wi=2",
            imageAlt: "Modern and equipped computer lab"
          }}
        />
      </div>

      <div id="testimonial" data-webild-section="TestimonialGlassSlider" data-webild-section-id="TestimonialGlassSlider-1" data-section="testimonial">
        <TestimonialGlassSlider
          label="Client Perspectives"
          title="Designed for teams where every inquiry counts."
          mutedTitle="every inquiry counts."
          description="Sample perspectives illustrating how service businesses, real estate groups, and advisory practices turn late-night interest into scheduled conversations."
          items={[
            {
              quote: "After-hours inquiries used to sit in our inbox until morning. Now NuvaLuxe responds right away, qualifies the project, and places them directly on our calendar.",
              name: "Rachel Lin",
              role: "Home Services Owner",
              industry: "Home Services",
              metric: "100% lead reply",
              imageSrc: "https://img.b2bpic.net/free-photo/young-girl-having-fun-work_23-2147633758.jpg",
              imageAlt: "Rachel Lin, Home Services Owner"
            },
            {
              quote: "We stopped losing weekend buyers to the first firm that picked up. Instant follow-up handles the basics and schedules consultations cleanly.",
              name: "David Mercer",
              role: "Real Estate Director",
              industry: "Real Estate",
              metric: "Faster booking",
              imageSrc: "https://img.b2bpic.net/free-photo/business-people-working-office-with-digital-tablet_1301-6623.jpg",
              imageAlt: "David Mercer, Real Estate Director"
            },
            {
              quote: "Our team was buried in manual CRM entry. NuvaLuxe simplified our entire intake path so consultations arrive organized and ready to close.",
              name: "Claire Donovan",
              role: "Managing Partner",
              industry: "Advisory",
              metric: "Clean handoffs",
              imageSrc: "https://img.b2bpic.net/free-photo/positive-businesswoman-reading-online-articles-tablet_482257-130605.jpg",
              imageAlt: "Claire Donovan, Managing Partner"
            },
            {
              quote: "The audit immediately exposed where prospects dropped off after submitting our form. Rebuilding the follow-up path changed how we handle demand.",
              name: "Marcus Vance",
              role: "Advisory Practice Founder",
              industry: "Consulting",
              metric: "Zero lead leaks",
              imageSrc: "https://img.b2bpic.net/free-photo/network-analyst-studying-digital-commerce-progression-reports-computer_482257-126389.jpg",
              imageAlt: "Marcus Vance, Advisory Practice Founder"
            },
            {
              quote: "Missed calls used to vanish while our bays were full. Missed-call text-back keeps drivers talking to us until they pick a drop-off time.",
              name: "Devon Carter",
              role: "Shop Manager",
              industry: "Auto Services",
              metric: "24/7 text-back",
              imageSrc: "https://img.b2bpic.net/free-photo/mechanic-explaining-quotation-customer_1170-1558.jpg",
              imageAlt: "Mechanic explaining quotation to a customer"
            },
            {
              quote: "Late-night booking requests finally turn into confirmed studio visits instead of waiting for Monday voicemail callbacks.",
              name: "Elena Morales",
              role: "Studio Director",
              industry: "Salons & Wellness",
              metric: "Auto reminders",
              imageSrc: "https://img.b2bpic.net/free-photo/confident-adult-businesswoman-leaning-wall_1262-1768.jpg",
              imageAlt: "Confident Adult Businesswoman Leaning on Wall"
            }
          ]}
          cta={{
            note: "Want to see where your own inquiry-to-booking path slows down?",
            text: "Request My Free Digital Presence Audit",
            href: "#contact"
          }}
        />
      </div>

      <div id="stories" data-webild-section="ClientStoriesSpotlight" data-webild-section-id="ClientStoriesSpotlight-1" data-section="stories">
        <ClientStoriesSpotlight />
      </div>

      <div id="faq" data-webild-section="FaqStickyAccordion" data-webild-section-id="FaqStickyAccordion-1" data-section="faq">
        <FaqStickyAccordion
          label="Questions"
          title="Everything you need"
          mutedTitle="to know first."
          description="Straight answers on the free audit, response speed, AI voice, integrations, pricing, and why waiting costs more than starting."
          items={[
            {
              question: "What is included in the free Digital Presence Audit?",
              answer: "We inspect the four places revenue quietly leaks: your website conversion path, your form and ad capture, your after-hours response speed, and your calendar booking flow. You walk away with a clear, prioritized roadmap showing exactly where prospects drop off and how to fix it — with zero obligation and no high-pressure pitch. Even if we never work together, you'll know where your next booked appointments are hiding."
            },
            {
              question: "How fast are after-hours inquiries and missed calls actually answered?",
              answer: "Within seconds — inside a sub-45-second response window, day, night, and all weekend. The numbers are unforgiving: 78% of leads buy from the first business that replies, and responding within five minutes makes you 21× more likely to convert. When a call goes unanswered, missed-call text-back engages them immediately so they book with you instead of calling the next name on the list."
            },
            {
              question: "Will the AI sound like our brand — or like an obvious, robotic script?",
              answer: "Never robotic. Every message flow is written and tuned to match your exact tone, phrasing, and boundaries — calm, direct, and genuinely helpful. Most prospects simply experience a remarkably attentive front desk that answers fast, asks the right qualifying questions, and offers real openings from your calendar right inside the conversation."
            },
            {
              question: "What happens when a lead needs a real member of our team?",
              answer: "The moment a prospect qualifies, books, or asks a nuanced question outside standard flow, your team receives an instant alert with the full conversation history and key details already attached. No digging through inboxes, no repeating intake questions, and no blind calls — just warm, organized conversations ready to close."
            },
            {
              question: "Does this integrate with our existing CRM, calendar, and inbox?",
              answer: "Yes — no rip-and-replace and no messy migration project. NuvaLuxe connects cleanly with the tools you already pay for, including Google Calendar, Outlook, Gmail, Twilio SMS, Stripe, Zapier, HubSpot CRM, and Slack. Every lead, transcript, and confirmed booking flows straight into the system your team already runs."
            },
            {
              question: "How long does it take to launch — and how much time does it take from me?",
              answer: "Days, not months. You're running a business, not managing a bloated six-month agency build. Once onboarded, our team builds the system, connects your calendar and CRM, tunes your AI follow-up flows, and tests every step end-to-end. You review and approve before we flip the switch — keeping your workload minimal from kickoff to live bookings."
            },
            {
              question: "Which plan should I start with — Launch, Growth, or Dominance?",
              answer: "Match the tier to where your biggest leak lives today. Launch ($99/mo, $497 setup) puts a real, findable website under your name. Growth ($397/mo, $1,497 setup) — our most popular choice — adds the full AI appointment engine: qualification, email and SMS follow-up, CRM pipeline, missed-call text-back, reminders, reactivation, and review requests. Dominance ($997/mo, $2,997 setup) adds a 24/7 AI phone receptionist, phone booking, advanced routing, and custom AI workflows for higher-volume teams."
            },
            {
              question: "Are there long-term contracts, or can we cancel anytime?",
              answer: "Zero long-term contracts. Every plan carries a straightforward one-time setup fee and a simple month-to-month subscription you can cancel anytime. We don't lock owners into agreements that protect poor performance — we earn your business every month by keeping your pipeline moving and your calendar booked, or you leave."
            },
            {
              question: "I already get clients from referrals or social media — do I still need this?",
              answer: "Yes — because attention without instant follow-up is still a leak. Social platforms are rented land whose rules can shift overnight, and even referred prospects check you out online before reaching out. When they reach out after hours or between meetings, a slow reply hands the deal to whoever answers first. Automated qualification and booking turn the reputation you've already built into confirmed appointments."
            },
            {
              question: "What does waiting actually cost compared to putting this in place now?",
              answer: "Do the math on just one or two jobs lost each month to unanswered calls, slow replies, or forgotten inbox leads. Right now, 35% of inbound leads never receive a follow-up — and after 24 hours, a cold lead is worth $0. Automating speed captures the demand you're already earning without adding payroll or working weekends. Start with the free audit so you can see the exact leaks before spending a dime."
            }
          ]}
          contactCard={{
            title: "Ready for clarity?",
            description: "Request your complimentary audit to map every bottleneck in your inquiry path.",
            button: {
              text: "Request My Free Audit",
              href: "#contact"
            },
            imageSrc: "https://img.b2bpic.net/free-photo/analytics-plan-strategy-insight-concept_53876-124214.jpg",
            imageAlt: "Analytics Plan Strategy Insight Concept"
          }}
        />
      </div>

      <div id="compare" data-webild-section="ComparePlansTable" data-webild-section-id="ComparePlansTable-1" data-section="compare">
        <ComparePlansTable />
      </div>

      <div id="pricing" data-webild-section="PricingFluidPlans" data-webild-section-id="PricingFluidPlans-1" data-section="pricing">
        <PricingFluidPlans
          label="Pricing"
          title="Three ways to grow."
          accentTitle="One smart investment."
          description="Whether you're getting online or ready to automate the entire customer acquisition process — there's a package built for where your business is today. And where it's going next."
          footnote="One-time setup fee on every plan. No long-term contracts — cancel anytime. We earn your business every month or you leave."
          items={[
            {
              badge: "Get Online",
              subtitle: "Website Essentials",
              name: "Launch",
              price: "$99",
              period: "/month",
              setupFee: "One-time setup: $497",
              description:
                "Let me be blunt. A Facebook page is not a business asset — it's a lease on somebody else's land they can revoke any time they want. Launch puts a real, findable, trust-building website under your name. The floor every business needs. Not the ceiling. The floor.",
              features: [
                "Professional Business Website",
                "Reliable Website Hosting",
                "Mobile-Optimized Design",
                "Lead Capture Forms",
                "Basic Search Engine Optimization",
                "Basic Website Analytics",
                "Website Maintenance & Support"
              ],
              bestFor:
                "The owner who knows 'get a website' has been on the to-do list for two years. This is how you stop saying that and start being found. Your floor. Start here.",
              button: {
                text: "Choose Launch",
                href: "#contact"
              },
              icon: "globe"
            },
            {
              ribbon: "Most Popular — Best Value",
              badge: "Best Value",
              subtitle: "AI Appointment Engine",
              name: "Growth",
              price: "$397",
              period: "/month",
              setupFee: "One-time setup: $1,497",
              description:
                "A website that collects leads and nobody follows up isn't an asset — it's a leak. Every lead that dies in your inbox is money your competitor is depositing right now. Growth is an AI sales assistant that engages, qualifies, and books every lead — in seconds, not days. Plug the leak.",
              featuresLead: "Everything in Launch, plus:",
              features: [
                "AI Lead Qualification Assistant",
                "Automated Appointment Scheduling",
                "Smart Lead Follow-Up (Email & SMS)",
                "CRM & Sales Pipeline",
                "Missed-Call Text-Back",
                "Appointment Reminders",
                "Lead Reactivation Campaigns",
                "Review Request Automation",
                "Conversion Reporting"
              ],
              bestFor:
                "The owner who's tired of watching good leads rot in the inbox. Contractors, real estate, salons, auto — anyone who'd rather book appointments than chase them. This is where the money is.",
              button: {
                text: "Choose Growth",
                href: "#contact"
              },
              featured: true,
              icon: "sparkles"
            },
            {
              badge: "Premium",
              subtitle: "AI Business System",
              name: "Dominance",
              price: "$997",
              period: "/month",
              setupFee: "One-time setup: $2,997",
              description:
                "When the phone won't stop ringing and the leads won't stop coming, you don't need another tool — you need a front office that never sleeps, never calls in sick, and never lets a deal slip. Dominance puts an AI on every channel: phone, web, and workflow. Built to scale. This is the big one.",
              featuresLead: "Everything in Growth, plus:",
              features: [
                "24/7 AI Phone Receptionist",
                "AI Appointment Booking by Phone",
                "Advanced Lead Routing",
                "Multi-Step Sales Automations",
                "Custom AI Agent Workflows",
                "Custom Integrations",
                "Advanced Performance Reporting",
                "Priority Technical Support"
              ],
              bestFor:
                "The established business with volume, a team, and complexity that's outgrown spreadsheets and sticky notes. When Growth isn't enough and you need AI answering the phones too. This is the top.",
              button: {
                text: "Choose Dominance",
                href: "#contact"
              },
              icon: "crown"
            }
          ]}
        />
      </div>

      <div id="booking" data-webild-section="BookingCalendarSection" data-webild-section-id="BookingCalendarSection-1" data-section="booking">
        <BookingCalendarSection
          label="Direct Booking"
          title="Pick a time and book"
          mutedTitle="on Google Calendar."
          description="Choose a session, date, and time to open a pre-filled Google Calendar invite with Chris invited and Google Meet ready to attach."
          hostEmail="chris@nuvaluxecollective.com"
          hostName="Chris Montiel"
          fallbackCtaText="Prefer to send details first? Request the free audit"
          fallbackCtaHref="#contact"
        />
      </div>

      <div id="contact" data-webild-section="ContactFluidForm" data-webild-section-id="ContactFluidForm-1" data-section="contact">
        <ContactFluidForm
          tag="Free Audit"
          title="Find where your leads get stuck."
          mutedTitle="leads get stuck."
          nameLabel="Full name"
          phoneLabel="Phone number"
          emailLabel="Work email"
          companyLabel="Business name"
          appointmentDateLabel="Preferred appointment date"
          appointmentTimeLabel="Preferred appointment time"
          appointmentTimePlaceholder="Select a time"
          messageLabel="Website URL & biggest bottleneck"
          submitText="Request My Free Digital Presence Audit"
          reassurance="No obligation · Practical roadmap · Zero high-pressure pitch"
          variant="status"
          status={{
            online: "Audit desk open",
            responseLabel: "Review turnaround",
            responseValue: "< 2 hrs",
            queue: [
              { title: "Website conversion review", meta: "Included", done: true },
              { title: "After-hours reply test", meta: "Included", done: true },
              { title: "CRM & booking roadmap", meta: "Included", done: true }
            ]
          }}
          avatars={[
            {
              imageSrc: "https://storage.googleapis.com/webild/users/user_3NJIHmRbfE0tq10SMZSbWCMbEzm/uploaded-1798256579796-ek68jwvz.jpg?_wi=2",
              imageAlt: "Portrait of Chris Montiel, Founder and Lead Strategist at NuvaLuxe Collective",
              initials: "CM"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/close-up-portrait-stylish-modern-female-model-is-typing-laptop-stylish-office_291650-2452.jpg",
              imageAlt: "Systems architect reviewing inquiry automation",
              initials: "PT"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/woman-entrepreneur-discussing-online-about-new-project-with-forecast-affiliates_482257-118522.jpg",
              imageAlt: "Automation specialist auditing lead workflows",
              initials: "LG"
            }
          ]}
          note="Replies within 2 hours"
          successText="Audit request submitted successfully. We will review your conversion flow shortly."
          sendingText="Submitting audit request..."
          errorText="Submission failed. Please check your inputs and try again."
          placeholders={{
            name: "Jordan Hayes",
            phone: "",
            company: "Northstar Properties",
            message: "https://yourbusiness.com — tell us where inquiries slow down"
          }}
        />
      </div>

      <div id="closing-cta" data-webild-section="KeynoteAuditCta" data-webild-section-id="KeynoteAuditCta-1" data-section="closing-cta">
        <KeynoteAuditCta
          eyebrow="Digital Presence Audit"
          title="Don’t let tonight’s inquiry wait until morning."
          description="We review your website, after-hours response path, CRM handoff, and booking flow — then show you exactly where leads slip through."
          primaryButton={{
            text: "Request My Free Digital Presence Audit",
            href: "#contact"
          }}
          secondaryButton={{
            text: "Replay the 8:47 p.m. demo",
            href: "#how-it-works"
          }}
        />
      </div>
    </>
  );
}
