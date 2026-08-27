# Thread & Needle

Thread & Needle is a responsive tailor management workspace for tracking customers, measurements, orders, production, payments, inventory, deliveries, staff, expenses, reports, invoices, and notifications.

## Tech stack
- Oxlint for fast JavaScript linting

## Run locally

```bash
npm install
npm run dev
```

Production commands:

```bash
npm run build
npm run preview
```

The app uses a mocked sign-in flow: any valid-looking email or phone with a password of at least six characters works, as does the simulated Google button. The session is persisted in browser storage until logout. Forgot Password sends a simulated OTP; any six-digit code completes the reset flow.

## Current features
- Local mock data and reducer-backed updates shared across the workspace

This is frontend-only. It has no real authentication, backend, Google API, or payment integration. Backend integration points and expected API contracts are documented in `PROGRESS.md`.
