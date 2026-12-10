import HeroStatsTakeover from "@/components/sections/hero/HeroStatsTakeover";
import FeaturesRideAlongRows from "@/components/sections/features/FeaturesRideAlongRows";
import GalleryRadialArc from "@/components/sections/gallery/GalleryRadialArc";
import PricingLineColumns from "@/components/sections/pricing/PricingLineColumns";
import TestimonialHighlightSkip from "@/components/sections/testimonial/TestimonialHighlightSkip";
import TeamSaturateCards from "@/components/sections/team/TeamSaturateCards";
import CtaCheckerFlag from "@/components/sections/statement/CtaCheckerFlag";

export default function HomePage() {
  return (
    <>
      <div id="home" data-webild-section="HeroStatsTakeover" data-webild-section-id="HeroStatsTakeover-1" data-section="home">
        <HeroStatsTakeover
          title="Quality Tires. Fast Service. Fair Prices."
          description="Professional tire services, friendly people, and dependable service to keep you moving."
          stats={[
            {
              value: "~2000",
              label: "Avg Turnaround"
            },
            {
              value: "5★",
              label: "Service Rating"
            },
            {
              value: "100%",
              label: "Satisfaction"
            }
          ]}
          imageSrc="https://img.b2bpic.net/free-photo/close-up-metallic-car-wheel_23-2151113194.jpg"
          imageAlt="close up of metallic car wheels"
          primaryButton={{
            text: "Book Appointment",
            href: "#cta-checker-flag-1"
          }}
        />
      </div>

      <div id="services" data-webild-section="FeaturesRideAlongRows" data-webild-section-id="FeaturesRideAlongRows-1" data-section="services" data-scene>
        <FeaturesRideAlongRows
          title="Comprehensive Tire Care"
          items={[
            {
              title: "Tire Installation",
              description: "Precision mounting and installation for all vehicle types.",
              meta: "Fast Service",
              href: "#cta-checker-flag-1",
              imageSrc: "https://img.b2bpic.net/free-photo/young-worker-checks-wheel-truck-malfunction-service-work_1157-46514.jpg",
              imageAlt: "A young worker checks wheel. Truck malfunction. Service work."
            },
            {
              title: "Mounting & Balancing",
              description: "Precision wheel balancing for a smooth and safe ride.",
              meta: "Swift Service",
              href: "#cta-checker-flag-1",
              imageSrc: "https://img.b2bpic.net/free-photo/mid-adult-mechanic-working-with-car-tire-auto-repair-shop_637285-7618.jpg",
              imageAlt: "Mid adult mechanic working with car tire in auto repair shop"
            },
            {
              title: "Tire Replacement",
              description: "High quality tire replacement fitted by experienced technicians.",
              meta: "Premium Quality",
              href: "#cta-checker-flag-1",
              imageSrc: "https://img.b2bpic.net/free-photo/modern-automobile-mechanic-composition_23-2147881494.jpg",
              imageAlt: "Modern automobile mechanic composition"
            },
            {
              title: "Wheel Services",
              description: "Complete wheel maintenance, inspection, and rim care services.",
              meta: "Expert Care",
              href: "#cta-checker-flag-1",
              imageSrc: "https://img.b2bpic.net/free-photo/attractive-brave-woman-is-posing-photographer-auto-workshop-with-part-car_613910-17142.jpg",
              imageAlt: "Attractive brave woman is posing for photographer at auto workshop with part of car."
            },
            {
              title: "Tire Recommendations",
              description: "Expert guidance to select the ideal tires for your vehicle.",
              meta: "Personal Advice",
              href: "#cta-checker-flag-1",
              imageSrc: "https://img.b2bpic.net/free-photo/shelf-with-tools-shiny-car-little-girl-hat-with-big-wrench-hands_613910-17048.jpg",
              imageAlt: "Shelf with tools, shiny car and little girl in hat with big wrench in hands."
            }
          ]}
          viewText="Book"
        />
      </div>

      <div id="gallery" data-webild-section="GalleryRadialArc" data-webild-section-id="GalleryRadialArc-1" data-section="gallery" data-gallery>
        <GalleryRadialArc
          title="Gallery"
          items={[
            {
              imageSrc: "https://img.b2bpic.net/free-photo/close-up-parked-car-road_23-2148196380.jpg",
              imageAlt: "close up of car wheel"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/man-using-wrench-tighten-wheel-nuts_23-2148254118.jpg",
              imageAlt: "Man using a wrench to tighten wheel nuts"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/outdoors-cobblestone-texture-with-car-wheel_23-2149432974.jpg",
              imageAlt: "Outdoors cobblestone texture with car wheel"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/professional-man-working-car-full-shot_23-2149385723.jpg",
              imageAlt: "Professional man working on car full shot"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/close-up-metallic-wheel_23-2151113144.jpg",
              imageAlt: "close up of metallic wheel"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/close-up-car-care-process_23-2149193140.jpg",
              imageAlt: "Close up on car care process"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/man-polish-car-garage_1157-36586.jpg",
              imageAlt: "Man polish a car in a garage"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/handsome-man-blue-uniform-checks-car_1157-31496.jpg",
              imageAlt: "Handsome man in a blue uniform checks the car"
            }
          ]}
        />
      </div>

      <div id="pricing-line-columns" data-webild-section="PricingLineColumns" data-webild-section-id="PricingLineColumns-1" data-section="pricing-line-columns">
        <PricingLineColumns
          title="Clear Service Pricing"
          items={[
            {
              name: "Standard Mount",
              price: "$25",
              period: "per tire",
              description: "Professional mounting and high-speed balancing for everyday cars and SUVs.",
              features: [
                "Precise wheel balancing",
                "New valve stem installation",
                "Tire pressure inspection",
                "Fast 30-minute turnaround"
              ],
              cta: {
                text: "Book Appointment",
                href: "#cta-checker-flag-1"
              },
              featured: false
            },
            {
              name: "Full Service",
              price: "$45",
              period: "per tire",
              description: "Complete tire mounting, digital wheel balancing, and comprehensive safety inspection.",
              features: [
                "Digital computerized balancing",
                "New rubber valve stem",
                "Tire rotation & mounting",
                "TPMS sensor check",
                "Safety inspection report"
              ],
              cta: {
                text: "Book Appointment",
                href: "#cta-checker-flag-1"
              },
              featured: true
            },
            {
              name: "Wheel Package",
              price: "$120",
              period: "per vehicle",
              description: "Full vehicle tire mounting, precision balancing, and wheel service.",
              features: [
                "4-wheel mount & balance",
                "Lug nut torque verification",
                "Old tire disposal",
                "Pressure calibration"
              ],
              cta: {
                text: "Book Appointment",
                href: "#cta-checker-flag-1"
              },
              featured: false
            }
          ]}
        />
      </div>

      <div id="testimonial-highlight-skip" data-webild-section="TestimonialHighlightSkip" data-webild-section-id="TestimonialHighlightSkip-1" data-section="testimonial-highlight-skip">
        <TestimonialHighlightSkip
          title="Real Customers. Real Satisfaction."
          ariaLabel="Customer Testimonials"
          interval={6000}
          items={[
            {
              name: "Alex Thomas",
              role: "Local Customer",
              quote: "Excellent tire shop! Fast and affordable service - *mounted and balanced* my tires in 30 minutes.",
              imageSrc: "https://img.b2bpic.net/free-photo/happy-mechanic-using-pressure-gauge-while-repairing-car-tire-workshop_637285-12687.jpg",
              imageAlt: "mechanic checking tire pressure"
            },
            {
              name: "Julien Alamo",
              role: "Vehicle Owner",
              quote: "Top notch shop! Friendly staff, quick turnaround, *fair pricing*, and my tires were mounted efficiently. Will return!",
              imageSrc: "https://img.b2bpic.net/free-photo/mid-adult-mechanic-using-flashlight-while-examining-car-auto-repair-shop_637285-12705.jpg",
              imageAlt: "Mid adult mechanic using flashlight while examining car in auto repair shop"
            },
            {
              name: "Holly Murphy",
              role: "Daily Driver",
              quote: "Extremely reliable service and *professional care* for my wheels. Getting my tires installed was fast and completely stress-free.",
              imageSrc: "https://img.b2bpic.net/free-photo/saleswoman-car-showroom-selling-cars_1303-25500.jpg",
              imageAlt: "woman standing by tires"
            },
            {
              name: "Tyler Bennett",
              role: "Local Driver",
              quote: "Best tire shop in the area. Honest team, *transparent pricing*, and precision wheel balancing every single visit.",
              imageSrc: "https://img.b2bpic.net/free-photo/medium-shot-man-woman-talking_23-2150171277.jpg",
              imageAlt: "man and woman talking"
            }
          ]}
        />
      </div>

      <div id="team-saturate-cards" data-webild-section="TeamSaturateCards" data-webild-section-id="TeamSaturateCards-1" data-section="team-saturate-cards">
        <TeamSaturateCards
          title="Meet Our Specialists"
          ariaLabel="Our Tire and Automotive Service Team"
          items={[
            {
              name: "Ryan Sullivan",
              role: "Master Tire Technician",
              imageSrc: "https://img.b2bpic.net/free-photo/handsome-man-blue-uniform-checks-car_1157-31505.jpg",
              imageAlt: "Handsome man in a blue uniform checks the car"
            },
            {
              name: "Olivia Morales",
              role: "Service Advisor",
              imageSrc: "https://img.b2bpic.net/free-photo/portrait-young-delivery-woman-with-clipboard-high-quality-photo_114579-62614.jpg",
              imageAlt: "Portrait of young delivery woman with clipboard. High quality photo"
            },
            {
              name: "Ethan Patel",
              role: "Wheel Specialist",
              imageSrc: "https://img.b2bpic.net/free-photo/male-mechanic-working-auto-repair-shop-car_23-2150376983.jpg",
              imageAlt: "Male mechanic working in auto repair shop on car"
            },
            {
              name: "Imogen Turner",
              role: "Lead Mechanic",
              imageSrc: "https://img.b2bpic.net/free-photo/female-mechanic-working-shop-car_23-2150169968.jpg",
              imageAlt: "Female mechanic working in the shop on a car"
            },
            {
              name: "Tyler Bennett",
              role: "Alignment Specialist",
              imageSrc: "https://img.b2bpic.net/free-photo/auto-mechanic-repairing-car-tire-while-working-workshop_637285-7616.jpg",
              imageAlt: "Auto mechanic repairing car tire while working in a workshop"
            },
            {
              name: "Holly Murphy",
              role: "Service Manager",
              imageSrc: "https://img.b2bpic.net/free-photo/portrait-female-bicycle-mechanic-tool-stand-background_613910-14670.jpg",
              imageAlt: "Portrait of female bicycle mechanic over tool stand background."
            }
          ]}
        />
      </div>

      <div id="cta-checker-flag-1" data-webild-section="CtaCheckerFlag" data-webild-section-id="CtaCheckerFlag-1" data-section="cta-checker-flag-1">
        <CtaCheckerFlag
          title="Ready to get back on the road today?"
          primaryCta={{
            text: "Book a session »",
            href: "#cta-checker-flag-1"
          }}
          secondaryCta={{
            text: "Email Service Team",
            href: "mailto:service@classiccarsandtires.com"
          }}
        />
      </div>
    </>
  );
}
