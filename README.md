# DevPortfolio - Bold Creative Portfolio Website

A modern, bold, and creative portfolio website built with React, TypeScript, and Vite.

## ✨ Features

- **Bold Design**: Vibrant gradients, glassmorphism effects, and creative animations
- **Interactive Elements**: Framer Motion animations for smooth transitions and reveals
- **Project Showcase**: Filterable project grid with hover effects and tech stack badges
- **Resume Section**: Interactive timeline for work experience
- **Skills Visualization**: Animated skill bars with proficiency levels
- **Contact Form**: Modern contact form with validation
- **Responsive Design**: Fully responsive across all devices

## 🚀 Tech Stack

- **React 18** - Component-based UI library
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **Framer Motion** - Animation library
- **Lucide React** - Icon library
- **CSS Modules** - Styling with gradients and animations

## 📦 Installation

```bash
cd D:\Portfolio/dev-portfolio
npm install
npm run dev
```

The development server will start at `http://localhost:5173`

## 🏗️ Project Structure

```
dev-portfolio/
├── public/
│   ├── favicon.svg
│   ├── downloads/
│   │   └── resume.pdf
│   └── images/
│       ├── profile.jpg
│       └── project-*.png
├── src/
│   ├── components/
│   │   ├── About.tsx
│   │   ├── Contact.tsx
│   │   ├── Footer.tsx
│   │   ├── Hero.tsx
│   │   ├── Navigation.tsx
│   │   ├── Projects.tsx
│   │   └── Resume.tsx
│   ├── data/
│   │   ├── projects.ts
│   │   ├── skills.ts
│   │   └── resume.ts
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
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
- Update `src/index.css` for color scheme changes

## 📄 Resume

The resume section can be downloaded from the built site. Replace `public/downloads/resume.pdf` with your actual resume PDF.

## 🤝 Deployment

Build for production:
```bash
npm run build
```

The build output goes to the `dist/` folder, ready for deployment to any static hosting service (Vercel, Netlify, GitHub Pages, etc.).

## 📋 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build locally

---

Made with ❤️ for developers who appreciate bold, creative design.