# 🎫 QueueLess — National Virtual Queue System

> Skip the queue. Not the service.

QueueLess is a web-based virtual queue management system built for Indian government offices. It lets citizens book their token online, get assigned a time slot, and receive a notification 1 hour before their turn — eliminating physical waiting entirely.

Built as part of the **Digital India** initiative to solve the real problem of millions of citizens wasting 4+ hours daily at RTOs, hospitals, passport offices, and more.

---

## 🚀 Features

- 🏛️ **6+ Office Types** — RTO, Passport, Aadhaar, Municipal, Hospital OPD, Land Records
- 🏙️ **3 City Sizes** — Small district, medium city, big city (with real capacity data)
- 🎫 **Smart Slot Assignment** — Auto-assigns time slots using async queue processing
- 🔔 **1-Hour Notification** — Cron job alerts users before their turn (Twilio-ready)
- 📊 **Live Queue Dashboard** — Real-time slot availability and booking status
- 🛡️ **Admin Panel** — View all bookings, filter by office and city

---

## 🛠️ Tech Stack

| Layer | Tech |
|-------|------|
| Frontend | React 18 + Vite |
| Backend | Node.js + Express |
| Database | MongoDB (Mongoose) |
| Scheduler | node-cron |
| SMS (optional) | Twilio |

---

## ⚙️ Setup

### Backend
```bash
