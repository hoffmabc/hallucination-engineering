import { SiteHeader } from "@/components/SiteHeader";

const products = [
  {
    index: "01",
    name: "StatHoops",
    category: "Basketball team platform",
    href: "https://www.stathoops.com",
    host: "stathoops.com",
    summary:
      "A hub for youth and AAU coaches: scheduling and RSVPs, film room, playbook, live stats or scorebook photo import, and Monday recaps.",
  },
  {
    index: "02",
    name: "Table & Pitch",
    category: "Youth soccer media and data",
    href: "https://tableandpitch.com",
    host: "tableandpitch.com",
    summary:
      "Youth soccer scores, news, Top Table rankings, league standings, MLS NEXT, ECNL, and Girls Academy hubs, and weekly fan picks.",
  },
] as const;

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <SiteHeader />
      <main id="main">
        <section className="hero" id="top">
          <div className="site-shell">
            <p className="kicker">Fairfax, Virginia</p>
            <h1>Hallucination Engineering</h1>
            <p className="hero-copy">
              Hallucination Engineering LLC is a small software company. We
              build SaaS products and AI-based engineering websites and apps.
            </p>
            <p className="hero-actions">
              <a className="text-link" href="#products">
                View products
                <span aria-hidden="true">→</span>
              </a>
            </p>
          </div>
        </section>

        <section className="section" id="products">
          <div className="site-shell">
            <p className="section-label">Products</p>
            <h2>StatHoops and Table & Pitch</h2>
            <div className="product-list">
              {products.map((product) => (
                <article className="product" key={product.name}>
                  <div>
                    <p className="product-index">{product.index}</p>
                    <h3 className="product-name">{product.name}</h3>
                    <p className="product-category">{product.category}</p>
                  </div>
                  <div>
                    <p className="product-copy">{product.summary}</p>
                    <a
                      className="text-link"
                      href={product.href}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {product.host}
                      <span aria-hidden="true">↗</span>
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section" id="studio">
          <div className="site-shell">
            <p className="section-label">Studio</p>
            <h2>Brian Hoffman and Aidin Hoffman</h2>
            <div className="studio-grid">
              <div className="founders">
                <div>
                  <p className="founder-name">Brian Hoffman</p>
                  <p className="founder-role">Co-founder</p>
                </div>
                <div>
                  <p className="founder-name">Aidin Hoffman</p>
                  <p className="founder-role">Co-founder</p>
                </div>
              </div>
              <div>
                <p className="studio-copy">
                  Father-and-son co-founders. They build focused software for
                  communities they care about, using AI where it helps and
                  keeping the work practical.
                </p>
                <ul className="principles">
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
                </ul>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="site-shell footer-stack">
          <p className="copyright">
            Hallucination Engineering LLC · Fairfax, Virginia
          </p>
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
          </div>
          <p className="copyright">© 2026 Hallucination Engineering LLC</p>
        </div>
      </footer>
    </>
  );
}
