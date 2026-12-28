import Image from "next/image";
import { HeroCanvasGate } from "@/components/HeroCanvasGate";
import { InquiryForm } from "@/components/InquiryForm";
import { ProductShowcase } from "@/components/ProductShowcase";
import { SiteHeader } from "@/components/SiteHeader";

const founders = [
  {
    name: "Brian Hoffman",
    role: "Co-founder",
    image: "/images/founder-brian-headshot.jpg",
    alt: "Brian Hoffman, co-founder of Hallucination Engineering",
  },
  {
    name: "Aidin Hoffman",
    role: "Co-founder",
    image: "/images/founder-aidin.jpg",
    alt: "Aidin Hoffman, co-founder of Hallucination Engineering",
  },
] as const;

const services = [
  {
    title: "SaaS Products & Full-Stack Apps",
    copy: "End-to-end web and mobile applications built to ship and scale.",
  },
  {
    title: "AI-Native Engineering & Automation",
    copy: "LLM features, computer-vision pipelines, and custom agentic workflows where AI earns its keep.",
  },
  {
    title: "High-Craft Interactive Websites",
    copy: "Custom engineering sites with WebGL, sharp design, and technical SEO.",
  },
  {
    title: "Zero-to-One MVPs & Prototypes",
    copy: "Fast, pragmatic architecture to take an idea from concept to live production.",
  },
] as const;

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <div className="optical-stage" aria-hidden="true">
        <HeroCanvasGate />
      </div>
      <SiteHeader />
      <main id="main">
        <section className="hero" id="top">
          <div className="site-shell hero-copyblock">
            <p className="kicker">Fairfax, Virginia</p>
            <h1>Hallucination Engineering</h1>
            <p className="hero-copy">
              Hallucination Engineering LLC is a small, local software company.
              We build SaaS products and AI-based engineering websites and apps.
            </p>
            <p className="hero-actions">
              <a className="text-link" href="#products">
                View products
              </a>
              <a className="text-link" href="#contact">
                Build something with us
              </a>
            </p>
          </div>
        </section>

        <section className="section" id="products">
          <div className="site-shell">
            <p className="kicker">Products</p>
            <h2>StatHoops and Table & Pitch</h2>
            <div className="product-grid">
              <ProductShowcase
                name="StatHoops"
                category="Basketball team platform"
                href="https://www.stathoops.com"
                host="stathoops.com"
                summary="Basketball team platform for youth and AAU coaches: scheduling and RSVPs, film room, playbook, live stats or AI scorebook photo import, and Monday recaps."
                image="/images/stathoops.png"
                alt="StatHoops live broadcast console"
              />
              <ProductShowcase
                name="Table & Pitch"
                category="Youth soccer media and data"
                href="https://tableandpitch.com"
                host="tableandpitch.com"
                summary="Youth soccer media and data: scores, news, Top Table rankings, league standings, MLS NEXT, ECNL, and Girls Academy hubs, and weekly fan picks."
                image="/images/tableandpitch.png"
                alt="Table and Pitch Homegrown U15 Top Table power rankings board"
              />
            </div>
          </div>
        </section>

        <section className="section" id="services">
          <div className="site-shell">
            <p className="kicker">Services</p>
            <h2>What We Build</h2>
            <div className="service-grid">
              {services.map((service, index) => (
                <article className="service-card" key={service.title}>
                  <p className="kicker">{String(index + 1).padStart(2, "0")}</p>
                  <h3>{service.title}</h3>
                  <p>{service.copy}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section" id="studio">
          <div className="site-shell">
            <p className="kicker">Studio</p>
            <h2>Brian Hoffman and Aidin Hoffman</h2>
            <p className="studio-copy">
              Father-and-son co-founders building focused software for
              communities they care about.
            </p>
            <div className="studio-grid">
              <div className="founders">
                {founders.map((founder) => (
                  <article className="founder-card" key={founder.name}>
                    <div className="founder-photo-frame">
                      <Image
                        src={founder.image}
                        alt={founder.alt}
                        fill
                        className="founder-photo"
                        sizes="(min-width: 900px) 16rem, 46vw"
                      />
                    </div>
                    <div>
                      <p className="founder-name">{founder.name}</p>
                      <p className="founder-role">{founder.role}</p>
                    </div>
                  </article>
                ))}
              </div>
              <ol className="principles">
                <li>
                  <span>01</span>
                  Built for real workflows.
                </li>
                <li>
                  <span>02</span>
                  AI where it earns its keep.
                </li>
                <li>
                  <span>03</span>
                  Built and maintained in-house.
                </li>
              </ol>
            </div>
          </div>
        </section>

        <section className="section" id="contact">
          <div className="site-shell inquiry-shell">
            <div>
              <p className="kicker">Contact</p>
              <h2>Build something with us</h2>
              <p className="studio-copy">
                Tell us what you are building. We read every note from the
                studio in Fairfax, Virginia.
              </p>
            </div>
            <InquiryForm />
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="site-shell footer-stack">
          <p>Hallucination Engineering LLC · Fairfax, Virginia</p>
          <div className="footer-links">
            <a
              href="https://www.stathoops.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              StatHoops
            </a>
            <a
              href="https://tableandpitch.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              Table & Pitch
            </a>
            <a href="#contact">Contact</a>
          </div>
          <p>© 2026 Hallucination Engineering LLC</p>
        </div>
      </footer>
    </>
  );
}
