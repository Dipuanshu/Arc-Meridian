import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Contact from "@/components/Contact";
import ScrollReveal from "@/components/ScrollReveal";
import { products } from "@/data/site";
import { ArrowRight } from "@/components/icons";

// Pre-build a static page for every product category.
export function generateStaticParams() {
  return products.map((p) => ({ slug: p.id }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const p = products.find((x) => x.id === slug);
  if (!p) return { title: "Product — Arc Meridian" };
  return {
    title: `${p.name} — Arc Meridian`,
    description: p.desc,
  };
}

export default async function ProductPage({ params }) {
  const { slug } = await params;
  const p = products.find((x) => x.id === slug);
  if (!p) notFound();

  const detail = p.detail || {};
  const about = detail.about?.length ? detail.about : [p.desc];
  const gallery = detail.gallery?.length
    ? detail.gallery
    : [{ src: p.image, alt: p.imageAlt }];
  const others = products.filter((x) => x.id !== p.id);

  return (
    <>
      <Header />
      <main>
        {/* Banner */}
        <section className="pdp-hero">
          <div className="pdp-hero__bg" aria-hidden="true">
            <Image src={p.image} alt="" fill priority sizes="100vw" />
          </div>
          <div className="container pdp-hero__inner">
            <nav className="pdp-crumbs" aria-label="Breadcrumb">
              <Link href="/">Home</Link>
              <span aria-hidden="true">/</span>
              <Link href="/#products">Products</Link>
              <span aria-hidden="true">/</span>
              <span className="pdp-crumbs__current">{p.name}</span>
            </nav>
            <span className="eyebrow pdp-hero__eyebrow">Our products</span>
            <h1 className="pdp-hero__title">{p.name}</h1>
            <p className="pdp-hero__lead">{p.desc}</p>
          </div>
        </section>

        {/* About + tags */}
        <section className="section pdp-about">
          <div className="container pdp-about__grid">
            <div className="pdp-about__copy" data-reveal>
              <span className="eyebrow">About</span>
              <h2 className="h-section pdp-about__title">
                Crafted and packed for export.
              </h2>
              {about.map((para, i) => (
                <p className="pdp-about__p" key={i}>
                  {para}
                </p>
              ))}
            </div>

            <aside className="pdp-about__side" data-reveal data-reveal-delay="120">
              <span className="pdp-side__k">In this range</span>
              <ul className="pdp-tags">
                {p.tags.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
              <p className="pdp-side__note">
                Custom sizes, printing and private-label available. No prices
                shown online — we quote per order on request.
              </p>
              <Link href="/#contact" className="btn btn--primary pdp-side__cta">
                Request a Quote <ArrowRight />
              </Link>
            </aside>
          </div>
        </section>

        {/* Gallery */}
        <section className="section pdp-gallery-sec">
          <div className="container">
            <div className="section-head section-head--center" data-reveal>
              <span className="eyebrow eyebrow--center">Selected pieces</span>
              <h2 className="h-section">A closer look.</h2>
            </div>
            <div className={`pdp-gallery pdp-gallery--${Math.min(gallery.length, 3)}`}>
              {gallery.map((g, i) => (
                <figure
                  className="pdp-shot"
                  key={g.src + i}
                  data-reveal
                  data-reveal-delay={(i % 3) * 90}
                >
                  <Image
                    src={g.src}
                    alt={g.alt || p.name}
                    width={900}
                    height={700}
                    sizes="(max-width: 700px) 92vw, (max-width: 1024px) 46vw, 32vw"
                  />
                </figure>
              ))}
            </div>
          </div>
        </section>

        {/* Other categories */}
        <section className="section pdp-more">
          <div className="container">
            <div className="section-head" data-reveal>
              <span className="eyebrow">Explore more</span>
              <h2 className="h-section pdp-more__title">Other product lines.</h2>
            </div>
            <div className="pdp-more__grid">
              {others.map((o) => (
                <Link className="pdp-more__card" href={`/products/${o.id}`} key={o.id}>
                  <span className="pdp-more__thumb">
                    <Image src={o.image} alt="" fill sizes="88px" />
                  </span>
                  <span className="pdp-more__info">
                    <span className="pdp-more__name">{o.name}</span>
                    <span className="pdp-more__sub">{o.tags.slice(0, 2).join(" · ")}</span>
                  </span>
                  <ArrowRight />
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Reuse the site enquiry section */}
        <Contact />
      </main>
      <Footer />
      <ScrollReveal />
    </>
  );
}
