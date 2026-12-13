# Mediqo

Mediqo is a doctor appointment platform with three apps in one repository: a patient website, an admin and doctor dashboard, and an Express API.

## What it does

- Patients browse doctors by speciality, book an available time, manage appointments, and pay online.
- Admins add doctors, manage availability, and review appointments.
- Doctors view their appointments, update their profile and availability, and complete or cancel visits.

Doctor cards on the patient site are loaded from the API. To show bookable doctors after deployment, sign in to the admin dashboard and add each doctor with their real details and portrait. The illustrated portraits on specialty cards are decorative.

Until a specialty has five real profiles, the catalog fills remaining spaces with visibly labeled demo profiles. Demo profiles are illustrative, cannot be booked, and are never sent to the backend. Real doctor profiles always appear first.

Booking slots use `BOOKING_TIMEZONE` on the backend and `VITE_BOOKING_TIMEZONE` on the frontend. Set both to the same IANA timezone; they default to `Asia/Kolkata`.

Paid appointments are not cancelled through the app because it does not yet automate refunds. Handle those cancellations and refunds manually with the payment provider.

## Run locally

Requires Node.js 20+, npm, MongoDB, and Cloudinary credentials for image uploads. Payment credentials are needed only for payment flows.

1. Copy each app's `.env.example` to `.env` and fill in the values. The backend expects `MONGODB_URI` to be the MongoDB server URL; it uses the `prescripto` database for compatibility with existing deployments.
2. In `backend`, run `npm ci` and `npm start`.
3. In `frontend`, run `npm ci` and `npm run dev`.
4. In `admin`, run `npm ci` and `npm run dev -- --port 5174`.

The frontend runs at `http://localhost:5173`, the dashboard at `http://localhost:5174`, and the API at `http://localhost:4000`. The API health endpoint is `/health`.

## Checks

Run `npm run lint` and `npm run build` in both React apps. Run `node --check` on backend JavaScript files. GitHub Actions runs these checks on pushes and pull requests.

## Deployment

Deploy each folder as a separate service from this repository. Set the environment variables from the example files in each service. Set `FRONTEND_URL` and `ADMIN_URL` to the deployed app origins without trailing slashes. The two Vite apps use the included `vercel.json` rewrites for client side routes. Keep all secret keys in the host environment, never in `VITE_` variables except the public Razorpay key ID.

Payment confirmation checks the provider order or session on the server. For production Stripe payments, add a signed webhook for reliable confirmation when a customer does not return to the website after checkout.
