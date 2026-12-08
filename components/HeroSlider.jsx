"use client";

import { useState, useEffect } from "react";
import Image from "next/image";

/**
 * Auto-rotating cross-fade image slider. No controls, no dots — images simply
 * change on their own. Same frame/size for every image.
 */
export default function HeroSlider({ slides, interval = 3800 }) {
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (!slides || slides.length <= 1) return;
    const id = setInterval(
      () => setActive((p) => (p + 1) % slides.length),
      interval
    );
    return () => clearInterval(id);
  }, [slides, interval]);

  return (
    <div className="slider">
      {slides.map((s, idx) => (
        <div
          key={s.src}
          className={`slider__slide ${idx === active ? "is-active" : ""}`}
          aria-hidden={idx !== active}
        >
          <Image
            src={s.src}
            alt={s.alt}
            fill
            priority={idx === 0}
            sizes="(max-width: 880px) 90vw, 46vw"
          />
        </div>
      ))}
    </div>
  );
}
