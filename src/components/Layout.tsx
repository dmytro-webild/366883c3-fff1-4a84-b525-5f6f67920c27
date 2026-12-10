import { Outlet } from "react-router-dom";
import NavbarYellowTile from "@/components/navbars/NavbarYellowTile";
import FooterColumnLines from "@/components/sections/footer/FooterColumnLines";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="yellow" data-card="plain" data-pattern="columns">
      <header data-webild-section="Header">
        <NavbarYellowTile
          brand="Classic Cars and Tires"
          navItems={[
            {
              name: "Home",
              href: "#home"
            },
            {
              name: "Services",
              href: "#services"
            },
            {
              name: "Tires & Wheels",
              href: "#gallery"
            },
            {
              name: "Reviews",
              href: "#testimonial-highlight-skip"
            },
            {
              name: "About Us",
              href: "#team-saturate-cards"
            }
          ]}
          cta={{
            text: "Book Appointment",
            href: "#cta-checker-flag-1"
          }}
          socials={[
            {
              text: "Facebook",
              href: "#"
            },
            {
              text: "Instagram",
              href: "#"
            }
          ]}
        />
      </header>
      <main className="flex-grow" data-button="yellow" data-card="plain" data-pattern="columns">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" data-section="footer">
        <FooterColumnLines
          brand="Classic Cars and Tires"
          columns={[
            {
              title: "Navigation",
              links: [
                {
                  text: "Home",
                  href: "#home"
                },
                {
                  text: "Services",
                  href: "#services"
                },
                {
                  text: "Gallery",
                  href: "#gallery"
                },
                {
                  text: "Reviews",
                  href: "#testimonial-highlight-skip"
                }
              ]
            },
            {
              title: "Services",
              links: [
                {
                  text: "Tire Installation",
                  href: "#services"
                },
                {
                  text: "Mounting & Balancing",
                  href: "#services"
                },
                {
                  text: "Wheel Services",
                  href: "#services"
                }
              ]
            },
            {
              title: "Contact",
              links: [
                {
                  text: "service@classiccarsandtires.com",
                  href: "mailto:service@classiccarsandtires.com"
                }
              ]
            }
          ]}
          credit={{
            text: "© 2026 Classic Cars and Tires. All rights reserved.",
            href: "#home"
          }}
          legalLinks={[
            {
              text: "Privacy Policy",
              href: "#"
            }
          ]}
        />
      </footer>
    </div>
  );
}
