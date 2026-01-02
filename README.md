# Forge - Company Website with Client Portal

A modern, responsive website built with React, TypeScript, and Vite. This project includes public-facing pages and a client admin panel for project transparency.

## Features

### Public Pages
- **Home Page**: 
  - Hero section with Three.js 3D animation (lazy-loaded)
  - Services overview
  - Company metrics & achievements (animated counters)
  - Featured projects
  - Testimonials
  - Call-to-action sections
- **Company Page**: 
  - About us section with scroll-based animations
  - Mission/vision with fade-in effects
  - Company values
  - Interactive timeline with scroll triggers
- **Contact Page**: 
  - Contact form with validation
  - Google Maps integration
  - reCAPTCHA spam protection
  - API-based form submission (ready for backend)

### Client Portal
- **Authentication**: Secure client login system
- **Dashboard**: Read-only project overview with:
  - Project status and progress tracking
  - Milestones with status indicators
  - Deliverables (view-only access)

### Common Components
- Responsive header/navigation
- Footer with links and social media
- Reusable button components
- Typography and spacing system
- Color palette and design tokens

## Technology Stack

- **React 18** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **React Router** - Client-side routing
- **React Hook Form** - Form handling and validation
- **Three.js** - 3D graphics and animations
- **@react-three/fiber** - React renderer for Three.js
- **@react-three/drei** - Useful helpers for react-three-fiber
- **Google Maps API** - Map integration
- **reCAPTCHA** - Spam protection

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open your browser and navigate to `http://localhost:5173`

### Build for Production

```bash
npm run build
```

The production build will be in the `dist` directory.

### Preview Production Build

```bash
npm run preview
```

## Project Structure

```
forge/
├── src/
│   ├── components/
│   │   ├── auth/          # Authentication components
│   │   ├── client/        # Client dashboard components
│   │   ├── common/        # Reusable components (Header, Footer, Button)
│   │   ├── company/       # Company page components
│   │   ├── contact/       # Contact page components
│   │   └── home/          # Home page components
│   ├── pages/             # Page components
│   ├── utils/             # Utility functions (auth, etc.)
│   ├── App.tsx            # Main app component with routing
│   ├── main.tsx           # Entry point
│   └── index.css          # Global styles and design tokens
├── index.html
├── package.json
├── tsconfig.json
└── vite.config.ts
```

## Demo Credentials

For testing the client portal:

- **Email**: `client@example.com`
- **Password**: `password123`

Or:

- **Email**: `demo@forge.com`
- **Password**: `demo123`

## Features in Detail

### Responsive Design
- Mobile-first approach
- Breakpoints for tablet and desktop
- Touch-friendly navigation

### Accessibility
- Semantic HTML
- ARIA labels and roles
- Keyboard navigation support
- Screen reader friendly

### Form Validation
- Frontend validation using React Hook Form
- Real-time error messages
- Accessible error announcements
- Basic spam protection (honeypot field)

### Timeline Component
- Scroll-based animations
- Year-based progression
- Key achievements display
- Responsive layout (vertical on mobile, alternating on desktop)

## Customization

### Colors
Edit the CSS variables in `src/index.css`:

```css
:root {
  --primary: #2563eb;
  --primary-dark: #1e40af;
  /* ... other colors */
}
```

### Content
- Update company information in component files
- Modify project data in `src/pages/ClientDashboard.tsx`
- Edit testimonials in `src/components/home/Testimonials.tsx`

## Enhanced Features

### Performance Optimizations
- **Lazy-loaded Three.js** for optimal LCP/CLS metrics
- **Intersection Observer** for efficient scroll animations
- **Code splitting** with React.lazy()
- **Optimized rendering** with memoization

### API Integration Ready
- Structured API utilities for form submission
- reCAPTCHA token verification
- Email notification structure (SMTP/transactional services)
- Error handling and loading states

See [ENHANCEMENTS.md](./ENHANCEMENTS.md) for detailed setup instructions.

## Environment Variables

Create a `.env` file (see `.env.example`):

```env
VITE_API_BASE_URL=http://localhost:3000/api
VITE_RECAPTCHA_SITE_KEY=your_recaptcha_site_key
VITE_GOOGLE_MAPS_API_KEY=your_google_maps_api_key
```

## Future Enhancements

- Backend API integration
- Real authentication system
- File upload/download for deliverables
- SEO optimization
- Analytics integration

## License

This project is created for demonstration purposes.

