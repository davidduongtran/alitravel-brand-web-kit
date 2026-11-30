# AliTravel — Brand Identity & Web Starter Kit

> **Official Brand Handoff Package for Web & Media Development (PC2 Ready)**  
> **Brand:** `AliTravel` *(Wordmark with Compass Coral paw-print dot on `i`)*  
> **Slogan:** `Amazing Local Itineraries` *(**A**mazing · **L**ocal · **I**tineraries = **ALI**)*

---

## Quick Start for PC2 (Web Developer)

```bash
git clone https://github.com/davidduongtran/alitravel-brand-web-kit.git
cd alitravel-brand-web-kit
```

Open `index.html` via any local static server (e.g. `npx serve .` or VS Code Live Server) to browse the interactive Brand Hub and export any PNG / Favicon / Social Banner in 1 click.

---

## Repository Structure

```text
alitravel-brand-web-kit/
├── index.html                           # Interactive Brand Portal & 1-Click PNG/4K/Social Exporter
├── BRAND-GUIDELINES.md                  # Full Brand Manual, Palette, Typography & Usage Rules
├── README.md                            # This PC2 Web Handoff Guide
├── logos/                               # 15 Pure Vector SVG Master Logos & Trust Seal
│   ├── alitravel-icon-color.svg
│   ├── alitravel-icon-white.svg
│   ├── alitravel-icon-mono-indigo.svg
│   ├── alitravel-icon-mono-black.svg
│   ├── alitravel-icon-squircle-cream.svg
│   ├── alitravel-icon-squircle-indigo.svg
│   ├── alitravel-lockup-vertical-full.svg
│   ├── alitravel-lockup-vertical-dark.svg
│   ├── alitravel-lockup-vertical-compact.svg
│   ├── alitravel-lockup-horizontal-full.svg
│   ├── alitravel-lockup-horizontal-dark.svg
│   ├── alitravel-lockup-horizontal-compact.svg
│   ├── alitravel-wordmark-color.svg
│   ├── alitravel-wordmark-white.svg
│   └── alitravel-trust-shield.svg
├── web/                                 # Ready-to-Use Web Integration Files
│   ├── favicon.svg                      # Vector Browser Favicon
│   ├── site.webmanifest                 # PWA Web Manifest
│   ├── brand-tokens.css                 # CSS Custom Properties + Google Fonts
│   ├── tailwind.brand.config.js         # Tailwind CSS Theme Extension
│   ├── head-meta-snippet.html           # SEO, Open Graph & Twitter Meta Tags
│   ├── email-signature.html             # Brand Email Signature
│   └── exporter.js                      # Client-side Vector-to-PNG Export Engine
└── media/                               # Studio High-Res Web & Social Media Renders
    ├── alitravel-opt1-master-512.png
    ├── alitravel-master-vertical-white.jpg
    ├── alitravel-master-horizontal-white.jpg
    ├── alitravel-dark-banner-16x9.jpg
    ├── alitravel-web-og-cover-16x9.jpg
    ├── alitravel-social-post-1x1.jpg
    ├── alitravel-story-9x16.jpg
    └── alitravel-brand-cip-mockup-16x9.jpg
```

---

## Core Design Tokens (Quick Reference)

| Token | HEX | Role |
| :--- | :--- | :--- |
| `--ali-indigo` | `#1E467F` | Primary Brand (Logo Cat, Wordmark, Headings) |
| `--ali-coral` | `#F5623D` | Signature Accent (Compass Ring, Paw Dot, Primary CTA) |
| `--ali-cream` | `#FBF4E9` | Heritage Warm Canvas / Surface |
| `--ali-teal` | `#2FB6C3` | Coastal / Map / Verified Support Accent |
| `--ali-indigo-deep` | `#15325B` | Dark Header / Footer / Dark Mode Surface |

- **Display / Wordmark Font:** `Fredoka` (`600`, `700`)
- **Slogan / Headings Font:** `Nunito` (`700`, `800`, `900`)
- **Body / UI Font:** `Plus Jakarta Sans` (`400`, `500`, `600`, `700`)
