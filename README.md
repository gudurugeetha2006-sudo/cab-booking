# RideFlow - Cab Booking Platform

RideFlow is a comprehensive ride-hailing platform inspired by Uber/Ola, featuring distinct interfaces for Passengers, Drivers, and Administrators.

## Architecture & Technical Stack

* **Frontend**: Next.js 15 (App Router), React 19, Tailwind CSS v4, Lucide React icons.
* **Authentication**: Firebase Authentication (Phone/OTP simulation ready).
* **Database**: Firebase Firestore (chosen over MongoDB for seamless AI Studio cloud persistence).
* **Maps**: Google Maps placeholder integrations.
* **Real-time**: Firebase Realtime capabilities replace Socket.io for serverless Next.js compatibility.

## Modules Included

1. **Passenger Dashboard** (`/passenger`): Book rides, view available cabs, track arrival, manage payment wallet.
2. **Driver Dashboard** (`/driver`): Toggle online/offline status, receive incoming ride requests, accept/decline logic.
3. **Admin Dashboard** (`/admin`): Complete overview of revenue, active drivers, recent rides, and system metrics.
4. **Landing Page** (`/`): High-converting marketing page with portal access.

## Note on External API Keys
To fully activate Stripe, Twilio, Google Maps, and Cloudinary:
1. Provide the relevant keys in the environment variables (see `.env.example`).
2. Integrate the respective SDKs into the Next.js API routes (`/app/api/...`).
