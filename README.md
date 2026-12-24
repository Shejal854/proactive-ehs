# Proactive EHS Solutions

The project is organized as a React single-page client and an Express/Mongoose API.
Node.js 18+ and MongoDB are required.

## Setup

1. Run `npm install` from the repository root.
2. Copy `server/.env.example` to `server/.env` and configure `MONGO_URI` and a long,
   private `ADMIN_KEY`. SMTP settings are optional; without them, enquiries are still
   saved but no email notification is sent.
3. Run `npm run dev` and open <http://localhost:5173>.
4. For production, run `npm run build`, then `npm start`. The Express server serves
   the built client and API from the same origin.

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
