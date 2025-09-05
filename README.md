# Ticketing Frontend v2 (Demo)

This is a frontend-only ticketing app for demo purposes.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:5173

## Demo credentials (all passwords = `password123`)

Customers:
- customer1
- customer2
- customer3

Agents:
- agent1
- agent2
- agent3

Admins:
- admin1
- admin2

## Docker (build & run)

Build production bundle and docker image:

```bash
npm run build
docker build -t ticketing-frontend:v1 .
docker run -p 8080:80 ticketing-frontend:v1
```

App will be served on http://localhost:8080

## Notes

- Access token is kept in memory for demo; refresh token is persisted to localStorage to allow session restore.
- All tickets and messages are stored locally in `localStorage` for convenience.
- Form validation on login and ticket creation uses `react-hook-form` + `zod`.
