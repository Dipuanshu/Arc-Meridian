import Image from "next/image";
import Link from "next/link";
import { products } from "@/data/site";
import { ArrowRight } from "./icons";

export default function Products() {
  return (
    <section className="section products" id="products">
      <div className="container">
        <div className="section-head section-head--center" data-reveal>
          <span className="eyebrow eyebrow--center">Our products</span>
          <h2 className="h-section">One export house, a complete range.</h2>
          <p className="lead">
            From hand-made decor to food-grade packaging and ready foods — every
            line is made to order, and custom sizes, printing and private-label
            are available across the board.
          </p>
        </div>

        <div className="products__grid">
          {products.map((p, i) => (
            <article className="product" id={p.id} key={p.id} data-reveal data-reveal-delay={(i % 3) * 90}>
              <Link href={`/products/${p.id}`} className="product__frame" aria-label={p.name}>
                <Image
                  src={p.image}
                  alt={p.imageAlt}
                  width={800}
                  height={600}
                  sizes="(max-width: 700px) 92vw, (max-width: 1024px) 46vw, 30vw"
                />
              </Link>
              <div className="product__body">
                <h3 className="product__name">
                  <Link href={`/products/${p.id}`}>{p.name}</Link>
                </h3>
                <p className="product__desc">{p.desc}</p>
                <ul className="product__tags">
                  {p.tags.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
                <div className="product__ctas">
                  <Link href={`/products/${p.id}`} className="product__cta link-arrow">
                    View details <ArrowRight />
                  </Link>
                  <a href="#contact" className="product__enquire">Enquire</a>
                </div>
              </div>
            </article>
          ))}
        </div>

        <p className="products__note" data-reveal>
          Custom / private-label available on every category · Quote on request —
          no prices shown online.
        </p>
      </div>
    </section>
  );
}
