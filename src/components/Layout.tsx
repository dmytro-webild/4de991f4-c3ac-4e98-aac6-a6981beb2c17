import { Outlet } from "react-router-dom";
import NavbarLoginTab from "@/components/navbars/NavbarLoginTab";
import MobileBottomNav from "@/components/navbars/MobileBottomNav";
import FooterSubscribeWordmark from "@/components/sections/footer/FooterSubscribeWordmark";
import AiChatWidget from "@/components/chat/AiChatWidget";
import AccessibilityWidget from "@/components/accessibility/AccessibilityWidget";

const LOGO_URL = "https://storage.googleapis.com/webild/users/user_3NJIHmRbfE0tq10SMZSbWCMbEzm/uploaded-1798248287175-t06vqccp.png";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground pb-[calc(4.75rem+env(safe-area-inset-bottom))] lg:pb-0" data-button="pill" data-card="filled" data-pattern="none">
      <a href="#main-content" className="a11y-skip-link">
        Skip to main content
      </a>
      <header data-webild-section="Header">
        <NavbarLoginTab
          brand="NuvaLuxe Collective"
          logoSrc={LOGO_URL}
          navItems={[
            {
              name: "How It Works",
              href: "#how-it-works"
            },
            {
              name: "Solutions",
              href: "#services"
            },
            {
              name: "Offers",
              href: "#pricing"
            },
            {
              name: "About",
              href: "#team"
            },
            {
              name: "FAQ",
              href: "#faq"
            }
          ]}
          primaryButton={{
            text: "Request My Free Digital Presence Audit",
            href: "#contact"
          }}
          secondaryButton={{
            text: "See How It Works",
            href: "#how-it-works"
          }}
          loginButton={{
            text: "Login",
            href: "https://app.nuvaluxecollective.com"
          }}
        />
      </header>
      <main id="main-content" tabIndex={-1} className="flex-grow focus:outline-none" data-button="pill" data-card="filled" data-pattern="none">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" id="footer" data-section="footer">
        <FooterSubscribeWordmark
          brand="NuvaLuxe Collective"
          logoSrc={LOGO_URL}
          wordmark="NuvaLuxe"
          description="Turn your business inquiries into booked appointments with AI follow-up, CRM integration, and automated lead management systems."
          subscribe={{
            label: "Sign up for our newsletter",
            placeholder: "Enter your email",
            button: "Subscribe"
          }}
          columns={[
            {
              title: "Solutions",
              links: [
                {
                  text: "How It Works",
                  href: "#how-it-works"
                },
                {
                  text: "Capture Inquiries",
                  href: "#services"
                },
                {
                  text: "Automated Follow-Up",
                  href: "#services"
                },
                {
                  text: "Book Appointments",
                  href: "#services"
                }
              ]
            },
            {
              title: "Offers",
              links: [
                {
                  text: "Launch Essentials",
                  href: "#pricing"
                },
                {
                  text: "Growth AI Engine",
                  href: "#pricing"
                },
                {
                  text: "Dominance System",
                  href: "#pricing"
                },
                {
                  text: "Compare Plans",
                  href: "#compare"
                }
              ]
            },
            {
              title: "Company",
              links: [
                {
                  text: "About NuvaLuxe",
                  href: "#hero"
                },
                {
                  text: "Client Perspectives",
                  href: "#testimonial"
                },
                {
                  text: "Workflow Outcomes",
                  href: "#stories"
                },
                {
                  text: "Free Audit & Booking",
                  href: "#contact"
                },
                {
                  text: "Frequently Asked Questions",
                  href: "#faq"
                }
              ]
            },
            {
              title: "Legal",
              links: [
                {
                  text: "Privacy Policy",
                  href: "#"
                },
                {
                  text: "Terms of Service",
                  href: "#"
                },
                {
                  text: "Accessibility",
                  href: "#accessibility"
                }
              ]
            }
          ]}
          socials={[
            {
              text: "LinkedIn",
              href: "#"
            },
            {
              text: "X / Twitter",
              href: "#"
            }
          ]}
          copyright="© 2026 NuvaLuxe Collective. All rights reserved."
          successText="You're subscribed to our newsletter."
          sendingText="Subscribing..."
          errorText="Could not subscribe. Please try again."
        />
      </footer>
      <AccessibilityWidget brand="NuvaLuxe Collective" />
      <AiChatWidget brand="NuvaLuxe Collective" logoSrc={LOGO_URL} />
      <MobileBottomNav />
    </div>
  );
}
