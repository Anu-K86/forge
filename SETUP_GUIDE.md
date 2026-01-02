# Setup Guide for Enhanced Features

## Quick Setup

### 1. Install Dependencies

```bash
npm install
```

This will install all required packages including:
- Three.js and React Three Fiber
- Google Maps API
- reCAPTCHA

### 2. Configure Environment Variables

Copy `.env.example` to `.env`:

```bash
cp .env.example .env
```

Then edit `.env` with your API keys:

```env
VITE_API_BASE_URL=http://localhost:3000/api
VITE_RECAPTCHA_SITE_KEY=your_recaptcha_site_key
VITE_GOOGLE_MAPS_API_KEY=your_google_maps_api_key
```

### 3. Get API Keys

#### Google reCAPTCHA
1. Go to https://www.google.com/recaptcha/admin
2. Click "Create" and select reCAPTCHA v2
3. Add your domain
4. Copy the Site Key to `.env`

#### Google Maps
1. Go to https://console.cloud.google.com/google/maps-apis
2. Enable "Maps JavaScript API"
3. Create credentials (API Key)
4. Copy the API Key to `.env`
5. (Recommended) Restrict the API key to your domain

### 4. Run Development Server

```bash
npm run dev
```

## Testing Without API Keys

The application will work without API keys, but with limited functionality:

- **Three.js animations**: Will work (no API key needed)
- **Google Maps**: Will show a placeholder message
- **reCAPTCHA**: Uses Google's test key (always passes in test mode)

## Backend Integration

### Required Endpoints

Your backend needs to implement:

1. **POST `/api/contact`**
   - Receives form data with reCAPTCHA token
   - Verifies reCAPTCHA server-side
   - Sends email notifications
   - Returns success/error response

2. **POST `/api/verify-recaptcha`** (optional)
   - Verifies reCAPTCHA token
   - Returns verification status

### Email Service Setup

Choose one:

1. **SMTP** (Node.js example with nodemailer)
2. **SendGrid** (recommended for production)
3. **Mailgun**
4. **AWS SES**

See `ENHANCEMENTS.md` for detailed API specifications.

## Troubleshooting

### Three.js not loading
- Check browser console for errors
- Ensure WebGL is supported (most modern browsers)
- Try disabling hardware acceleration if issues persist

### Google Maps not showing
- Verify API key is correct
- Check API key restrictions
- Ensure Maps JavaScript API is enabled
- Check browser console for errors

### reCAPTCHA not working
- Verify site key is correct
- Check domain is registered in reCAPTCHA admin
- Ensure reCAPTCHA v2 is selected (not v3)

### Form submission errors
- Check API endpoint URL
- Verify CORS settings on backend
- Check network tab in browser DevTools

