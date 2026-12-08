import { company, stats, heroSlides } from "@/data/site";
import { ArrowRight, Check, Globe } from "./icons";
import HeroSlider from "./HeroSlider";

export default function Hero() {
  return (
    <section className="hero" id="top">
      <div className="container hero__grid">
        <div className="hero__copy">
          <span className="eyebrow" data-reveal>
            {company.exportLine} · {company.established}
          </span>

          <h1 className="display hero__title" data-reveal data-reveal-delay="80">
            Handcrafted in India,
            <br /> made for the <em>world's</em> shelves.
          </h1>

          <p className="lead hero__lead" data-reveal data-reveal-delay="160">
            Arc Meridian is an export-only house for handicrafts &amp; handloom,
            incense, food-grade packaging and ready foods — made to order for
            importers, retailers and distributors worldwide.
          </p>

          <div className="hero__cta" data-reveal data-reveal-delay="220">
            <a href="#contact" className="btn btn--primary">
              Request a Quote <ArrowRight />
            </a>
            <a href="#products" className="btn btn--ghost">
              View Products
            </a>
          </div>

          <div className="hero__assurance" data-reveal data-reveal-delay="300">
            <span><Check /> Export-only, worldwide shipping</span>
            <span><Check /> Custom &amp; private-label</span>
            <span><Check /> Full export documentation</span>
          </div>
        </div>

        <div className="hero__media" data-reveal data-reveal-delay="140">
          <div className="hero__frame">
            <span className="hero__knot">
              <Globe /> Exporting from India
            </span>
            <HeroSlider slides={heroSlides} />
          </div>
          <div className="hero__badge">
            <strong>150+</strong>
            <span>Export-ready products</span>
          </div>
        </div>
      </div>

      <div className="stats">
        <div className="container stats__grid">
          {stats.map((s, i) => (
            <div className="stats__item" key={s.label} data-reveal data-reveal-delay={i * 70}>
              <div className="stats__value">{s.value}</div>
              <div className="stats__label">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
