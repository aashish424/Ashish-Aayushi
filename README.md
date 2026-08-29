# Digital Indian Wedding Invitation Website

A premium luxury digital wedding invitation website built with pure HTML5, CSS3, and Vanilla JavaScript. No frameworks, no backend — just open `index.html` and share.

## Features

- Royal Indian Wedding luxury theme
- Mobile-first responsive design (optimized for WhatsApp sharing)
- Elegant opening screen with invitation lock
- Live countdown timer
- Love story timeline
- Multiple wedding event cards (Engagement, Mehendi, Haldi, Sangeet, Wedding, Reception)
- Photo gallery with lightbox and mobile swipe
- Google Maps navigation
- RSVP via Google Forms
- Floating music player
- Floating rose petals animation
- Calendar event download (.ics)
- Copy address to clipboard
- Back to top button
- Scroll progress indicator
- Beautiful WhatsApp link preview (OpenGraph tags)
- Accessibility compliant (ARIA labels, keyboard navigation)
- SEO optimized

## Quick Start

1. Clone or download this repository
2. Open `js/script.js`
3. Edit the `WEDDING_CONFIG` object at the top with your details
4. Replace images in `assets/images/` (or use URLs in config)
5. Add your wedding music to `assets/music/`
6. Open `index.html` in a browser — done!

## Configuration

All content is controlled by a single JavaScript object in `js/script.js`:

```javascript
const WEDDING_CONFIG = {
    groomName: "Your Groom Name",
    brideName: "Your Bride Name",
    weddingDate: "2025-02-14T10:00:00",  // ISO format
    venue: "Your Venue Name",
    mapLink: "https://maps.google.com/?q=...",
    musicFile: "assets/music/your-music.mp3",
    galleryImages: [...],
    // ... see full config in script.js
};
```

### What to customize:

| Field | Description |
|-------|-------------|
| `groomName` / `brideName` | Short names for display |
| `groomFullName` / `brideFullName` | Full names |
| `weddingDate` | ISO date format (YYYY-MM-DDTHH:MM:SS) |
| `weddingDateDisplay` | Human-readable date string |
| `venue` | Venue name |
| `venueAddress` | Full venue address |
| `mapLink` | Google Maps link |
| `groomPhone` / `bridePhone` | Phone numbers with country code |
| `groomWhatsApp` / `brideWhatsApp` | WhatsApp numbers (without +) |
| `musicFile` | Path to background music file |
| `rsvpFormUrl` | Your Google Form URL |
| `galleryImages` | Array of image URLs |
| `loveStory` | Array of timeline items |
| `events` | Array of wedding events |
| `family` | Array of family members |
| `quotes` | Array of romantic quotes |

## Hosting on GitHub Pages (Free)

### Step 1: Create GitHub Repository

1. Go to [github.com](https://github.com) and sign in
2. Click **New Repository**
3. Name it: `wedding-invitation` (or any name)
4. Set to **Public**
5. Click **Create repository**

### Step 2: Upload Files

1. Click **Upload files** on the repository page
2. Drag and drop all project files:
   - `index.html`
   - `css/style.css`
   - `js/script.js`
   - `assets/` folder (with images and music)
3. Click **Commit changes**

### Step 3: Enable GitHub Pages

1. Go to repository **Settings**
2. Scroll to **Pages** section (left sidebar)
3. Under "Source", select **Deploy from a branch**
4. Select **main** branch, root `/`
5. Click **Save**

### Step 4: Access Your Site

Your invitation will be live at:
```
https://yourusername.github.io/wedding-invitation/
```

Share this URL on WhatsApp!

## Replacing Images

### Option 1: Use URLs (Recommended for quick setup)
Edit the `galleryImages` array and `groomPhoto`/`bridePhoto` in `WEDDING_CONFIG` with direct image URLs.

### Option 2: Use Local Files
1. Add your images to `assets/images/`
2. Update paths in config:
   ```javascript
   groomPhoto: "assets/images/groom.jpg",
   bridePhoto: "assets/images/bride.jpg",
   galleryImages: [
       "assets/images/photo1.jpg",
       "assets/images/photo2.jpg",
       // ...
   ]
   ```

### Image Recommendations
- Couple photos: 400x400px (square, face-centered)
- Gallery: 600x600px (square)
- OG Preview: 1200x630px (save as `assets/images/og-preview.jpg`)
- Format: JPEG for photos, WebP for better compression
- Keep file size under 200KB per image for fast loading

## Adding Music

1. Place your MP3 file in `assets/music/`
2. Update config:
   ```javascript
   musicFile: "assets/music/your-song.mp3"
   ```
3. Recommended: Keep file under 3MB, use 128kbps bitrate

## Setting Up RSVP (Google Forms)

1. Go to [Google Forms](https://forms.google.com)
2. Create a new form with fields:
   - Name (Short answer)
   - Number of Guests (Number)
   - Attending? (Multiple choice: Yes / No / Maybe)
   - Message (Paragraph)
3. Click **Send** → Copy the link
4. Paste in config:
   ```javascript
   rsvpFormUrl: "https://docs.google.com/forms/d/e/YOUR_FORM_ID/viewform"
   ```

## WhatsApp Sharing Tips

When shared on WhatsApp, the link preview will show:
- Title: "Wedding Invitation | You're Invited!"
- Description: Your custom description
- Image: The `og-preview.jpg` image

For the best preview:
1. Add a beautiful couple photo as `assets/images/og-preview.jpg` (1200x630px)
2. Update the `og:image` meta tag URL in `index.html` to your full GitHub Pages URL

## Browser Support

- Chrome 80+
- Safari 13+
- Firefox 80+
- Edge 80+
- Samsung Internet 12+

## Project Structure

```
/
├── index.html          # Main HTML file
├── css/
│   └── style.css       # All styles
├── js/
│   └── script.js       # Configuration + logic
├── assets/
│   ├── images/         # Wedding photos
│   ├── music/          # Background music
│   └── icons/          # Custom icons (optional)
└── README.md           # This file
```

## Performance

- Lazy loading for all gallery images
- CSS animations (GPU-accelerated)
- Minimal DOM manipulation
- No external JS libraries
- Optimized for Lighthouse 90+ score

## License

Free to use for personal wedding invitations. Made with love.
