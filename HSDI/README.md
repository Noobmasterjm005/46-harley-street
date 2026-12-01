# 46 The Harley Street Implant Centre (preview site)

Next.js (App Router) + TypeScript + Tailwind. Deployed on Vercel from this `HSDI` folder.

## Run it on your computer

```
cd HSDI
npm install
npm run dev
```

Then open http://localhost:3000

## Where things are

- `app/page.tsx` — homepage (hero video, enquiry form, FAQ)
- `app/<page>/page.tsx` — about, contact, course, treatment, and each treatment in `app/treatments/`
- `components/` — header, footer, enquiry form
- `lib/clinic.ts` — phone, email, address, hours (change once, updates everywhere)
- `app/globals.css` — all styles
- `public/assets/` — images and videos

## Enquiry form → automation

The form posts to `/api/enquiry`. Set `ENQUIRY_WEBHOOK_URL` in Vercel
(Project → Settings → Environment Variables) to an n8n webhook URL and every
enquiry is forwarded there for the instant reply, booking and reminders.

## Not indexed

This is a pitch preview, so it is set to `noindex` (meta tag, robots.txt and
`X-Robots-Tag` header). Remove those before it ever goes live as the clinic's real site.
