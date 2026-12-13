# Mediqo

Mediqo is a doctor appointment platform with three apps in one repository: a patient website, an admin and doctor dashboard, and an Express API.

## What it does

- Patients browse doctors by speciality, book an available time, manage appointments, and pay online.
- Admins add doctors, manage availability, and review appointments.
- Doctors view their appointments, update their profile and availability, and complete or cancel visits.

Doctor cards on the patient site are loaded from the API. To show bookable doctors after deployment, sign in to the admin dashboard and add each doctor with their real details and portrait. The illustrated portraits on specialty cards are decorative.

The patient catalog now displays only doctor records returned by the API. Add actual clinicians through the admin dashboard before opening a production booking service. A training dataset with five synthetic accounts in each of the six specialties is available for local development only; production hides and rejects these accounts.

For local training accounts, point `MONGODB_URI` to a local MongoDB instance and run `npm run seed:test-doctors` in `backend`. The script creates 30 bookable local accounts and writes their Mongo IDs, login emails and generated passwords to `backend/seed-output/doctor-credentials.txt`. This file is ignored by Git. Existing accounts keep their passwords and the script cannot recover them. Never publish the training identities as real clinicians or commit the credential file. The portraits are illustrative assets.

The doctor dashboard now confirms bookings. Patients and admins can see confirmation status; doctors confirm before marking a visit completed. Existing signed-in sessions must sign in again after this release because tokens now carry an explicit role and expiration.

The directory includes an optional AI specialty guide. Set `NVIDIA_API_KEY` on the backend and optionally `NVIDIA_MODEL`; never put the key in a `VITE_` variable. It routes a short, voluntarily entered question to one of the directory's specialties. It does not diagnose or store the question in the database. If the key is missing, the guide reports that it is unavailable. Nvidia receives the submitted text.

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

Payment confirmation checks the provider order or session on the server. For production Stripe payments, set `STRIPE_WEBHOOK_SECRET` and register `POST /api/webhooks/stripe` for `checkout.session.completed` and `checkout.session.async_payment_succeeded`; the signed webhook keeps the appointment paid state up to date even if the customer does not return. Set payment gateway credentials and test the complete payment and refund flow in the gateway's sandbox before enabling live payments. Paid cancellations still require manual refund handling.
