"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { nav, contact, company, products } from "@/data/site";
import { WhatsApp, ArrowRight } from "./icons";
import LanguageSwitcher from "./LanguageSwitcher";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock body scroll while the mobile menu is open.
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  const wa = `https://wa.me/${contact.whatsappNumber}?text=${encodeURIComponent(
    "Hello Arc Meridian, I'd like to request a quote."
  )}`;

  return (
    <>
      {/* Thin export strip — scrolls away */}
      <div className="topbar">
        <div className="container topbar__inner">
          <span className="topbar__line">
            <span className="topbar__dot" aria-hidden="true" />
            {company.exportLine}
            <span className="topbar__suffix"> · Export-only, worldwide</span>
          </span>
          <div className="topbar__right">
            <span className="topbar__contacts">
              <a href={`mailto:${contact.email}`}>{contact.email}</a>
              <span aria-hidden="true">·</span>
              <a href={`tel:${contact.phone.replace(/\s/g, "")}`}>{contact.phone}</a>
            </span>
            <LanguageSwitcher />
          </div>
        </div>
      </div>

      <header className={`nav ${scrolled ? "is-scrolled" : ""}`}>
        <div className="container nav__inner">
          <a href="/#top" className="nav__brand" aria-label="Arc Meridian home">
            <Image
              src="/images/logo.png"
              alt="Arc Meridian"
              width={732}
              height={219}
              priority
              className="nav__logo"
            />
          </a>

          <nav className="nav__links" aria-label="Primary">
            {nav.map((item) =>
              item.href === "/#products" ? (
                <div className="nav__item" key={item.href}>
                  <a href={item.href}>
                    {item.label}
                    <svg className="nav__chev" viewBox="0 0 24 24" aria-hidden="true">
                      <path d="m6 9 6 6 6-6" stroke="currentColor" strokeWidth="1.8" fill="none" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </a>

                  <div className="mega" role="menu">
                    <div className="container mega__inner">
                      <div className="mega__intro">
                        <span className="eyebrow">Our products</span>
                        <p className="mega__blurb">
                          Made to order across every category — with custom
                          sizes, printing and private-label available worldwide.
                        </p>
                        <a href="/#products" className="link-arrow">
                          View all products <ArrowRight />
                        </a>
                      </div>
                      <div className="mega__grid">
                        {products.map((p) => (
                          <Link className="mega__card" href={`/products/${p.id}`} key={p.id} role="menuitem">
                            <span className="mega__thumb">
                              <Image src={p.image} alt="" fill sizes="72px" />
                            </span>
                            <span className="mega__info">
                              <span className="mega__name">{p.name}</span>
                              <span className="mega__sub">{p.tags.slice(0, 2).join(" · ")}</span>
                            </span>
                          </Link>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <a key={item.href} href={item.href}>{item.label}</a>
              )
            )}
          </nav>

          <div className="nav__actions">
            <a
              href={wa}
              target="_blank"
              rel="noopener noreferrer"
              className="nav__wa"
              aria-label="Chat on WhatsApp"
            >
              <WhatsApp />
            </a>
            <a href="#contact" className="btn btn--dark nav__cta">
              Request a Quote
            </a>
            <button
              className={`burger ${open ? "is-open" : ""}`}
              onClick={() => setOpen((v) => !v)}
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
            >
              <span /><span /><span />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile menu */}
      <div className={`menu ${open ? "is-open" : ""}`} aria-hidden={!open}>
        <nav className="menu__links">
          {nav.map((item, i) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              style={{ transitionDelay: `${0.06 * i + 0.08}s` }}
            >
              <span className="menu__num">0{i + 1}</span>
              {item.label}
              <ArrowRight />
            </a>
          ))}
        </nav>
        <div className="menu__foot">
          <a href="#contact" className="btn btn--primary" onClick={() => setOpen(false)}>
            Request a Quote
          </a>
          <a href={wa} target="_blank" rel="noopener noreferrer" className="btn btn--wa">
            <WhatsApp /> WhatsApp
          </a>
        </div>
      </div>
    </>
  );
}
