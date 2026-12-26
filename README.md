# Paradise Tours — Full-Stack Web Application

A dark, sleek, mobile-responsive full-stack web application for **Paradise Tours**, organizing guided group and private trips across the Northern Areas of Pakistan (Swat/Kalam, Naran/Kaghan, Shogran, Babusar Top, Mushkpuri Top, and Nathia Gali).

Designed to be shared directly from **Instagram, Facebook, TikTok, and WhatsApp** bios so travelers can instantly browse packages, compare transparent PKR pricing, read day-by-day itineraries, submit booking requests, and post reviews.

**Live Website:** [https://paradise-tours-three.vercel.app/](https://paradise-tours-three.vercel.app/)  
**WhatsApp Support:** `0328-5764570` ([Chat on WhatsApp](https://wa.me/923285764570))

---

## Key Features

- **Mobile-First Dark UI:** Clean dark theme with transparent brand logo, readable typography, subtle white background accents, and responsive Bootstrap 5 layout.
- **Live Tour Catalog & Filters:** Filter packages dynamically by **destination** (Swat/Kalam, Naran/Kaghan, Galiyat) and **maximum budget (PKR)**.
- **Full Itinerary Pages (`/tour.html?id=X`):** Dedicated page for each tour displaying pickup timings, day-by-day itinerary, inclusions, important notes, and pricing.
- **Seat Booking Requests:** Generates a unique Booking Reference ID (`PT-YYYY-XXXX`), calculates the true estimated total server-side from the database price, saves the booking in PostgreSQL, and sends an email notification.
- **Customer Reviews:** Displays real reviews stored in PostgreSQL (newest first) and allows travelers to submit new 1–5 star reviews.
- **Private & Custom Trip Inquiries:** Contact form saved to the database with email alerts, plus one-tap WhatsApp links for quick confirmation.
- **Cloud-Ready Deployment:** Runs locally in VS Code and deploys seamlessly to **Vercel** + **Neon Cloud PostgreSQL**.

---

## Tour Packages Included

| ID | Package Name | Region | Duration | Price (PKR) | Pickups (Peshawar / Islamabad) |
| :-: | :--- | :--- | :--- | :---: | :--- |
| 1 | Kalam Winter Tour | Swat / Kalam | 2 Days / 2 Nights | 8,500 | 10:00 PM / 1:00 AM |
| 2 | Naran, Babusar Top & Shogran Tour | Naran / Kaghan | 3 Days / 2 Nights | 13,000 | 10:00 PM / 1:00 AM |
| 3 | Mushkpuri Top One-Day Tour | Galiyat | 1 Day | 4,000 | 5:30 AM / 8:00 AM |
| 4 | Nathia Gali & Ayubia One-Day Trip | Galiyat | 1 Day | 4,000 | 5:30 AM / 8:00 AM |

---

## Tech Stack

| Layer | Technologies |
| :--- | :--- |
| **Frontend** | HTML5, CSS3, Bootstrap 5 (CDN), Vanilla JavaScript (`fetch` API) |
| **Backend** | Node.js, Express.js (REST API) |
| **Database** | PostgreSQL (`pg` driver) — Local or **Neon Cloud PostgreSQL** (SSL) |
| **Email Alerts** | Nodemailer (Gmail SMTP via environment variables) |
| **Hosting** | Vercel (`@vercel/node` + `@vercel/static` via `vercel.json`) |

---

## Project Structure

```text
paradise-tours/
├── server.js          # Express REST API + Vercel serverless export
├── db.js              # PostgreSQL pool (supports DATABASE_URL + SSL or local DB_*)
├── mailer.js          # Nodemailer email helper (HTML-escaped, safe fallback)
├── schema.sql         # Creates all 5 relational PostgreSQL tables
├── seed.sql           # Neon-safe seed script (4 tours, 16 itinerary days, 4 reviews)
├── vercel.json        # Vercel build & routing config (/api/* -> server.js, /* -> public/)
├── package.json       # Scripts and dependencies (dotenv, express, nodemailer, pg)
├── .env.example       # Environment variable template (placeholders only)
├── README.md          # Project documentation
└── public/
    ├── index.html     # Home page (hero, tours, filters, facilities, private trips, reviews, contact)
    ├── tour.html      # Tour detail page (itinerary, inclusions, exclusions, booking form)
    ├── css/
    │   └── style.css  # Custom dark theme & responsive styling
    ├── js/
    │   ├── app.js     # Loads tours/reviews, handles filters & review/inquiry forms
    │   └── tour.js    # Loads single tour itinerary & handles booking submission
    └── images/
        ├── logo-dark.png
        ├── mahodand.jpg
        ├── lake.jpg
        └── mushkpuri.jpg
