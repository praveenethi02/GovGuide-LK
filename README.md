# GovGuide LK

A Sri Lankan public service guide built with Next.js, TypeScript and Tailwind CSS.

## Requirements

- Node.js 20.9 or newer
- npm

## Run locally

1. Install dependencies with npm install.
2. Start the development server with npm run dev.
3. Open http://localhost:3000.

## Available commands

- npm run dev starts the development server.
- npm run lint runs ESLint.
- npm run typecheck checks TypeScript without producing build files.
- npm run build creates an optimized production build.
- npm run start starts the production server after a successful build.

## Site URL

Copy .env.example to .env.local and set SITE_URL to the full public site URL. This value is used for canonical metadata, the sitemap and robots.txt.

For local work, SITE_URL can be omitted. The app then uses http://localhost:3000.

## Deploy

1. Set SITE_URL to the deployed site's canonical HTTPS URL in the hosting provider's environment settings.
2. Install dependencies from package-lock.json.
3. Run npm run lint, npm run typecheck and npm run build.
4. Start the production server with npm run start, or use a Next.js compatible host.
5. Check /robots.txt and /sitemap.xml after deployment.

Service information is a general guide. Confirm current requirements with the linked official institution.
