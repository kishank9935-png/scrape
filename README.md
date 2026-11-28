# अपना कबाड़ी वाला (Apna Kabadi Wala) — Doorstep Scrap Pickup Website

A complete, mobile-first, responsive website for a local Indian Kabadi (doorstep scrap buyer) business serving villages, small towns, and nearby areas.

## Features
- **Sticky Responsive Navigation** with mobile drawer and quick call action
- **Hero Section** with call, WhatsApp booking CTA, and trust highlights
- **10 Scrap Categories** with realistic images and per-category WhatsApp rate enquiry buttons
- **Why Choose Us** & **5-Step Pickup Process**
- **Functional Pickup Booking Form** with multi-select categories, validation, and formatted WhatsApp message handoff
- **Editable Service Areas, Google Maps Placeholder & Sample Reviews**
- **About Us, Contact Section, Privacy Policy Page & Fixed Mobile Action Bar**

## Project Structure
```text
.
├── index.html             # Main landing & booking website
├── privacy-policy.html    # Privacy policy page
├── styles.css             # Mobile-first responsive styles
├── script.js              # Interactive UI, validation & WhatsApp integration
├── config.js              # Single file to edit all business details
├── README.md              # Repository documentation
├── .gitignore             # Standard Git ignore rules
└── assets/
    └── images/            # Optimized JPEG images (hero, about, 10 categories)
```

## Easy Customization
Open `config.js` and replace the placeholder values with your actual details:
- `business.phoneDisplay` and `business.phoneHref`
- `business.whatsappNumber` (e.g. `9198XXXXXXXX`) and `business.whatsappDisplay`
- `business.addressPlaceholder` and `business.serviceRadiusPlaceholder`
- `business.googleMapsEmbedUrl` and `business.googleMapsShareUrl`
- `serviceAreas` and `reviews`

## Deployment
This is a zero-build static website. You can deploy it directly on **GitHub Pages**, **Netlify**, **Vercel**, or any static web host.
