# Subscription Store BD

A separate Next.js frontend and Express/MongoDB backend foundation for Subscription Store BD.

## Technology stack

- Next.js 16, React 19, JavaScript
- Tailwind CSS 4 and shadcn/ui
- Framer Motion, GSAP, Lucide React
- Express 5, Mongoose, MongoDB Atlas
- Cloudinary SDK
- Zustand, Axios, React Hook Form, Zod

## Requirements

- Node.js 20.19+, 22.13+, or 24+
- npm
- Git
- MongoDB Atlas account for database connectivity
- Cloudinary account for image integration

## Installation

Run commands from `subscription-store-bd/`.

```powershell
npm install
npm install --prefix frontend
npm install --prefix backend
```

Create local environment files from the examples:

```powershell
Copy-Item frontend\.env.local.example frontend\.env.local
Copy-Item backend\.env.example backend\.env
```

## Run

```powershell
npm run dev
```

Independent applications:

```powershell
npm run dev:frontend
npm run dev:backend
```

URLs:

- Frontend: http://localhost:3000
- Backend: http://localhost:5000
- Health: http://localhost:5000/api/v1/health

## MongoDB Atlas

1. Create an account at MongoDB Atlas.
2. Create a cluster.
3. Add a database user with a username and password.
4. Allow your current IP address in Network Access.
5. Use Connect > Drivers to copy the connection URI.
6. Put the URI in `backend/.env` as `MONGODB_URI`.

Do not publish database credentials in chat or commit `.env` files.

## Cloudinary

Put the cloud name, API key, and API secret from the Cloudinary dashboard into `backend/.env`.
No credentials are required for the initial health check.
