# Phase 1 Setup Guide

## Starting directory

Run all project commands from:

```powershell
Set-Location "E:\Random Projects\subscription-store-bd"
```

## Install dependencies

```powershell
npm install
npm install --prefix frontend
npm install --prefix backend
```

## Configure environment

Copy the example environment files:

```powershell
Copy-Item frontend\.env.local.example frontend\.env.local
Copy-Item backend\.env.example backend\.env
```

Edit `backend/.env` with MongoDB Atlas and Cloudinary values when available.

## Development commands

```powershell
npm run dev
npm run dev:frontend
npm run dev:backend
npm run build
npm test
```

## Verification

- Open http://localhost:3000
- Open http://localhost:5000/api/v1/health
- The frontend health card should show the backend status

The project is intentionally limited to the development foundation. No storefront, dashboard, checkout, or e-commerce models/APIs are implemented.
