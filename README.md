# DevPortfolio - Bold Creative Portfolio Website

A modern, bold, and creative portfolio website built with React 18, TypeScript, and Vite.

## ✨ Features

- **Bold Design**: Vibrant gradients, glassmorphism effects, and creative animations
- **Interactive Elements**: Framer Motion animations for smooth transitions and reveals
- **Project Showcase**: Filterable project grid with hover effects and tech stack badges
- **Resume Section**: Interactive timeline for work experience
- **Skills Visualization**: Animated skill bars with proficiency levels
- **Contact Form**: Modern contact form with EmailJS integration
- **Dark/Light Theme**: System-aware theme with localStorage persistence
- **Responsive Design**: Fully responsive across all devices
- **Error Boundary**: Graceful error handling with retry
- **Code Splitting**: Lazy-loaded routes for optimal performance
- **Lazy Loading**: Images load on demand
- **PWA Ready**: Service worker, manifest, offline support
- **SEO Optimized**: Meta tags, Open Graph, Twitter Cards, JSON-LD, sitemap
- **Accessibility**: Semantic HTML, ARIA labels, focus management
- **Tests**: 80+ unit tests with Vitest + React Testing Library

## 🚀 Tech Stack

- **React 18** - Component-based UI library
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **Framer Motion** - Animation library
- **Lucide React** - Icon library
- **CSS Custom Properties** - Theme-aware styling
- **EmailJS** - Contact form backend
- **Vitest** - Unit testing
- **ESLint** - Code quality

## 📦 Installation

```bash
cd dev-portfolio
npm install
npm run dev
```

The development server will start at `http://localhost:5173`

## 🏗️ Project Structure

```
dev-portfolio/
├── public/
│   ├── favicon.svg
│   ├── robots.txt
│   ├── 404.html
│   ├── downloads/
│   │   └── resume.pdf
│   └── images/
│       ├── profile.svg
│       ├── og-image.svg
│       └── project-*.{png,svg}
├── src/
│   ├── components/
│   │   ├── About.tsx
│   │   ├── Contact.tsx
│   │   ├── ErrorBoundary.tsx
│   │   ├── Footer.tsx
│   │   ├── Hero.tsx
│   │   ├── Navigation.tsx
│   │   ├── Projects.tsx
│   │   ├── Resume.tsx
│   │   └── *.test.tsx
│   ├── context/
│   │   ├── ThemeContext.tsx
│   │   └── ThemeContext.test.tsx
│   ├── data/
│   │   ├── projects.ts
│   │   ├── skills.ts
│   │   └── resume.ts
│   ├── test/
│   │   └── setup.ts
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
├── .github/workflows/
│   └── ci.yml
├── scripts/
│   └── generate-sitemap.js
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

## 🎨 Customization

- Edit `src/data/projects.ts` to add your projects
- Edit `src/data/skills.ts` to update your skills
- Edit `src/data/resume.ts` to update your experience
- Replace images in `public/images/` with your own
- Update `src/index.css` for color scheme changes (CSS custom properties)

## 📧 Contact Form Setup (EmailJS)

1. Create a free account at [EmailJS](https://www.emailjs.com/)
2. Add an Email Service (Gmail, Outlook, etc.)
3. Create an Email Template with these variables:
   - `{{from_name}}` - Sender's name
   - `{{from_email}}` - Sender's email
   - `{{message}}` - Message content
   - `{{to_name}}` - Your name
4. Get credentials from Account → General:
   - Public Key
   - Service ID
   - Template ID
5. Create `.env` file in `dev-portfolio/`:
```env
VITE_EMAILJS_SERVICE_ID=your_service_id
VITE_EMAILJS_TEMPLATE_ID=your_template_id
VITE_EMAILJS_PUBLIC_KEY=your_public_key
```

## 🌙 Theme System

The theme uses CSS custom properties with two modes:
- **Dark** (default): `.dark` class on `<html>`
- **Light**: `.light` class on `<html>`

Theme preference:
1. Saved to `localStorage`
2. Falls back to `prefers-color-scheme`
3. Toggle via Sun/Moon button in nav

## ♿ Accessibility

- Semantic HTML5 elements
- ARIA labels on interactive elements
- Focus visible states
- Color contrast ratios (WCAG AA)
- Keyboard navigation
- Screen reader friendly

## ⚡ Performance

- **Code Splitting**: `React.lazy` + `Suspense` for Projects, Resume, Contact
- **Lazy Images**: `loading="lazy"` on project images
- **Tree Shaking**: ES modules, no unused code
- **PWA**: Service worker caches assets
- **Compression**: Gzip/Brotli via hosting

## 🧪 Testing

```bash
npm test        # Watch mode
npm test:run    # Single run
npm test:coverage  # With coverage report
```

- 80+ tests across 8 test files
- Vitest + React Testing Library + jsdom
- Components: Hero, About, Projects, Resume, Contact, Navigation, Footer
- Context: ThemeContext

## 🔧 Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build locally |
| `npm run test` | Run tests in watch mode |
| `npm run test:run` | Run tests once |
| `npm run test:coverage` | Run tests with coverage |
| `npm run lint` | Run ESLint |

## 🤝 Deployment (Vercel)

### Quick Deploy
1. Push to GitHub
2. Import project in Vercel
3. Add environment variables in Vercel dashboard:
   - `VITE_EMAILJS_SERVICE_ID`
   - `VITE_EMAILJS_TEMPLATE_ID`
   - `VITE_EMAILJS_PUBLIC_KEY`
4. Deploy

### GitHub Actions CI/CD
The `.github/workflows/ci.yml` runs on every push:
1. **Lint & Typecheck** - TypeScript + ESLint
2. **Test** - Vitest unit tests
3. **Build** - Production build
4. **Deploy Preview** - Vercel preview on PRs
5. **Deploy Production** - Vercel production on main branch

Required GitHub Secrets:
- `VERCEL_TOKEN` - From Vercel → Settings → Tokens
- `VERCEL_ORG_ID` - From `.vercel/project.json` after `vercel link`
- `VERCEL_PROJECT_ID` - From `.vercel/project.json`

### Other Platforms
Works on any static host (Netlify, Cloudflare Pages, GitHub Pages, AWS S3 + CloudFront).

## 📄 Resume

Replace `public/downloads/resume.pdf` with your actual resume PDF. The download button in the Resume section links to it.

## 📱 PWA Features

- Installable on mobile/desktop
- Offline caching via service worker
- App manifest with icons
- Auto-update on new deployments

## 🔍 SEO

- Dynamic meta tags in `index.html`
- Open Graph & Twitter Cards
- JSON-LD structured data (Person + WebSite)
- Auto-generated `sitemap.xml`
- `robots.txt` with sitemap reference

---

Made with ❤️ for developers who appreciate bold, creative design.