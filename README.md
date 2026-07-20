# Travia Education Consultants

Marketing website for **TRAVIA EDUCATION CONSULTANTS (PRIVATE) LIMITED** — a Shanghai-based,
Pakistan-registered study-abroad education consultancy with a strong China / Asia study focus.

## Tech stack

- **React 18 + Vite** (JavaScript / `.jsx`, no TypeScript)
- **Tailwind CSS** for all styling (no component libraries)
- **react-router-dom v6** for routing
- **Font Awesome 6** (CDN) for icons
- **Google Fonts** — Plus Jakarta Sans (headings) + Inter (body)

State is managed only with `useState` / `useReducer` / `useContext`.

## Getting started

```bash
npm install
npm run dev      # start the dev server (http://localhost:5173)
npm run build    # production build to dist/
npm run preview  # preview the production build
```

## Project structure

```
src/
  hooks/         useInView, useCountUp, useLockBodyScroll
  components/
    layout/      Navbar, Footer, Layout, ScrollToTop, PageTransition
    ui/          Modal, Button, Tabs, Accordion, Carousel, Toast, Lightbox, Counter, ...
    sections/    Hero, TrustBar, cards, CTABand, ContactForm, AssessmentWizard, ...
  data/          site, destinations, services, testimonials, faqs, insights
  pages/         Home, About, Services, Destinations, DestinationDetail,
                 Assessment, Insights, InsightDetail, Contact, NotFound
  assets/images/ all images (committed locally, referenced via imports)
```

## Routes

| Path                     | Page                            |
| ------------------------ | ------------------------------- |
| `/`                      | Home                            |
| `/about`                 | About                           |
| `/services`              | Services                        |
| `/destinations`          | Destinations                    |
| `/destinations/:slug`    | Destination detail              |
| `/assessment`            | Eligibility assessment wizard   |
| `/insights`              | Insights / guides               |
| `/insights/:slug`        | Insight detail                  |
| `/contact`               | Contact                         |
| `*`                      | 404 Not Found                   |

## Notes

- All images live in `src/assets/images/` and are imported locally (no runtime hotlinking),
  with an `onError` fallback to `fallback.jpg`.
- Forms open pre-filled WhatsApp messages via `encodeURIComponent`, with an email fallback.
- The destination list, program mix and insight articles are sensible defaults built around
  Travia's China focus — swap in the real partner countries, universities and programs as needed.
- SPA deployment note: configure your host to rewrite unknown routes to `index.html` so that
  dynamic routes (e.g. `/destinations/china`) resolve on hard refresh.
