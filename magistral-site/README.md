# MAGISTRAL website

Official React/TypeScript website for **MAGISTRAL - Technologies & Smart Solutions**, based in Yaounde, Cameroon.

## Requirements

- Bun
- Node.js-compatible environment for Vite

## Installation

```bash
bun install
cp .env.example .env.local
```

Configure public contact values in `.env.local`:

- `VITE_WHATSAPP_NUMBER`: international WhatsApp number, digits only, including the country code (for Cameroon, prefix with `237`)
- `VITE_CONTACT_EMAIL`: public contact email
- `VITE_FACEBOOK_URL`: Facebook profile URL
- `VITE_INSTAGRAM_URL`: Instagram profile URL
- `VITE_LINKEDIN_URL`: LinkedIn profile URL
- `VITE_TIKTOK_URL`: TikTok profile URL

No unavailable contact value is invented in the source.

## Commands

```bash
bun run dev
bun run build
bun run lint
bun run preview
```

## Structure

- `src/pages`: public routes
- `src/components`: layout and reusable interface components
- `src/data`: replaceable portfolio and service data
- `src/config/site.ts`: centralized contact configuration
- `src/i18n/locales`: French and English translations

## Styling and themes

The interface uses Tailwind CSS 4 utilities and theme variables. It is designed mobile-first and provides persistent dark and light themes through the header control.

## Contact form

The first version validates locally with Zod and prepares a prefilled WhatsApp message. It does not claim to send email or store database records. Connect a Bun/Elysia endpoint only after implementing and securing that backend.

## Portfolio and furniture media

Current project and furniture media are external inspiration/concept assets. They must not be presented as verified MAGISTRAL work. Replace entries in `src/data/projects.ts` and `src/pages/Furniture.tsx` with approved assets and verified project data when available.
