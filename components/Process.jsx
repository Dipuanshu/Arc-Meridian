import { process } from "@/data/site";

export default function Process() {
  return (
    <section className="section section--navy process" id="process">
      {/* Workshop image sits behind a deep navy wash */}
      <div
        className="process__bg"
        style={{ backgroundImage: "url(/images/workshop.jpg)" }}
        aria-hidden="true"
      />
      <div className="container process__inner">
        <div className="section-head" data-reveal>
          <span className="eyebrow eyebrow--light">Export &amp; process</span>
          <h2 className="h-section process__title">
            From enquiry to your port, in six clear steps.
          </h2>
          <p className="process__lead">
            A transparent path for every order — so you always know what happens
            next, and when.
          </p>
        </div>

        <ol className="process__grid">
          {process.map((p, i) => (
            <li className="step" key={p.step} data-reveal data-reveal-delay={i * 70}>
              <span className="step__num">{p.step}</span>
              <h3 className="step__title">{p.title}</h3>
              <p className="step__body">{p.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
