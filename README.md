# Reeplay landing page

The public brand and support website for Reeplay, built with Next.js, TypeScript, and Tailwind CSS.

## Local development

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Contact form configuration

Copy `.env.example` to `.env.local` and provide:

- `RESEND_API_KEY`: API key used by the server-side contact endpoint.
- `CONTACT_FROM_EMAIL`: A sender on a verified domain, for example `Reeplay Support <support@reeplay.app>`.

Contact requests are delivered to `we@reeplay.app`. If delivery is not configured, the support page provides a direct email fallback.

## Validation

```bash
npm run lint
npm run typecheck
npm run build
```

## Deployment

The project can be deployed with the included Dockerfile or on a Next.js-compatible hosting platform. Configure the contact form environment variables in the deployment environment.
