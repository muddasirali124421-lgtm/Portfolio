# Alex.Dev - Premium Portfolio Website

A modern, high-end personal portfolio website for a freelance web developer targeting international clients (USA, UK, Canada).

## Tech Stack

- **React 18** + **TypeScript** - Modern UI development
- **Vite** - Fast build tooling
- **Tailwind CSS** - Utility-first styling
- **Framer Motion** - Smooth animations and transitions
- **Lucide React** - Beautiful icons

## Features

### Design
- Dark theme with glassmorphism effects
- Smooth gradients (purple, blue, neon accents)
- Fully responsive (mobile-first)
- Premium UI inspired by award-winning websites
- Custom scrollbar and selection styling

### Sections
1. **Hero** - Full-screen with animated 3D illustration, gradient background, and floating particles
2. **About** - Professional intro with animated skill progress bars
3. **Services** - 4 service cards with hover animations
4. **Portfolio** - 6 project showcases with hover zoom effects
5. **Why Choose Me** - 4 key differentiators with animated icons
6. **Testimonials** - Client carousel with smooth transitions
7. **Contact** - Functional form with validation
8. **Footer** - Minimal design with social links

### Animations (Framer Motion)
- Loading screen with rotating elements
- Fade-in on scroll for all sections
- Hover effects on cards and buttons
- Button animations with scale transforms
- Section transitions
- Smooth scrolling navigation
- Floating particles background
- Sticky navbar with blur effect
- Mobile menu slide animation

### SEO Optimized
- Meta tags for description, keywords, author
- Open Graph tags for social sharing
- Semantic HTML structure
- Fast loading with optimized assets

## Project Structure

```
portfolio/
├── public/
├── src/
│   ├── components/
│   │   ├── FloatingParticles.tsx  # Animated background particles
│   │   ├── LoadingScreen.tsx      # Page loading animation
│   │   ├── Navbar.tsx             # Sticky navigation with mobile menu
│   │   └── SectionWrapper.tsx     # Reusable section container
│   ├── sections/
│   │   ├── Hero.tsx               # Hero section with CTA
│   │   ├── About.tsx              # About me + skills
│   │   ├── Services.tsx           # Service cards
│   │   ├── Portfolio.tsx          # Project gallery
│   │   ├── WhyChooseMe.tsx        # Value propositions
│   │   ├── Testimonials.tsx       # Client reviews carousel
│   │   ├── Contact.tsx            # Contact form
│   │   └── Footer.tsx             # Footer with links
│   ├── App.tsx                    # Main app component
│   ├── main.tsx                   # Entry point
│   ├── index.css                  # Global styles + Tailwind
│   └── vite-env.d.ts              # TypeScript types
├── index.html                     # HTML template with SEO
├── package.json                   # Dependencies
├── tailwind.config.js             # Tailwind customization
├── postcss.config.js              # PostCSS config
├── tsconfig.json                  # TypeScript config
└── vite.config.ts                 # Vite config
```

## Getting Started

### Prerequisites
- Node.js 18+ installed
- npm or yarn

### Installation

1. **Install dependencies:**
```bash
npm install
```

2. **Start development server:**
```bash
npm run dev
```

3. **Build for production:**
```bash
npm run build
```

4. **Preview production build:**
```bash
npm run preview
```

## Customization

### Personal Information
Update the following files with your information:
- `index.html` - Meta tags, title, SEO
- `src/sections/Hero.tsx` - Name, headline, stats
- `src/sections/About.tsx` - Bio, skills, experience
- `src/sections/Contact.tsx` - Email, social links
- `src/sections/Footer.tsx` - Brand, social links

### Styling
- **Colors**: Edit `tailwind.config.js` - custom colors under `theme.extend.colors`
- **Gradients**: Modify gradient classes in component files
- **Animations**: Adjust Framer Motion props in components

### Projects
Update the `projects` array in `src/sections/Portfolio.tsx` with your actual projects:
```typescript
{
  title: 'Your Project',
  description: 'Description...',
  image: 'your-image-url',
  tags: ['React', 'TypeScript'],
  liveUrl: 'https://...',
  githubUrl: 'https://...',
  featured: true/false,
}
```

### Testimonials
Update the `testimonials` array in `src/sections/Testimonials.tsx`:
```typescript
{
  name: 'Client Name',
  role: 'Position, Company',
  location: 'City, Country',
  image: 'client-photo-url',
  content: 'Testimonial text...',
  rating: 5,
}
```

## Deployment

### Vercel (Recommended)
1. Push to GitHub
2. Connect to Vercel
3. Deploy automatically

### Netlify
1. Build: `npm run build`
2. Deploy `dist/` folder

### Manual
Upload the contents of `dist/` folder after building to any static hosting.

## Performance Optimizations

- Lazy loading with React.lazy()
- Optimized images from Unsplash CDN
- Smooth scroll behavior
- Hardware-accelerated animations
- Minimal dependencies

## Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## License

MIT License - feel free to use for personal or commercial projects.

---

Built with passion for delivering premium web experiences.
