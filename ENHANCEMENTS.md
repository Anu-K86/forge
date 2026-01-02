# Enhanced Features Documentation

## 4.1 Home Page Enhancements

### Three.js 3D Animation
- **Lazy-loaded Three.js canvas** for optimal performance
- **Intersection Observer** triggers animation when hero section is visible
- **Optimized LCP and CLS metrics**:
  - Three.js scene loads only after initial render
  - Delayed loading (100ms) to prioritize LCP
  - Suspense boundaries for code splitting

### Company Metrics & Achievements
- Animated counter component with Intersection Observer
- Scroll-triggered animations
- Responsive grid layout

## 4.4 Company Page Enhancements

### Scroll-Based Animations
- **Intersection Observer** for fade-in animations
- Staggered animations for mission/vision cards
- Value cards animate individually as they enter viewport
- Timeline component already includes scroll animations

## 4.5 Contact Us Page Enhancements

### Google Maps Integration
- Full Google Maps integration using `@react-google-maps/api`
- Marker placed at company location
- Responsive map container
- Fallback message if API key is not configured

### reCAPTCHA Integration
- Google reCAPTCHA v2 integration
- Token verification on form submission
- Error handling for missing verification

### API-Based Form Submission
- Structured API utility (`src/utils/api.ts`)
- Ready for backend integration
- Handles:
  - Form data submission
  - reCAPTCHA token verification
  - Error handling

### Email Notifications
The API structure is ready for:
- SMTP integration (via backend)
- Transactional email services (SendGrid, Mailgun, etc.)
- Email templates
- Notification to both user and company

## Setup Instructions

### 1. Environment Variables
Create a `.env` file in the root directory:

```env
VITE_API_BASE_URL=http://localhost:3000/api
VITE_RECAPTCHA_SITE_KEY=your_recaptcha_site_key
VITE_GOOGLE_MAPS_API_KEY=your_google_maps_api_key
```

### 2. Google reCAPTCHA Setup
1. Visit https://www.google.com/recaptcha/admin
2. Create a new site (reCAPTCHA v2)
3. Copy the Site Key
4. Add to `.env` as `VITE_RECAPTCHA_SITE_KEY`

### 3. Google Maps Setup
1. Visit https://console.cloud.google.com/google/maps-apis
2. Enable Maps JavaScript API
3. Create API key
4. Add to `.env` as `VITE_GOOGLE_MAPS_API_KEY`
5. (Optional) Restrict API key to your domain

### 4. Backend API Endpoints

Your backend should implement:

#### POST `/api/contact`
```json
{
  "name": "string",
  "email": "string",
  "subject": "string",
  "message": "string",
  "recaptchaToken": "string"
}
```

Response:
```json
{
  "success": true,
  "message": "Email sent successfully"
}
```

#### POST `/api/verify-recaptcha`
```json
{
  "token": "string"
}
```

Response:
```json
{
  "success": true
}
```

### 5. Email Service Integration

Backend should handle:
- reCAPTCHA verification (server-side)
- SMTP email sending or transactional service integration
- Email templates for:
  - User confirmation
  - Company notification

## Performance Optimizations

1. **Lazy Loading**: Three.js scene loads only when visible
2. **Code Splitting**: React.lazy() for Three.js components
3. **Intersection Observer**: Efficient scroll-based animations
4. **Optimized Rendering**: Memoized map options
5. **CLS Prevention**: Fixed dimensions for map container

## Browser Support

- Modern browsers (Chrome, Firefox, Safari, Edge)
- Three.js requires WebGL support
- Google Maps requires JavaScript enabled

