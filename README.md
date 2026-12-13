# Mediqo

Mediqo is a doctor appointment platform with three apps in one repository: a patient website, an admin and doctor dashboard, and an Express API.

## What it does

- Patients browse doctors by speciality, book an available time, manage appointments, and pay online.
- Admins add doctors, manage availability, and review appointments.
- Doctors view their appointments, update their profile and availability, and complete or cancel visits.

Doctor cards on the patient site are loaded from the hosted MongoDB API. Admins can add and manage additional doctors in the dashboard.

The interview portfolio roster contains 30 fictional, functional doctor accounts in hosted MongoDB, five in each of the six specialties. Existing hosted doctors remain untouched. The roster can book, confirm appointments, and use configured online payment gateways.

The hosted roster is managed by `npm run seed:hosted-interview-doctors -- --hosted` in `backend`. It uploads the included portrait assets to Cloudinary, creates or updates only its reserved `doctorNN@mediqo.test` accounts, and writes Mongo IDs, login emails, generated passwords and profile details to `backend/seed-output/hosted-doctor-credentials.txt`. This file is ignored by Git and stays on the machine running the script. The email addresses are login identifiers, not real mailboxes. Keep the file private. The portraits are illustrative and do not depict the named fictional people.

The doctor dashboard now confirms bookings. Patients and admins can see confirmation status; doctors confirm before marking a visit completed. Existing signed-in sessions must sign in again after this release because tokens now carry an explicit role and expiration.

The directory includes an optional AI specialty guide. Set `NVIDIA_API_KEY` on the backend and optionally `NVIDIA_MODEL`; never put the key in a `VITE_` variable. It routes a short, voluntarily entered question to one of the directory's specialties. It does not diagnose or store the question in the database. If the key is missing, the guide reports that it is unavailable. Nvidia receives the submitted text.

Booking slots use `BOOKING_TIMEZONE` on the backend and `VITE_BOOKING_TIMEZONE` on the frontend. Set both to the same IANA timezone; they default to `Asia/Kolkata`.

Paid appointments are not cancelled through the app because it does not yet automate refunds. Handle those cancellations and refunds manually with the payment provider.

## Run locally

Requires Node.js 20+, npm, a MongoDB connection, and Cloudinary credentials for image uploads. Payment credentials are needed only for payment flows.

1. Copy each app's `.env.example` to `.env` and fill in the values. The backend expects `MONGODB_URI` to be the MongoDB server URL; it uses the `prescripto` database for compatibility with existing deployments. The tested Nvidia model is `nvidia/nemotron-3.5-lightning-30b-a3b`.
2. In `backend`, run `npm ci` and `npm start`.
3. In `frontend`, run `npm ci` and `npm run dev`.
4. In `admin`, run `npm ci` and `npm run dev -- --port 5174`.

The frontend runs at `http://localhost:5173`, the dashboard at `http://localhost:5174`, and the API at `http://localhost:4000`. The API health endpoint is `/health`.

## Checks

Run `npm run lint` and `npm run build` in both React apps. Run `node --check` on backend JavaScript files. GitHub Actions runs these checks on pushes and pull requests.

## Deployment

Deploy each folder as a separate service from this repository. Set the environment variables from the example files in each service. Set `FRONTEND_URL` and `ADMIN_URL` to the deployed app origins without trailing slashes. The two Vite apps use the included `vercel.json` rewrites for client side routes. Keep all secret keys in the host environment, never in `VITE_` variables except the public Razorpay key ID.

Payment confirmation checks the provider order or session on the server. The patient page shows only configured gateways. Razorpay's public checkout key is supplied by the backend with the order, and the checkout signature is verified on the server. For reliable background confirmation, set `STRIPE_WEBHOOK_SECRET` and register `POST /api/webhooks/stripe` for `checkout.session.completed` and `checkout.session.async_payment_succeeded`. Set `RAZORPAY_WEBHOOK_SECRET` and register `POST /api/webhooks/razorpay` for `order.paid`. Both endpoints verify signatures on the raw request body. Set payment gateway credentials and test the complete payment and refund flow in the gateway's sandbox before enabling live payments. Paid cancellations still require manual refund handling.

## GitHub Releases

GitHub Releases are versioned source snapshots, separate from deployments. After merging the intended changes to `main`, open **Actions → Release → Run workflow**, select `main`, and enter a version such as `1.0.0`. The workflow runs the same app checks as CI, creates an annotated `v1.0.0` tag at the verified `main` commit, and publishes a GitHub Release with generated notes. GitHub provides source archives automatically. Existing tags cannot be moved to a different commit, and rerunning the same version for the same commit does not create a duplicate release. No credentials or `.env` files are included.
