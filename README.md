This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://github.com/vercel/next.js/tree/canary/packages/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.js`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

## Email (SMTP) Configuration

This project can send transactional emails for user signup and order confirmations. Configure the following environment variables in your deployment or `.env.local`:

- `SMTP_HOST` - SMTP server host (e.g. smtp.sendgrid.net)
- `SMTP_PORT` - SMTP port (usually 587 or 465)
- `SMTP_USER` - SMTP username
- `SMTP_PASS` - SMTP password
- `FROM_EMAIL` - Sender address (optional, defaults to `SMTP_USER`)

Additional (optional) env vars for signed verification links:

- `EMAIL_SIGNING_SECRET` - secret used to sign verification tokens (required for verification flow)
- `NEXT_PUBLIC_SITE_URL` - full site URL (e.g. https://example.com) used to build verify links when running server-side
- `SUPABASE_SERVICE_ROLE_KEY` - (optional) Supabase service role key for server-side profile updates on verification

The API route is available at `/api/send-email` and expects a JSON body with `to`, `subject`, and either `text` or `html`.

Development email preview

If you don't have SMTP configured or want to preview emails in the browser, use the preview endpoint:

- `POST /api/email-preview` with JSON `{ "template": "welcome", "data": { "name": "Joe", "verifyUrl": "https://..." } }` will return rendered HTML so you can view the email in the browser.

For local SMTP testing you can also use Ethereal (https://ethereal.email/) or a service like Mailtrap. Set SMTP env vars accordingly to see real emails in a test inbox.
