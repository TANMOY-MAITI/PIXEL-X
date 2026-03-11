require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const cron = require("node-cron");

const queueRoutes = require("./routes/queue");
const { QueueEntry, DailyOffice, OFFICE_CAPACITY, generateSlots } = require("./models/Queue");

const app = express();
const PORT = process.env.PORT || 5000;

// ─── Middleware ────────────────────────────────────────────────────────────────
app.use(cors());
app.use(express.json());

// ─── Routes ───────────────────────────────────────────────────────────────────
app.use("/api", queueRoutes);

// Health check
app.get("/", (req, res) => {
  res.json({ message: "🟢 QueueLess Backend is running!", time: new Date().toISOString() });
});

// ─── MongoDB Connection ────────────────────────────────────────────────────────
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("✅ Connected to MongoDB");
    startServer();
  })
  .catch((err) => {
    console.error("❌ MongoDB connection error:", err.message);
    process.exit(1);
  });

// ─── Cron Job: Notify people 1 hour before their slot ─────────────────────────
// Runs every minute, checks if any slot starts in exactly 60 minutes
function startNotificationCron() {
  cron.schedule("* * * * *", async () => {
    try {
      const now = new Date();
      const notifyHour = now.getHours() + 1; // 1 hour from now
      const notifyMin = now.getMinutes();
      const notifyTimeStr = `${notifyHour.toString().padStart(2, "0")}:${notifyMin.toString().padStart(2, "0")}`;
      const today = now.toISOString().split("T")[0];

      // Find all waiting entries whose slot time matches 1 hour from now
      const toNotify = await QueueEntry.find({
        date: today,
        slotTime: notifyTimeStr,
        status: "waiting",
        notified: false,
      });

      if (toNotify.length > 0) {
        console.log(`\n🔔 [CRON] Notifying ${toNotify.length} people for slot at ${notifyTimeStr}`);

        for (const entry of toNotify) {
          // In production: send SMS via Twilio here
          // For now: mark as notified and log
          entry.status = "notified";
          entry.notified = true;
          await entry.save();

          console.log(
            `  ✉️  Notified: ${entry.name} | Queue #${entry.queueNumber} | Phone: ${entry.phone} | Slot: ${entry.slotDisplay}`
          );

          // ── Twilio SMS (uncomment when you have keys) ──────────────────────
          // const twilio = require('twilio')(process.env.TWILIO_ACCOUNT_SID, process.env.TWILIO_AUTH_TOKEN);
          // await twilio.messages.create({
          //   body: `Hello ${entry.name}! Your turn at ${entry.officeName} is in 1 hour (Slot: ${entry.slotDisplay}). Queue #${entry.queueNumber}. Please reach on time!`,
          //   from: process.env.TWILIO_PHONE_NUMBER,
          //   to: `+91${entry.phone}`
          // });
        }
      }
    } catch (err) {
      console.error("[CRON ERROR]", err.message);
    }
  });

  console.log("⏰ Notification cron job started (runs every minute)");
}

// ─── Start Server ──────────────────────────────────────────────────────────────
function startServer() {
  app.listen(PORT, () => {
    console.log(`\n🚀 QueueLess server running on http://localhost:${PORT}`);
    console.log(`📋 API Endpoints:`);
    console.log(`   GET  /api/offices`);
    console.log(`   GET  /api/queue/status/:officeType/:citySize`);
    console.log(`   POST /api/queue/join`);
    console.log(`   GET  /api/queue/ticket/:id`);
    console.log(`   GET  /api/queue/all/:officeType/:citySize`);
    startNotificationCron();
  });
}
