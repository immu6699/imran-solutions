# Imran Solutions

A responsive React/Vite website for Imran Solutions, covering technology, cybersecurity, digital marketing, registrations, and IT support.

## Run locally

```bash
npm install
npm run dev
```

The site runs without Supabase for local visual development. Copy `.env.example` to `.env` and set `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` to enable enquiry storage. Run `supabase/schema.sql` in the Supabase SQL editor before connecting forms. Never put a service-role key in Vite env variables.

## Build and deploy

```bash
npm run build
```

Import the repository into Vercel, set the two `VITE_SUPABASE_*` environment variables, and deploy. Connect your domain from Vercel Project Settings, then replace `your-domain.example` in `public/robots.txt` and `public/sitemap.xml`.

## Replace before launch

- Edit the phone, WhatsApp URL, email, location, and social links in `src/config/site.js`.
- Add the Supabase URL and anon key to `.env`, then run `supabase/schema.sql`.
- Enquiries are stored in `public.enquiries`. To receive an email at `mohammadimran9052@gmail.com`, configure a Supabase Database Webhook on new rows to an email provider such as Resend, SendGrid or Brevo. Email cannot be sent securely from the browser.
