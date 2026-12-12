# Lanly Website Redesign — Technical Documentation

## Overview

A React and Vite redesign demo for The Lanly Company industrial website.

## Tech Stack

- React
- Vite
- JavaScript / JSX
- CSS
- Responsive layout

## Main Routes

- `/` — Homepage and About The Company content
- `/food-industry/` — Food Industry Applications
- `/food-oven-designs/` — Food Oven Designs and Control Systems
- `/service/` — Service
- `/contact-us/` — Contact Us

## Project Structure

```text
src/
├── components/
│   ├── AboutContent.jsx
│   ├── Footer.jsx
│   └── Navbar.jsx
├── data/
│   ├── foodApplications.js
│   ├── foodOvenDesigns.js
│   └── products.js
├── pages/
│   ├── Contact.jsx
│   ├── FoodIndustryApplications.jsx
│   ├── FoodOvenDesigns.jsx
│   ├── Home.jsx
│   └── Service.jsx
├── App.jsx
├── index.css
└── main.jsx
```

## Design System

- Deep Navy: `#101C2C`
- Steel Gray: `#344454`
- Heat Orange: `#F07832`
- Light Gray: `#F3F5F7`
- White: `#FFFFFF`
- Fonts: Inter and Manrope

## Key Interactions

- Persistent contact bar with phone and email
- Responsive navigation
- Animated food application bubbles
- Two-row scrolling client list
- Structured contact form
- Appendix-style PDF resource list

## Future Improvements

If the project continues, the next improvements would be:

1. **Visual Assets**
   Replace remote image links with optimized local assets and add more product-specific imagery.

2. **Accessibility**
   Improve keyboard navigation, focus states, semantic structure, contrast, and screen-reader support.

3. **Form Functionality**
   Add validation and connect the Contact Us form to a real backend or email service.

4. **Content Expansion**
   Create detailed pages for individual products and industrial applications.

5. **Performance and QA**
   Test across screen sizes, optimize loading performance, and improve SEO metadata.

## Local Development

```bash
npm install
npm run dev
```

Production build:

```bash
npm run build
```

The contact form is currently a local demo and does not submit real data.
