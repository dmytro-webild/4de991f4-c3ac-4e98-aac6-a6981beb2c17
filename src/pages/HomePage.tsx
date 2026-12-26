import HeroFluidDashboard from "@/components/sections/hero/HeroFluidDashboard";
import ProcessFluidSteps from "@/components/sections/features/ProcessFluidSteps";
import PricingFluidPlans from "@/components/sections/pricing/PricingFluidPlans";
import TeamFluidPortraits from "@/components/sections/team/TeamFluidPortraits";
import FeaturesFluidUseCases from "@/components/sections/features/FeaturesFluidUseCases";
import TestimonialGlassSlider from "@/components/sections/testimonial/TestimonialGlassSlider";
import FaqStickyAccordion from "@/components/sections/faq/FaqStickyAccordion";
import ContactFluidForm from "@/components/sections/contact/ContactFluidForm";

export default function HomePage() {
  return (
    <>
      <div id="hero" data-webild-section="HeroFluidDashboard" data-webild-section-id="HeroFluidDashboard-1" data-section="hero">
        <HeroFluidDashboard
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
            href: "#process"
          }}
          variant="overview"
          dashboard={{
            appName: "NuvaLuxe",
            menuLabel: "Menu",
            navItems: [
              {
                label: "Inquiries",
                icon: "inbox"
              },
              {
                label: "Follow-ups",
                icon: "chat"
              },
              {
                label: "Bookings",
                icon: "calendar"
              },
              {
                label: "Analytics",
                icon: "chart"
              }
            ],
            activeIndex: 0,
            generalLabel: "System",
            generalItems: [
              {
                label: "Settings",
                icon: "settings"
              }
            ],
            pageTitle: "Flow",
            greeting: "Overview",
            subline: "Automated inquiry to booking pipeline.",
            stats: [
              {
                label: "Booked Meetings",
                value: "48",
                delta: "+24%",
                points: [
                  12,
                  18,
                  24,
                  35,
                  48
                ]
              },
              {
                label: "Response Time",
                value: "< 45s",
                delta: "-85%",
                points: [
                  300,
                  180,
                  90,
                  45,
                  45
                ]
              }
            ],
            chart: {
              title: "Bookings",
              legend: [
                "Inquiries",
                "Booked"
              ],
              bars: [
                {
                  label: "Mon",
                  value: 14,
                  target: 18
                },
                {
                  label: "Tue",
                  value: 22,
                  target: 25
                },
                {
                  label: "Wed",
                  value: 19,
                  target: 22
                },
                {
                  label: "Thu",
                  value: 31,
                  target: 35
                },
                {
                  label: "Fri",
                  value: 28,
                  target: 30
                }
              ]
            },
            table: {
              title: "Leads",
              columns: [
                "Source",
                "Status"
              ],
              rows: [
                {
                  title: "Estimate Lead",
                  meta: "Web Form",
                  value: "Booked"
                },
                {
                  title: "Property Lead",
                  meta: "Ad Lead",
                  value: "Booked"
                }
              ]
            },
            promo: {
              title: "Audit Ready",
              text: "Analyze your lead response path.",
              progress: 0.85,
              button: {
                text: "Audit",
                href: "#contact"
              }
            }
          }}
          introDelay={0}
        />
      </div>

      <div id="process" data-webild-section="ProcessFluidSteps" data-webild-section-id="ProcessFluidSteps-1" data-section="process">
        <ProcessFluidSteps
          tag="Illustrative workflow"
          title="What happens when a lead comes in"
          mutedTitle="at 8:47 p.m.?"
          description="NuvaLuxe connects your website, ads, CRM, and AI follow-up to convert after-hours inquiries into booked appointments."
          items={[
            {
              title: "Inquiry Captured",
              description: "An after-hours estimate request arrives instantly from your website or paid ad campaign.",
              imageSrc: "https://img.b2bpic.net/free-photo/young-woman-typing-laptop-while-sitting-stairs-online-focus_169016-69420.jpg",
              imageAlt: "Young woman typing on laptop while sitting on stairs online focus",
              ui: {
                kind: "connect",
                variant: "hub",
                sources: [
                  {
                    label: "Website",
                    icon: "inbox"
                  },
                  {
                    label: "Ads",
                    icon: "chat"
                  },
                  {
                    label: "Forms",
                    icon: "mail"
                  }
                ]
              }
            },
            {
              title: "Instant AI Reply",
              description: "The system responds in seconds at 8:47 p.m., acknowledging the request and starting lead triage.",
              imageSrc: "https://img.b2bpic.net/free-photo/focused-man-with-document-using-computer_329181-17548.jpg",
              imageAlt: "Focused man with document using computer",
              ui: {
                kind: "approve",
                variant: "chat",
                title: "SMS Reply",
                badge: "8:47 PM",
                messages: [
                  "Request estimate at 8:47pm",
                  "Received! I will get that to our team."
                ],
                primary: "Send reply",
                secondary: "Edit"
              }
            },
            {
              title: "Smart Lead Triage",
              description: "Automated questions confirm project scope, location, and urgency before scheduling.",
              imageSrc: "https://img.b2bpic.net/free-photo/stock-market-diagrams-with-charts-stock-figures-laptop-sitting-desk_482257-84629.jpg",
              imageAlt: "Stock market diagrams with charts and stock figures on laptop sitting on desk",
              ui: {
                kind: "ranked",
                variant: "list",
                title: "Qualification",
                badge: "Qualified",
                rows: [
                  {
                    label: "Address valid",
                    value: 0.95
                  },
                  {
                    label: "High urgency",
                    value: 0.85
                  },
                  {
                    label: "Scope fit",
                    value: 0.75
                  }
                ]
              }
            },
            {
              title: "Automated Scheduling",
              description: "The lead selects an available time slot from your calendar directly within the chat.",
              imageSrc: "https://img.b2bpic.net/free-photo/empty-startup-office-displays-statistics_482257-119484.jpg",
              imageAlt: "empty office with statistics",
              ui: {
                kind: "approve",
                variant: "checklist",
                title: "Booking Status",
                badge: "Confirmed",
                tasks: [
                  "Address verified",
                  "Time selected",
                  "Calendar synced"
                ],
                primary: "Confirm booking",
                secondary: "View"
              }
            },
            {
              title: "Team Handoff",
              description: "Your team receives the complete conversation history and qualified lead details in your CRM.",
              imageSrc: "https://img.b2bpic.net/free-photo/strategy-performance-target-report-analytics-concept_53876-163287.jpg",
              imageAlt: "laptop displaying business performance charts",
              ui: {
                kind: "connect",
                variant: "stack",
                title: "CRM Handover",
                sources: [
                  {
                    label: "CRM",
                    icon: "database"
                  },
                  {
                    label: "Inbox",
                    icon: "inbox"
                  },
                  {
                    label: "Calendar",
                    icon: "calendar"
                  }
                ]
              }
            },
            {
              title: "Reminders & Reports",
              description: "Automated reminders ensure attendance while performance analytics track overall booking conversions.",
              imageSrc: "https://img.b2bpic.net/free-photo/modern-equipped-computer-lab_23-2149241197.jpg?_wi=1",
              imageAlt: "Modern and equipped computer lab",
              ui: {
                kind: "ranked",
                variant: "bars",
                title: "Conversion",
                badge: "Weekly",
                rows: [
                  {
                    label: "Captured leads",
                    value: 0.9
                  },
                  {
                    label: "Qualified leads",
                    value: 0.78
                  },
                  {
                    label: "Booked leads",
                    value: 0.65
                  }
                ]
              }
            }
          ]}
        />
      </div>

      <div id="pricing" data-webild-section="PricingFluidPlans" data-webild-section-id="PricingFluidPlans-1" data-section="pricing">
        <PricingFluidPlans
          label="Offers"
          title="Transparent Systems for Lead Conversion"
          mutedTitle="for Lead Conversion"
          description="Choose the right level of AI integration to capture inquiries and convert every lead into a booked appointment."
          items={[
            {
              name: "Launch",
              price: "Custom",
              period: "tailored",
              description: "Website essentials and lead capture for growing local businesses.",
              features: [
                "Website Essentials",
                "Inquiry Lead Capture",
                "Automated Basic Nurture"
              ],
              button: {
                text: "Request Free Audit",
                href: "#contact"
              },
              imageSrc: "https://img.b2bpic.net/free-photo/businesswoman-working-with-project-statistics-preparing-report-team-meeting_1163-3899.jpg",
              imageAlt: "Businesswoman working with project statistics preparing report at team meeting"
            },
            {
              name: "Growth",
              price: "Custom",
              period: "tailored",
              description: "CRM integration, AI qualification, and automated follow-up engine.",
              features: [
                "CRM Integration",
                "AI Appointment Engine",
                "Automated Follow-up",
                "Lead Qualification Rules"
              ],
              button: {
                text: "Request Free Audit",
                href: "#contact"
              },
              imageSrc: "https://img.b2bpic.net/free-photo/young-woman-analysing-charts-laptop-start-up-business-meeting-room_482257-5026.jpg",
              imageAlt: "Young woman analysing charts on laptop in start up business meeting room"
            },
            {
              name: "Dominance",
              price: "Custom",
              period: "tailored",
              description: "AI receptionist, advanced inquiry routing, and custom revenue reporting.",
              features: [
                "AI Receptionist Routing",
                "Advanced Lead Qualification",
                "Full Analytics & Reporting",
                "Multi-Channel Communication"
              ],
              button: {
                text: "Request Free Audit",
                href: "#contact"
              },
              imageSrc: "https://img.b2bpic.net/free-photo/close-up-with-businessman-patching-something-keyboard-graphics-monitor_482257-32827.jpg",
              imageAlt: "Close Up with businessman patching something on keyboard. Graphics on the monitor"
            }
          ]}
        />
      </div>

      <div id="team" data-webild-section="TeamFluidPortraits" data-webild-section-id="TeamFluidPortraits-1" data-section="team">
        <TeamFluidPortraits
          label="Our Specialists"
          title="The minds building your AI lead pipeline."
          mutedTitle="your AI lead pipeline."
          description="We build and optimize automated follow-up systems that turn everyday business inquiries into confirmed client appointments."
          items={[
            {
              name: "Luke Price",
              role: "Co-Founder & Lead Strategist",
              imageSrc: "https://img.b2bpic.net/free-photo/serious-focused-bearded-man-strict-suit-is-typing-text-laptop_549566-671.jpg",
              imageAlt: "Serious focused bearded man in a strict suit is typing text on a laptop."
            },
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
            title: "Work with NuvaLuxe",
            description: "We are looking for workflow engineers and integration specialists to expand our team.",
            button: {
              text: "Get Started",
              href: "#contact"
            },
            imageSrc: "https://img.b2bpic.net/free-photo/modern-equipped-computer-lab_23-2149241197.jpg?_wi=2",
            imageAlt: "Modern and equipped computer lab"
          }}
        />
      </div>

      <div id="services" data-webild-section="FeaturesFluidUseCases" data-webild-section-id="FeaturesFluidUseCases-1" data-section="services">
        <FeaturesFluidUseCases
          label="Solutions"
          variant="timeline"
          title="Turn incoming inquiries into booked appointments."
          mutedTitle="into booked appointments."
          description="Connect your website, ads, CRM, and automated follow-up into a unified engine that converts leads around the clock."
          items={[
            {
              title: "Capture Inquiries",
              heading: "Turn ad traffic into qualified leads.",
              description: "High-converting websites, landing pages, and targeted paid campaigns designed to turn passive visitors into active inquiries.",
              points: [
                "Custom web layout",
                "Optimized campaign pages",
                "Targeted paid ads"
              ],
              panel: {
                variant: "status",
                icon: "chat",
                title: "Inquiry Queue",
                meta: "Today",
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
                    name: "Legal Consultation",
                    status: "Captured",
                    tone: "done"
                  }
                ],
                note: "All incoming web and ad inquiries captured into central routing instantly.",
                action: "View inquiries"
              }
            },
            {
              title: "Keep Leads Moving",
              heading: "Never let an inquiry sit cold.",
              description: "Connected CRM, automated lead nurture, and instant response ensure immediate follow-up and seamless human handoffs.",
              points: [
                "Instant CRM sync",
                "Automated lead nurture",
                "Seamless human handoff"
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
              heading: "Fill your schedule automatically.",
              description: "Automate qualification, self-service calendar scheduling, automated reminders, and detailed conversion reporting.",
              points: [
                "Automated qualification",
                "Direct calendar sync",
                "Smart SMS reminders"
              ],
              panel: {
                variant: "metrics",
                icon: "calendar",
                title: "Bookings",
                meta: "This month",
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
                action: "View analytics"
              }
            }
          ]}
        />
      </div>

      <div id="testimonial" data-webild-section="TestimonialGlassSlider" data-webild-section-id="TestimonialGlassSlider-1" data-section="testimonial">
        <TestimonialGlassSlider
          label="Client Success"
          title="Real results from automated lead conversion."
          mutedTitle="automated lead conversion."
          description="See how local service firms, real estate teams, and consultants capture late-night inquiries and turn every response into a booked appointment."
          items={[
            {
              quote: "After-hours inquiries used to sit in our inbox until morning. Now NuvaLuxe qualifies the lead immediately and books them straight into our calendar.",
              name: "Hannah Webb",
              role: "HVAC Business Owner",
              metric: "100% lead reply",
              imageSrc: "https://img.b2bpic.net/free-photo/young-girl-having-fun-work_23-2147633758.jpg"
            },
            {
              quote: "We stopped losing weekend buyers to competitors. The instant follow-up answers basic questions and schedules consultations automatically.",
              name: "Connor Foster",
              role: "Real Estate Director",
              metric: "3x booked leads",
              imageSrc: "https://img.b2bpic.net/free-photo/business-people-working-office-with-digital-tablet_1301-6623.jpg"
            },
            {
              quote: "Our team was overwhelmed with email lead entry. NuvaLuxe organized our CRM path and doubled our weekly consultation appointments.",
              name: "Lauren Graham",
              role: "Managing Partner",
              metric: "2x consultations",
              imageSrc: "https://img.b2bpic.net/free-photo/positive-businesswoman-reading-online-articles-tablet_482257-130605.jpg"
            },
            {
              quote: "The audit showed where potential clients dropped off after submitting a form. The automated follow-up workflow resolved our lead leaks entirely.",
              name: "James Hughes",
              role: "Legal Firm Founder",
              metric: "Instant reply",
              imageSrc: "https://img.b2bpic.net/free-photo/network-analyst-studying-digital-commerce-progression-reports-computer_482257-126389.jpg"
            }
          ]}
        />
      </div>

      <div id="faq" data-webild-section="FaqStickyAccordion" data-webild-section-id="FaqStickyAccordion-1" data-section="faq">
        <FaqStickyAccordion
          label="Questions"
          title="Frequently Asked"
          mutedTitle="Questions Answered"
          description="Everything you need to know about setting up AI inquiry capture, CRM integrations, and automated appointment scheduling."
          items={[
            {
              question: "What is the audit process?",
              answer: "We review your existing lead workflow, tech stack, and booking path."
            },
            {
              question: "Does this work with my CRM?",
              answer: "Yes, we integrate with most major CRM and booking platforms."
            },
            {
              question: "Can the AI handle my tone?",
              answer: "Yes, we fine-tune AI personality to match your business brand voice."
            },
            {
              question: "How quickly are after-hours inquiries answered?",
              answer: "Inquiries receive an immediate automated response within seconds, ensuring no prospect is left waiting when your office is closed."
            },
            {
              question: "What happens when a lead needs human staff?",
              answer: "Once qualified or requesting complex details, the system alerts your team with complete conversation context for seamless handoff."
            }
          ]}
          contactCard={{
            title: "Ready for your audit?",
            description: "Request your free analysis to uncover bottlenecks in your booking flow.",
            button: {
              text: "Request Audit",
              href: "#contact"
            },
            imageSrc: "https://img.b2bpic.net/free-photo/analytics-plan-strategy-insight-concept_53876-124214.jpg",
            imageAlt: "Analytics Plan Strategy Insight Concept"
          }}
        />
      </div>

      <div id="contact" data-webild-section="ContactFluidForm" data-webild-section-id="ContactFluidForm-1" data-section="contact">
        <ContactFluidForm
          tag="Audit"
          title="Find where your leads get stuck."
          mutedTitle="leads get stuck."
          nameLabel="Full name"
          emailLabel="Work email"
          companyLabel="Business name"
          messageLabel="Website URL"
          submitText="Request My Free Digital Presence Audit"
          variant="status"
          avatars={[
            {
              imageSrc: "https://img.b2bpic.net/free-photo/affectionate-man-working-his-computer_329181-10275.jpg",
              imageAlt: "Affectionate man working on his computer",
              initials: "LP"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/close-up-portrait-stylish-modern-female-model-is-typing-laptop-stylish-office_291650-2452.jpg",
              imageAlt: "Close up portrait of stylish modern female model is typing on laptop in stylish office",
              initials: "PT"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/woman-entrepreneur-discussing-online-about-new-project-with-forecast-affiliates_482257-118522.jpg",
              imageAlt: "Woman entrepreneur discussing online about new project with forecast affiliates",
              initials: "LG"
            }
          ]}
          note="Replies within 2 hours"
          successText="Audit request submitted successfully. We will review your conversion flow shortly."
          sendingText="Submitting audit request..."
          errorText="Submission failed. Please check your inputs and try again."
          placeholders={{
            name: "Luke Price",
            company: "Acme Realty",
            message: "https://yourbusiness.com"
          }}
        />
      </div>
    </>
  );
}
