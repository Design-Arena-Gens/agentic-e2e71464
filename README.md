<div align="center">

# AnnapurnaAI – Ancient Indian Food Recommender

Personalised Ayurvedic nourishment companion delivering disease-aware food recommendations, holistic dashboards, and guided remedies.

</div>

## Tech Stack

- React 18 + Vite + TypeScript (Tailwind CSS, Recharts, React Router)
- Node.js 18 + Express + MongoDB (Mongoose, JWT auth)
- Vercel (static frontend + serverless Express API)

## Local Development

```bash
npm install
cp backend/.env.example backend/.env        # update credentials
npm run dev                                 # runs Express (4000) + Vite (5173)
```

Access the app at `http://localhost:5173`. API requests proxy to `http://localhost:4000`.

### Environment Variables

| Name | Description |
| --- | --- |
| `MONGODB_URI` | MongoDB Atlas connection string |
| `JWT_SECRET` | Secret used to sign JWTs |
| `CLIENT_ORIGIN` | Frontend origin (defaults to `*`) |

## Deployment

The project is ready for Vercel. The static frontend builds from `frontend/` and routes are proxied to the serverless Express handler in `api/index.js`. Required env vars should be configured in Vercel before deploying.

```bash
npm install
npm run build
vercel deploy --prod --yes --token $VERCEL_TOKEN --name agentic-e2e71464
```

## Project Structure

```
.
├── api/                    # Serverless Express entrypoint for Vercel
├── backend/                # Node + Express API
│   ├── src/controllers/    # Route controllers
│   ├── src/models/         # Mongoose models
│   ├── src/routes/         # Express routes
│   └── src/utils/          # DB connection + seed data
├── frontend/               # React + Vite client
│   ├── src/components/     # UI components
│   ├── src/context/        # Auth context
│   ├── src/pages/          # Route views
│   └── tailwind config     # Theme + styling
└── vercel.json             # Deployment routing config
```

## Key Features

- Email/password auth with JWT, profile onboarding for Ayurvedic context.
- Responsive Ayurvedic UI (earthy palette, card layouts, mobile-first).
- Dashboard visualisations: health score, hydration, calories, sleep, Recharts trends.
- Food recommendations with disease filters, featured foods, remedy of the day.
- Rule-based Chatbot combining curated foods/remedies for symptomatic guidance.

## Testing Checklist

- Signup → redirected to profile setup → dashboard.
- Login/logout flow.
- Dashboard stats creation and chart updates.
- Remedies filtering + chatbot responses.
- Public pages accessible without auth; protected routes gated.
