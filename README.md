# Infinite Fitness — Premium Gym Landing Page

A high-converting, visually stunning gym landing page built with **React + Vite + Tailwind CSS + Framer Motion**.

Dark navy + electric blue/cyan theme. Professional, modern, and conversion-focused with smooth animations.

---

## Tech Stack

- **React 18** (functional components + hooks)
- **Vite** (lightning-fast dev/build)
- **Tailwind CSS** (utility-first styling, custom theme)
- **Framer Motion** (scroll/page animations)
- **React Icons** (icon set)

---

## Sections

1. **Hero** — Full-screen, bold typography, animated CTAs, live stats
2. **About** — Image stack + feature highlights with icons
3. **Services** — 4-card grid: Weight Training / Cardio / PT / Group Classes
4. **Why Choose Us** — 6 reasons with hover-animated icon cards
5. **Gallery** — Asymmetric image grid with zoom & overlay reveal
6. **Pricing** — 3 tiers with “Most Popular” highlight and feature lists
7. **Testimonials** — Auto-playing carousel with avatars + ratings
8. **CTA** — Strong emotional close-out with dual buttons
9. **Footer** — Logo, contact, socials, quick links

Bonus: Sticky navbar, scroll-to-section smooth scrolling, scroll-to-top FAB, intro loader.

---

## Run Locally

```bash
# 1. install dependencies
npm install

# 2. start the dev server (opens at http://localhost:5173)
npm run dev

# 3. production build
npm run build
npm run preview
```

> Requires Node.js 18+.

---

## Replacing Images & Logo

All images are referenced from a single source of truth: [`src/assets/images.js`](src/assets/images.js).

### Logo

Drop your logo file at:

```
public/ logo.png
```

(Already wired into Navbar, Footer, and the favicon.)

### Gym photos

Place your photos in `public/images/` and update paths in `src/assets/images.js`:

```js
export const images = {
  logo: "/ logo.png",
  hero: "/images/hero.jpg",
  about: ["/images/about-1.jpg", "/images/about-2.jpg"],
  gallery: [
    "/images/gallery-1.jpg",
    "/images/gallery-2.jpg",
    // ...
  ],
  testimonialAvatars: [
    "/images/avatar-1.jpg",
    // ...
  ],
};
```

You only edit one file — every component picks the new images up automatically.

---

## Customization

| What                            | Where                                              |
| ------------------------------- | -------------------------------------------------- |
| Brand colors (primary / accent) | `tailwind.config.js` → `theme.extend.colors.brand` |
| Global theme & gradients        | `src/index.css`                                    |
| Section copy / content          | `src/components/<Section>.jsx`                     |
| Pricing tiers                   | `src/components/Pricing.jsx` → `PLANS`             |
| Testimonials                    | `src/components/Testimonials.jsx` → `REVIEWS`      |
| Nav links                       | `src/components/Navbar.jsx` → `NAV_LINKS`          |
| Contact info                    | `src/components/Footer.jsx`                        |

---

## Project Structure

```
gym website/
├── public/
│   └──  logo.png              ← drop your logo here
├── src/
│   ├── assets/
│   │   └── images.js         ← single source for all image paths
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── Hero.jsx
│   │   ├── About.jsx
│   │   ├── Services.jsx
│   │   ├── WhyChooseUs.jsx
│   │   ├── Gallery.jsx
│   │   ├── Pricing.jsx
│   │   ├── Testimonials.jsx
│   │   ├── CTASection.jsx
│   │   ├── Footer.jsx
│   │   ├── Loader.jsx
│   │   └── ScrollTop.jsx
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── package.json
├── tailwind.config.js
├── postcss.config.js
└── vite.config.js
```

---

## Performance

- Lazy-loaded gallery / about images
- Google Fonts preconnected
- Framer Motion `whileInView` triggers (no layout thrash)
- Tree-shaken icon imports
- Responsive images served directly (swap to local optimized assets when ready)

---

## Responsiveness

Tested layouts for: **Mobile (375+), Tablet (768+), Desktop (1024+), Large (1440+)**.
Hamburger menu kicks in below `lg` breakpoint.

---

Built to convert. Ship it. 🔥
