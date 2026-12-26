# Paradise Tours — Full-Stack Web App (VS Code Setup Guide)

A simple, beginner-friendly full-stack web application built with:
- **Frontend:** HTML5, CSS3, Bootstrap 5 (CDN), Vanilla JavaScript (`fetch` API)
- **Backend:** Node.js + Express.js
- **Database:** PostgreSQL (`pg` library with parameterized SQL queries)
- **Email:** Nodemailer (sends booking requests & contact inquiries to the owner email)

## Folder Structure
```
paradise-tours/
├── server.js
├── db.js
├── mailer.js
├── schema.sql
├── seed.sql
├── .env.example
├── package.json
├── README.md
└── public/
    ├── index.html
    ├── tour.html
    ├── css/style.css
    ├── js/app.js
    ├── js/tour.js
    └── images/
        ├── mahodand.jpg
        ├── lake.jpg
        ├── mushkpuri.jpg
        └── logo-dark.png
```

## Step-by-Step Setup in VS Code

1. **Install Node.js and PostgreSQL** on your computer.
2. **Open the `paradise-tours/` folder** in VS Code.
3. **Install dependencies:**
   ```bash
   npm install
   ```
4. **Create the PostgreSQL database:**
   ```sql
   CREATE DATABASE paradise_tours;
   ```
5. **Run the schema and seed scripts:**
   ```bash
   psql -U postgres -d paradise_tours -f schema.sql
   psql -U postgres -d paradise_tours -f seed.sql
   ```
6. **Configure environment variables:**
   Copy `.env.example` to `.env` and fill in your PostgreSQL password plus your owner email and Gmail App Password:
   ```
   OWNER_EMAIL=your_email@gmail.com
   SMTP_USER=your_email@gmail.com
   SMTP_PASS=your_16_char_app_password
   ```
7. **Replace social media link placeholders** inside `public/index.html`:
   - `https://REPLACE_WITH_INSTAGRAM_URL`
   - `https://REPLACE_WITH_FACEBOOK_URL`
   - `https://REPLACE_WITH_TIKTOK_URL`
   - `https://wa.me/923285764570` (already set to your WhatsApp number!)
8. **Start the server:**
   ```bash
   npm start
   ```
   Open `http://localhost:3000` in your browser.
