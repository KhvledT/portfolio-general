Portfolio General (React + Vite + Tailwind)

A modern, bilingual (English/Arabic) portfolio template built with React, Vite, and TailwindCSS. It includes Dark/Light themes, accessible design, smooth animations (Framer Motion + AOS), reusable sections, and a clean "Earthy Modern" design system suitable for any profession.

Features
- Bilingual: English and Arabic via react-i18next (RTL/LTR handled)
- Theme: Dark/Light mode with CSS variables and a theme toggle
- Routing: React Router v6 with dedicated pages (Home, About, Services, Projects, FAQ, Contact)
- Animations: Framer Motion (hero) + AOS (scroll-in sections)
- Design System: Earthy Modern palette, Poppins font, consistent buttons and cards
- Accessibility: Skip-to-content link, high contrast, semantic HTML
- Performance: Vite dev/build, Tailwind JIT utilities
- Content Management: Centralized bilingual copy and image URLs in src/data/fakeData.js
- UX: Always-solid navbar, full-width layout, smooth scroll-to-top on route change

Getting Started
Prerequisites
- Node.js 18+ and npm (or pnpm/yarn)

Install
```
npm install
```

Develop
```
npm run dev
```
- App runs on http://localhost:5173 by default

Build
```
npm run build
```
- Outputs to dist/

Preview (serve production build)
```
npm run preview
```

Project Structure
```
.
├─ index.html
├─ package.json
├─ vite.config.js
├─ tailwind.config.js (if present) / Tailwind via index.css
├─ src/
│  ├─ main.jsx                # App bootstrap
│  ├─ App.jsx                 # Router (+ ConfigProvider)
│  ├─ i18n.js                 # i18next setup, resources, dir/lang handling
│  ├─ index.css               # Tailwind and CSS variables (themes)
│  ├─ assets/                 # Static images (e.g., hero/services backgrounds)
│  ├─ data/
│  │  └─ fakeData.js         # Centralized EN/AR copy and image URLs
│  ├─ hooks/
│  │  └─ useTheme.js         # Dark/Light mode logic
│  ├─ context/
│  │  └─ ConfigContext.jsx   # Global config (e.g., reviews toggle)
│  ├─ layouts/
│  │  └─ MainLayout.jsx      # Navbar + Home Hero + Outlet + Footer + scroll-to-top
│  ├─ components/
│  │  ├─ Navbar.jsx          # Solid header, language/theme toggles
│  │  ├─ Footer.jsx          # Compact footer with links + socials
│  │  ├─ SectionHeading.jsx  # Consistent section heading
│  │  ├─ SectionDivider.jsx  # Subtle divider (optional use)
│  │  ├─ ui/
│  │  │  └─ Button.jsx       # Link-or-button, primary/secondary variants
│  │  └─ sections/
│  │     ├─ Hero.jsx         # Full-bleed hero with overlay and CTA
│  │     ├─ About.jsx        # Image + text + feature bullets
│  │     ├─ Services.jsx     # Service cards from fakeData
│  │     ├─ Projects.jsx     # Project cards from fakeData
│  │     ├─ Info.jsx         # Centered info callout
│  │     ├─ Testimonials.jsx # Optional; toggle on Home
│  │     └─ ContactSection.jsx # Contact form
│  └─ pages/
│     ├─ Home.jsx            # Assembles sections (About, Services, Info, Projects, CTA)
│     ├─ AboutPage.jsx       # Detailed About (values, timeline, skills, stats, CTA)
│     ├─ ServicesPage.jsx    # Chips, services, packages, process
│     ├─ ProjectsPage.jsx    # Filters, featured case study, gallery, tech & results, callout
│     ├─ FAQPage.jsx         # Grouped accordions, resources, support CTA
│     └─ Contact.jsx         # Contact page hosting ContactSection
```

Internationalization (EN/AR)
- i18n config is in src/i18n.js.
- Direction and lang attribute are applied automatically on language change.
- Navbar labels use i18n keys (t('nav.*')).
- Most display content uses fakeData[i18n.language] for easy editing.

Adding/Editing Content
- Edit src/data/fakeData.js.
- Keep EN and AR sections in sync.
- Example keys:
  - Global: heroTitle, heroSubtitle, heroImage, services, projects, testimonials, ctaTitle, ctaButton
  - Home: home.reviewsShow, home.reviewsHide, optional home.ctaTitle, home.ctaButton
  - Pages: aboutPage, servicesPage, projectsPage, faqPage with their titles, subtitles, lists, and sections

Theming
- CSS variables define tokens (e.g., --bg, --text, --primary, --secondary, --accent, --border-color).
- Light/Dark values are set in index.css under :root and .dark.
- useTheme toggles the .dark class.
- Tailwind utilities reference variables (e.g., bg-[var(--secondary)]).

Layout & Routing
- MainLayout.jsx renders Navbar, optional Hero (Home only), Outlet, and Footer.
- Smooth scroll-to-top runs on each route change.
- Routes are defined in App.jsx using React Router v6:
  - / (Home)
  - /about, /services, /projects, /faq, /contact

Components Overview
- Navbar.jsx: solid background, language (EN/AR) switch, theme toggle, active link pill styling.
- Footer.jsx: compact layout: brand, links (localized), socials.
- Button.jsx: renders <Link> when to is provided, otherwise <button>.
- Sections are functional and data-driven; they read titles/items from fakeData.

Animations
- AOS: Initialized in sections (e.g., useEffect(() => AOS.init({...}))).
- Framer Motion: Used in Hero.jsx for entrance animation.

Accessibility
- Skip-to-content link for keyboard users.
- High-contrast tokens and large hit targets.
- Proper dir and lang attributes applied on language change.

Configuration
- ConfigContext.jsx exposes reviewsEnabled and toggleReviews (persisted to localStorage) to show/hide testimonials on Home.

Customize This Template
- Brand: Update brand name/icon in Navbar.jsx and Footer.jsx.
- Colors: Adjust CSS variables in index.css (both light and dark sections).
- Content: Edit src/data/fakeData.js for EN/AR copy and images.
- Pages/Sections: Modify or add sections under src/components/sections/ and compose them in page files under src/pages/.
- Images: Replace assets in src/assets/imgs/ or use external URLs in fakeData.

Deployment
- Static hosting friendly (Netlify, Vercel, GitHub Pages, etc.).
- Build with npm run build, deploy the dist/ directory.

Scripts
- dev — start Vite dev server
- build — production build
- preview — preview the production build

License
Provide your chosen license text here.

If you have questions or need help customizing, feel free to open an issue or contact the author.
# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
