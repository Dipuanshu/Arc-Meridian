import Image from "next/image";
import { company } from "@/data/site";

export default function About() {
  return (
    <section className="section section--sand about" id="about">
      <div className="container about__grid">
        <div className="about__media" data-reveal>
          <div className="about__frame about__frame--tall">
            <Image
              src="/images/about-craft.jpg"
              alt="An artisan hand-carving a decorative pattern into wood"
              width={900}
              height={1350}
              sizes="(max-width: 900px) 92vw, 42vw"
            />
          </div>
          <div className="about__frame about__frame--wide">
            <Image
              src="/images/workshop.jpg"
              alt="Carpenter shaping wood with a mallet and chisel in a workshop"
              width={900}
              height={600}
              sizes="(max-width: 900px) 92vw, 42vw"
            />
          </div>
        </div>

        <div className="about__body">
          <span className="eyebrow" data-reveal>Who we are</span>
          <h2 className="h-section" data-reveal data-reveal-delay="80">
            A craft house with an export mindset.
          </h2>
          <div className="about__prose" data-reveal data-reveal-delay="140">
            <p>
              Arc Meridian works from {company.established}, sourcing directly
              from the workshops and family artisans who have carved, painted and
              woven for generations. We bring that craft together under one roof,
              add in-house quality control, and make it ready to ship anywhere in
              the world.
            </p>
            <p>
              We are export-only. We don't run a retail counter or a wholesale
              desk in India — our entire focus is helping overseas buyers source
              handmade pieces with the consistency, documentation and timelines a
              serious import programme needs.
            </p>
          </div>

          <ul className="about__facts" data-reveal data-reveal-delay="200">
            <li>
              <strong>Direct from artisans</strong>
              <span>Workshops &amp; family makers across India</span>
            </li>
            <li>
              <strong>In-house QC</strong>
              <span>Checked against your approved sample</span>
            </li>
            <li>
              <strong>Export-ready</strong>
              <span>Documentation, labelling &amp; packing</span>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
