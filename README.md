# Tatev & Harut Wedding Invitation Website

A beautiful, responsive wedding invitation website built with React and Tailwind CSS.

## Features

- 🎨 **Modern Design**: Elegant romantic theme with pastel colors
- 📱 **Fully Responsive**: Optimized for all devices and screen sizes
- ✨ **Smooth Animations**: Framer Motion powered animations and transitions
- 🖼️ **Image Gallery**: Swiper.js carousel with auto-play functionality
- 📅 **Interactive Timeline**: Beautiful wedding day schedule
- 🗺️ **Location Maps**: Google Maps integration for venue locations
- 👔 **Dress Code Guide**: Detailed styling suggestions with color palettes
- 📝 **RSVP Form**: Complete form with validation and API integration
- ♿ **Accessible**: ARIA compliant and keyboard navigation friendly

## Tech Stack

- **React 18** - Modern React with hooks
- **Tailwind CSS** - Utility-first CSS framework
- **Swiper.js** - Touch slider for image carousel
- **Framer Motion** - Animation library for smooth transitions
- **React Modal** - Accessible modal dialogs
- **React Icons** - Beautiful icon components
- **Axios** - HTTP client for API requests

## Quick Start

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Start Development Server**
   ```bash
   npm start
   ```

3. **Build for Production**
   ```bash
   npm run build
   ```

The website will be available at `http://localhost:3000`

## Project Structure

```
src/
├── components/
│   ├── HeroBanner.jsx       # Hero section with image slider
│   ├── SmallImages.jsx      # Image gallery section
│   ├── Timeline.jsx         # Wedding day timeline
│   ├── Roadmap.jsx          # Venue locations with maps
│   ├── DressCode.jsx        # Dress code guidelines
│   ├── Rules.jsx            # Wedding guidelines and rules
│   ├── RSVPForm.jsx         # RSVP form with validation
│   └── Modal.jsx            # Reusable modal component
├── assets/
│   └── images.js            # Image URLs and references
├── App.jsx                  # Main app component
├── index.js                 # React app entry point
└── index.css                # Global styles and Tailwind imports
```

## Customization

### Colors
Update the color palette in `tailwind.config.js`:
```javascript
colors: {
  'wedding': {
    'pink-light': '#F8E8E8',
    'gold': '#E8C547',
    // ... add your colors
  }
}
```

### Images
Replace placeholder images in `src/assets/images.js` with your actual photos.

### Content
Update the couple's names, wedding date, and venue information throughout the components.

### RSVP Integration
Update the API endpoint in `RSVPForm.jsx`:
```javascript
const response = await axios.post('YOUR_API_ENDPOINT', formData);
```

## Features Details

### Hero Banner
- Swiper.js powered image carousel
- Auto-play with fade transitions
- Responsive overlay text
- Smooth scroll indicators

### Timeline
- Horizontal layout for desktop
- Vertical layout for mobile
- Interactive timeline with icons
- Animated entrance effects

### Location Maps
- Google Maps embed integration
- Modal popups for detailed views
- Direction links
- Responsive grid layout

### Dress Code
- Interactive gender-specific cards
- Color palette displays
- Style inspiration images
- Detailed guidelines in modals

### RSVP Form
- Form validation
- Loading states
- Success/error messaging
- Dietary restrictions and song requests

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Performance

- Optimized images with lazy loading
- Code splitting ready
- Minimal bundle size
- Smooth 60fps animations

## Accessibility

- ARIA labels and roles
- Keyboard navigation
- Screen reader friendly
- High contrast ratios

## Deployment

The built website can be deployed to any static hosting service:
- Netlify
- Vercel
- GitHub Pages
- AWS S3
- Firebase Hosting

Simply run `npm run build` and upload the `build` folder contents.

## License

This project is created for personal use. Feel free to use as inspiration for your own wedding website!

---

Made with ❤️ for Tatev & Harut's special day
