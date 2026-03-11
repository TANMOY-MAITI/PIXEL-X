# 🚀 QueueLess — Setup Guide (Ubuntu + VS Code)

## 📁 Project Structure
```
queueless/
├── backend/
│   ├── server.js
│   ├── routes/queue.js
│   ├── models/Queue.js
│   ├── .env
│   └── package.json
└── frontend/
    ├── index.html
    └── app.js
```

---

## ⚙️ STEP 1 — Install Node.js (if not already)
Open terminal in VS Code and run:
```bash
node -v   # check if installed
npm -v    # check npm
```
If not installed:
```bash
sudo apt update
sudo apt install nodejs npm -y
```

---

## ⚙️ STEP 2 — Setup MongoDB

### Option A: MongoDB Atlas (Cloud - Recommended for hackathon)
1. Go to https://www.mongodb.com/atlas
2. Sign up free → Create a cluster (free tier)
3. Click "Connect" → "Drivers" → copy the connection string
4. It looks like: `mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/queueless`
5. Paste it in `backend/.env` as MONGO_URI

### Option B: Local MongoDB
```bash
sudo apt install mongodb -y
sudo systemctl start mongodb
# Use: mongodb://localhost:27017/queueless in .env
```

---

## ⚙️ STEP 3 — Start the Backend
```bash
cd backend
npm install
npm run dev    # uses nodemon for auto-restart
```
You should see:
```
✅ Connected to MongoDB
🚀 QueueLess server running on http://localhost:5000
⏰ Notification cron job started
```

---

## ⚙️ STEP 4 — Open the Frontend
Simply open `frontend/index.html` in your browser:
```bash
cd frontend
# Option 1: Just open the file
xdg-open index.html

# Option 2: Use VS Code Live Server extension (recommended)
# Right-click index.html → "Open with Live Server"
```

---

## 🧪 Test the App
1. Select "RTO" → "Medium City" → Click "Check Live Queue Status"
2. You'll see today's slots (auto-generated based on capacity data)
3. Click "Join Queue" → Enter name, phone, purpose
4. Get your ticket with queue number + slot time!

---

## 🔑 API Endpoints (for testing in browser/Postman)
```
GET  http://localhost:5000/api/offices
GET  http://localhost:5000/api/queue/status/rto/medium
POST http://localhost:5000/api/queue/join
     Body: { "name":"Test", "phone":"9876543210", "purpose":"License", "officeType":"rto", "citySize":"medium" }
GET  http://localhost:5000/api/queue/ticket/:id
GET  http://localhost:5000/api/queue/all/rto/medium
```

---

## 📱 Add Twilio SMS Later (Optional)
1. Sign up at https://twilio.com (free trial gives you credits)
2. Get Account SID, Auth Token, Phone Number
3. Add to `backend/.env`:
   ```
   TWILIO_ACCOUNT_SID=ACxxxxxxxx
   TWILIO_AUTH_TOKEN=xxxxxxxx
   TWILIO_PHONE_NUMBER=+1234567890
   ```
4. Uncomment the Twilio block in `server.js`

---

## 🎯 Hackathon Pitch Points
- Solves a REAL India problem (6hr waits at RTOs, hospitals)
- Capacity data based on real government office data
- Smart slot assignment with async queue processing
- 1-hour advance notification system
- Scales to any city size
- Zero app download needed (pure web)
