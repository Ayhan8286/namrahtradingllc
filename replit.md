# Namarah Trading LLC — Website

## Overview
A premium dark-themed static website for Namarah Trading LLC, a machinery and fleet sourcing company operating in Dubai (UAE) and Saudi Arabia (KSA).

## Stack
- **Frontend**: Pure HTML + Tailwind CSS CDN + Vanilla JS
- **Server**: Node.js built-in `http` module (no frameworks)
- **Fonts**: Syne (display/headings), Inter (body) via Google Fonts
- **Icons**: Material Symbols Outlined

## Structure
```
public/
  index.html        # Main website (single page)
  assets/
    hero.png        # Hero background image (Dubai logistics hub)
server.js           # Static file server on port 5000
```

## Sections
1. **Hero** — Full-screen with Dubai logistics image, animated headline
2. **Stats Bar** — 4 key trust indicators
3. **Services** — 6 machinery sector cards with icons
4. **Inventory / Brand Catalog** — Filterable grid of 9 brand cards, WhatsApp CTAs
5. **Process** — 3-step sourcing journey with image
6. **Advantage Bento** — 4-card bento grid highlighting USPs
7. **Contact** — Split panel with info + inquiry form
8. **Footer** — Brand, nav links, social

## Design Tokens
- **Primary accent**: Gold `#C9A84C`
- **Background**: Near-black `#080808`
- **Surface levels**: `#0F0F0F`, `#161616`, `#1E1E1E`, `#262626`
- **Text**: `#F0EDE8` (primary), `#9A9590` (secondary), `#5A5652` (muted)

## Running
```
node server.js
```
Serves on port 5000.

## Key Features
- Working inventory filter (All / Bikes / Cars / SUVs / Pickups / Trailers / Heavy Machinery)
- Mobile-responsive with hamburger menu
- Scroll-triggered reveal animations
- Sticky nav with scroll state
- Floating WhatsApp button with pulse animation
- Contact form with success state
- WhatsApp deep links on all inventory cards
