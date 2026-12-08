# Arc Meridian — Export Catalogue Website

A single-page, mobile-first landing site for **Arc Meridian**, an export-only
maker of wooden handicrafts, handloom homeware and food-grade packaging.
Built with **Next.js** (App Router) and React.

---

## Running the site

```bash
npm install      # first time only
npm run dev      # start the dev server  →  http://localhost:3000
```

For a production build:

```bash
npm run build
npm start
```

Deploy for free on **Vercel** (vercel.com) — connect the folder and it just works.
You own the code and the domain; point your domain at the deployment.

---

## Editing content — no developer needed

Almost everything lives in **one file:** [`data/site.js`](data/site.js).

| What you want to change | Where |
|---|---|
| Phone, WhatsApp, email, address, Alibaba link | `contact` object (top of the file) |
| Product categories, descriptions, tag chips | `products` array |
| Hero auto-slider images | `heroSlides` array |
| "Selected pieces" gallery + product codes | `gallery` array |
| Custom / private-label points | `customServices` |
| "Our promise" points | `promises` |
| Export & process steps | `process` |
| Headline stats | `stats` |

> **To add an Alibaba store button**, set `alibabaUrl` in the `contact` object to
> your store link (leave `""` to keep it hidden). The WhatsApp number must be
> digits only, in full international format (e.g. `9190XXXXXXXX`).

### Adding product photos
Drop image files into [`public/images/`](public/images/) and reference them by
path, e.g. `"/images/my-photo.jpg"`, in `data/site.js`.

---

## Notes

- **No prices online.** The site uses "Request a quote" / enquiry. The enquiry
  form pre-fills a WhatsApp message **or** an email with the buyer's details —
  no backend or database required.
- **Languages.** The top-bar selector offers 100+ languages and translates the
  whole page automatically (powered by Google Translate). Default is English —
  nothing is translated until the visitor chooses a language. Requires internet
  (it always has, since it's a live website).
- **Hero slider** auto-rotates through the images listed in `heroSlides` — no
  arrows or dots, images simply cross-fade on their own.
- **Product photos** are your own supplied images (wooden animals, serving tray,
  candle stands, branded paper bowls). The incense, frozen-fruit, ready-meal,
  jaggery, basket and craft/loom/workshop photos are free-for-commercial-use
  stock from Pexels (no attribution required) used until your own product
  photography is ready — just replace the matching files in `public/images/`.
- **Logo** is used as supplied and not redesigned. The blue accent (`#0070C0`)
  is sampled from it.

---

## Structure

```
app/            layout, metadata/SEO, global styles, favicon
components/     Header, Hero, Collections, Gallery, Custom, About,
                Process, Promise, Contact, Footer, ScrollReveal, icons
data/site.js    ← all editable content
public/images/  all images
```
