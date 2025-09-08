
# React URL Shortener (Client-side)

- Runs on http://localhost:3000 (Vite dev server configured).
- Uses Material UI components only.
- Client-side storage (localStorage) for links & analytics.
- Logging middleware/service writes structured logs to localStorage (no console use).

## Scripts

npm i
npm run dev

## Features
- Shorten up to 5 URLs at once
- Optional validity (minutes), default 30
- Optional custom shortcode (alphanumeric 3-20), uniqueness enforced
- Client-side validation and friendly errors
- Redirection route `/:code` with click analytics:
  - timestamp
  - referrer (source)
  - timezone (coarse location)
- Statistics page with totals and click details

