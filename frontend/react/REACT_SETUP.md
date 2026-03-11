# ⚛️ QueueLess — React Frontend Setup

## 📁 Project Structure
```
queueless/
├── backend/               ← already set up
│   ├── server.js
│   ├── routes/queue.js
│   ├── models/Queue.js
│   └── .env
└── frontend/
    ├── index.html         ← Vite entry point
    ├── vite.config.js     ← Vite + proxy config
    ├── package.json
    ├── .env.example
    └── src/
        ├── main.jsx       ← React root
        └── App.jsx        ← Your full app ✅
```

---

## ⚙️ STEP 1 — Install Node.js (if not already)
```bash
node -v   # should be 18+
npm -v
```

---

## ⚙️ STEP 2 — Start the Backend (must run first)
```bash
cd backend
npm install
npm run dev
```
You should see:
```
✅ Connected to MongoDB
🚀 QueueLess server running on http://localhost:5000
```

---

## ⚙️ STEP 3 — Install & Start the React Frontend
```bash
cd frontend
npm install
npm run dev
```
Open: **http://localhost:3000**

> The Vite proxy automatically forwards `/api` calls to `http://localhost:5000`
> so no CORS issues! 🎉

---

## ⚙️ STEP 4 — Build for Production
```bash
npm run build
# Output goes to: dist/
```
You can then serve the `dist/` folder with any static host (Netlify, Vercel, etc.)

---

## 🧪 Test Checklist
- [ ] Landing page loads with hero image
- [ ] Login/Signup works (stored in localStorage)
- [ ] Book Token → Select office → Select city
- [ ] Live queue status loads from backend
- [ ] Join queue → get ticket with queue number
- [ ] Admin dashboard shows bookings

---

## 🔑 API Endpoints (backend at :5000)
```
GET  /api/offices
GET  /api/queue/status/:officeType/:citySize
POST /api/queue/join     { name, phone, purpose, officeType, citySize }
GET  /api/queue/ticket/:id
GET  /api/queue/all/:officeType/:citySize
```

---

## 🚀 Hackathon Deployment Tips
- Frontend → Deploy to **Vercel** (just drag & drop the dist folder or connect GitHub)
- Backend → Deploy to **Railway** or **Render** (free tier, supports Node + MongoDB)
- Update `API` const in `App.jsx` to your deployed backend URL before building

---

## 📱 Tech Stack
| Layer | Tech |
|-------|------|
| Frontend | React 18 + Vite |
| Styling | Inline styles (no CSS framework needed) |
| Fonts | Google Fonts: Rajdhani + Hind |
| Backend | Node.js + Express |
| Database | MongoDB (Mongoose) |
| Scheduler | node-cron (1hr notifications) |
| SMS (optional) | Twilio |
