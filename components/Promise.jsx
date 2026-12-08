import { promises } from "@/data/site";
import { Hand, Globe, Thread, Check } from "./icons";

const icons = [Hand, Globe, Thread, Check];

export default function Promise() {
  return (
    <section className="section promise">
      <div className="container">
        <div className="section-head section-head--center" data-reveal>
          <span className="eyebrow eyebrow--center">Our promise</span>
          <h2 className="h-section">Why importers choose Arc Meridian.</h2>
        </div>

        <div className="promise__grid">
          {promises.map((p, i) => {
            const Icon = icons[i % icons.length];
            return (
              <div className="promise__card" key={p.title} data-reveal data-reveal-delay={i * 80}>
                <span className="promise__icon"><Icon /></span>
                <h3>{p.title}</h3>
                <p>{p.body}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
