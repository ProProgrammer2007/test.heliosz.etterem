# Héliosz Gyorsétterem - Project Requirements Document

## Original Problem Statement
Build a modern, visually stunning, mobile-first restaurant website for a Hungarian fast-food restaurant called "Héliosz Gyorsétterem" in Balatonmáriafürdő. The website should be vibrant, summery, and Mediterranean street-food inspired with warm colors (gold, orange, yellow, dark charcoal). Features include hero section, menu, gallery, reviews, contact with Google Maps integration.

## User Personas
- **Tourists**: Visitors to Lake Balaton looking for quick, quality food
- **Locals**: Residents of Balatonmáriafürdő seeking convenient dining
- **Mobile Users**: Primarily accessing via smartphone while traveling

## Core Requirements (Static)
- Hungarian language website
- Mobile-first responsive design
- Modern, attractive UI with warm sun-inspired colors
- Smooth animations and hover effects
- Fast loading and SEO optimized
- Easy navigation with sticky navbar
- Google Maps integration

## What's Been Implemented (Date: January 3, 2025)

### Frontend Components (✅ Completed)
1. **Navbar Component** - Sticky navigation with mobile hamburger menu
2. **Hero Section** - Full-width hero with CTA buttons, rating badge, and map preview
3. **About Section** - Restaurant introduction with service highlights
4. **Menu Section** - 4 featured items (Gyros, Gyrosos Lángos, Lángos, Friss Limonádé)
5. **Gallery Section** - Tabbed gallery with 6 categories
6. **Reviews Section** - Customer testimonials with 4.2/5 rating display
7. **Contact Section** - Address, hours, phone, embedded Google Map
8. **Footer Component** - Complete restaurant info and links

### Design Implementation
- Warm color palette (amber-500, orange-500, gold gradients)
- Shadcn UI components (Card, Button, Badge, Tabs, Avatar)
- Smooth scroll behavior
- Hover effects and transitions
- Mobile-responsive (tested at 375x812 and 1920x800)
- Custom scrollbar styling

### Mock Data Structure
- Restaurant info (name, address, rating, hours)
- Menu items with images, prices, descriptions
- Gallery images categorized
- Customer reviews with ratings

## Architecture
- **Frontend**: React, Tailwind CSS, Shadcn UI
- **Data**: Mock data in `/app/frontend/src/data/mock.js`
- **Routing**: React Router
- **State**: React hooks

## Next Tasks (Prioritized Backlog)

### P0 - Critical (If Backend Needed)
- Backend API for menu management
- Database models for menu items, reviews
- Contact form backend with email integration

### P1 - Important
- Multi-language support (Hungarian/English toggle)
- Online ordering system integration
- Table reservation system
- Admin panel for menu updates

### P2 - Nice to Have
- Newsletter signup
- Social media integration
- Image lightbox for gallery
- Customer review submission form
- Real-time availability updates
