import Link from "next/link";
import { nav, contact, company, products } from "@/data/site";
import { WhatsApp, Globe } from "./icons";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="footer">
      <div className="container footer__top">
        <div className="footer__brand">
          <a href="/#top" className="footer__wordmark" aria-label="Arc Meridian">
            <span className="footer__mark" aria-hidden="true" />
            ARC MERIDIAN
          </a>
          <p className="footer__tag">
            Export-only supplier of handicrafts &amp; handloom, incense, food-grade
            packaging, frozen &amp; ready foods and more. {company.exportLine}.
          </p>
          <div className="footer__social">
            <a href={`https://wa.me/${contact.whatsappNumber}`} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp">
              <WhatsApp />
            </a>
            {contact.alibabaUrl ? (
              <a href={contact.alibabaUrl} target="_blank" rel="noopener noreferrer" aria-label="Alibaba store">
                <Globe />
              </a>
            ) : null}
          </div>
        </div>

        <nav className="footer__col">
          <h4>Explore</h4>
          <ul>
            {nav.map((n) => (
              <li key={n.href}><a href={n.href}>{n.label}</a></li>
            ))}
          </ul>
        </nav>

        <nav className="footer__col">
          <h4>Products</h4>
          <ul>
            {products.map((p) => (
              <li key={p.id}><Link href={`/products/${p.id}`}>{p.name}</Link></li>
            ))}
          </ul>
        </nav>

        <div className="footer__col">
          <h4>Contact</h4>
          <ul>
            <li><a href={`mailto:${contact.email}`}>{contact.email}</a></li>
            <li><a href={`tel:${contact.phone.replace(/\s/g, "")}`}>{contact.phone}</a></li>
            {contact.company ? <li>{contact.company}</li> : null}
            <li>{contact.address}</li>
          </ul>
          <a href="#contact" className="btn btn--light footer__cta">Request a Quote</a>
        </div>
      </div>

      <div className="container footer__bottom">
        <span>© {year} {company.name}. All rights reserved.</span>
        <span className="footer__made">Handcrafted in India · Exported worldwide</span>
      </div>
    </footer>
  );
}
