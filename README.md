# Proactive EHS Solutions

The project is organized as a React single-page client and an Express/Mongoose API.
Node.js 18+ and MongoDB are required.

## Setup

1. Run `npm install` from the repository root.
2. Copy `server/.env.example` to `server/.env` and configure `MONGO_URI` and a long,
   private `ADMIN_KEY`. SMTP settings are optional; without them, enquiries are still
   saved but no email notification is sent.
3. Run `npm run dev` and open <http://localhost:5173>.
4. `npm start` starts the API only. The client is built separately for Vercel;
   locally, `npm run dev` starts both the Vite client and Express API.

## Deploying to Render and Vercel

Deploy the Express API to Render and the React client to Vercel. The Render service
uses the repository root. For Vercel, set the Root Directory to `client`; its
`vercel.json` builds into `dist` and serves client-side routes through the SPA
fallback.

### Render API

Create a Web Service from the GitHub repository with the repository root as its
root directory, `npm install` as the build command, and `npm run start -w server`
as the start command. Render provides the `PORT` environment variable.

Set these Render environment variables:

- `MONGO_URI` — MongoDB connection string.
- `ADMIN_KEY` — a long, private key for the admin enquiries endpoint.
- `CLIENT_ORIGIN` — the Vercel site origin, for example
  `https://your-project.vercel.app`. Multiple comma-separated origins are supported.
- `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, and `MAIL_TO` — optional
  email notification settings.

Configure MongoDB Atlas Network Access to allow the Render service to connect.
Prefer a fixed outbound IP option where available instead of allowing access from
every IP address.

### Vercel frontend

Import the same GitHub repository as a Vercel project and set its Root Directory
to `client`. Use `npm run build` as the build command and `dist` as the output
directory; these are also configured in `client/vercel.json`. Add this Production
environment variable in Vercel:

- `VITE_API_URL` — the base URL of the Render service, such as
  `https://your-api.onrender.com` (do not add `/api`).

Set this variable before deploying, or redeploy after changing it. It is included
in the built browser app, so it must contain only the public API URL, never a secret.

The local `npm run dev` command uses the Vite proxy to the local Express API.

## Project structure

```text
client/
  src/
    components/  Shared layout, banner, call-to-action and service grid
    data/        Service definitions and content mapping
    pages/       One page component per site section
    App.jsx      Client-side page routes
server/
  config/        Database connection
  controllers/   Request handling
  middleware/    Authentication, not-found and error handling
  models/        Mongoose schemas
  routes/        Express API route definitions
  services/      Email notification integration
  app.js         Express middleware and route composition
  server.js      Environment loading and server startup
```

## API

- `POST /api/enquiries` saves an enquiry. It is rate limited to 10 requests per
  15 minutes.
- `GET /api/enquiries` returns the latest 200 enquiries and requires the
  `x-admin-key` header matching `ADMIN_KEY`.

The client uses clean page URLs such as `/about`, `/services`, and `/contact`.
