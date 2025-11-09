# Next‑Gen CRM (Masters' Union )

MERN-style stack with **Express + Prisma + PostgreSQL + Socket.io** and **React + Redux Toolkit + Recharts + Framer Motion + GSAP**.

## Quick Start (Docker)

```bash
docker compose up --build
```

- Web: http://localhost:5173
- API: http://localhost:8080/api/v1

Seeded users:
- admin@example.com / admin123
- manager@example.com / manager123
- sales@example.com / sales123

## Local (without Docker)

- Copy `backend/.env.example` to `backend/.env` and adjust values.
- In `/backend`:
  ```bash
  npm i
  npx prisma migrate dev --name init
  npm run prisma:seed
  npm start
  ```
- In `/frontend`:
  ```bash
  npm i
  npm run dev
  ```
