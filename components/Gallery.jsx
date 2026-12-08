"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { gallery } from "@/data/site";

function perViewFor(w) {
  return w < 560 ? 1 : w < 920 ? 2 : 3;
}

export default function Gallery() {
  const total = gallery.length; // 9
  const [perView, setPerView] = useState(3);
  const [page, setPage] = useState(0);
  const pausedRef = useRef(false);
  const pages = Math.max(1, Math.ceil(total / perView));

  useEffect(() => {
    const onResize = () => setPerView(perViewFor(window.innerWidth));
    onResize();
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  // Keep the current page valid when the visible count changes.
  useEffect(() => {
    setPage((p) => Math.min(p, Math.ceil(total / perView) - 1));
  }, [perView, total]);

  // Auto-advance to the next page (pauses while the user hovers the slider).
  useEffect(() => {
    if (pages <= 1) return;
    const id = setInterval(() => {
      if (!pausedRef.current) setPage((p) => (p + 1) % pages);
    }, 4000);
    return () => clearInterval(id);
  }, [pages]);

  const next = () => setPage((p) => (p + 1) % pages);
  const prev = () => setPage((p) => (p - 1 + pages) % pages);

  return (
    <section className="section section--sand gallery">
      <div className="container">
        <div className="gallery__head" data-reveal>
          <div>
            <span className="eyebrow">Selected pieces</span>
            <h2 className="h-section">A closer look at the detail.</h2>
          </div>
          <p className="gallery__note">
            Every item has a code. Share it with us for sizes, finishes, MOQ and
            a quote — more photos of any piece are available on request.
          </p>
        </div>

        <div
          className="slider3"
          data-reveal
          onMouseEnter={() => (pausedRef.current = true)}
          onMouseLeave={() => (pausedRef.current = false)}
        >
          <div className="slider3__viewport">
            <div
              className="slider3__track"
              style={{
                "--per": perView,
                transform: `translateX(calc((-100% - var(--gap)) * ${page}))`,
              }}
            >
              {gallery.map((g, i) => (
                <article className="card3" key={i}>
                  <div className="card3__frame">
                    <Image
                      src={g.image}
                      alt={g.title}
                      fill
                      sizes="(max-width: 560px) 86vw, (max-width: 920px) 44vw, 30vw"
                    />
                    <span className="card3__code">{g.code}</span>
                  </div>
                  <div className="card3__body">
                    <h3 className="card3__title">{g.title}</h3>
                    <p className="card3__meta">{g.meta}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>

          <button
            className="slider3__arrow slider3__arrow--prev"
            onClick={prev}
            aria-label="Previous"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="m15 6-6 6 6 6" stroke="currentColor" strokeWidth="1.8" fill="none" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
          <button
            className="slider3__arrow slider3__arrow--next"
            onClick={next}
            aria-label="Next"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="m9 6 6 6-6 6" stroke="currentColor" strokeWidth="1.8" fill="none" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>

          <div className="slider3__dots">
            {Array.from({ length: pages }).map((_, i) => (
              <button
                key={i}
                className={`dot ${i === page ? "is-on" : ""}`}
                onClick={() => setPage(i)}
                aria-label={`Page ${i + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
