import Image from "next/image";
import { customServices } from "@/data/site";
import { ArrowRight } from "./icons";

export default function Custom() {
  return (
    <section className="section custom" id="custom">
      <div className="container custom__grid">
        <div className="custom__media" data-reveal>
          <div className="custom__frame">
            <Image
              src="/images/packaging-hero.jpg"
              alt="Arc Meridian branded food-grade paper bowls — custom printed with the buyer's logo"
              width={1100}
              height={1150}
              sizes="(max-width: 900px) 92vw, 46vw"
            />
          </div>
          <div className="custom__tag">
            <span>Your brand</span>
            <strong>Printed, packed, shipped</strong>
          </div>
        </div>

        <div className="custom__body">
          <span className="eyebrow" data-reveal>Custom &amp; private label</span>
          <h2 className="h-section" data-reveal data-reveal-delay="80">
            Make it unmistakably yours.
          </h2>
          <p className="lead" data-reveal data-reveal-delay="140">
            From a single signature piece to a full private-label programme, we
            adapt sizes, finishes and branding across every division — so what
            lands on your shelf carries your name, not ours.
          </p>

          <div className="custom__cards">
            {customServices.map((s, i) => (
              <div className="custom__card" key={s.title} data-reveal data-reveal-delay={160 + i * 80}>
                <span className="custom__num">0{i + 1}</span>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </div>
            ))}
          </div>

          <a href="#contact" className="btn btn--primary custom__btn" data-reveal>
            Discuss a custom order <ArrowRight />
          </a>
        </div>
      </div>
    </section>
  );
}
