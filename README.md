# Sabistrio

Marketing website for Sabistrio, built with Next.js (App Router), React and Tailwind CSS.

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Scripts

- `npm run dev` - start the development server
- `npm run build` - create a production build
- `npm run start` - run the production build
- `npm run lint` - run ESLint

## Structure

```
app/
  page.tsx               home page
  booking/               discovery call booking page
  privacypolicy/         privacy policy
  termsandcondition/     terms and conditions
components/              page sections (Hero, About, Services, Pricing, Team, Projects, Contact, Footer)
public/images/           logos, team photos and project screenshots
```

Forms and booking calendars are embedded from LeadConnector (GoHighLevel).
