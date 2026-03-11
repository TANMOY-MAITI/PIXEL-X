const express = require("express");
const router = express.Router();
const { QueueEntry, DailyOffice, OFFICE_CAPACITY, generateSlots } = require("../models/Queue");

// ─── Helper: Get today's date string ──────────────────────────────────────────
function getTodayDate() {
  return new Date().toISOString().split("T")[0]; // "YYYY-MM-DD"
}

// ─── Helper: Async queue wait simulation ──────────────────────────────────────
// Simulates processing delay per slot group (as requested)
async function processQueueSlot(slotIndex, entries) {
  return new Promise((resolve) => {
    // Each slot group waits proportionally (demo: 100ms per slot index)
    const waitTime = slotIndex * 100;
    setTimeout(() => {
      resolve({
        slotIndex,
        processed: entries.length,
        estimatedTime: `${slotIndex * 20} minutes from opening`,
      });
    }, waitTime);
  });
}

// ─── GET /api/offices ─────────────────────────────────────────────────────────
// Returns all office types with their info
router.get("/offices", (req, res) => {
  const offices = Object.entries(OFFICE_CAPACITY).map(([key, val]) => ({
    id: key,
    name: val.name,
    icon: val.icon,
    capacities: {
      small: val.small,
      medium: val.medium,
      large: val.large,
    },
  }));
  res.json({ success: true, offices });
});

// ─── GET /api/queue/status/:officeType/:citySize ───────────────────────────────
// Returns live queue status for an office today
router.get("/queue/status/:officeType/:citySize", async (req, res) => {
  try {
    const { officeType, citySize } = req.params;
    const today = getTodayDate();

    let dailyOffice = await DailyOffice.findOne({ officeType, citySize, date: today });

    // If no record for today, create one fresh
    if (!dailyOffice) {
      const officeData = OFFICE_CAPACITY[officeType];
      if (!officeData) return res.status(400).json({ success: false, message: "Invalid office type" });

      const totalCapacity = officeData[citySize];
      const slots = generateSlots(totalCapacity);

      dailyOffice = await DailyOffice.create({
        officeType,
        citySize,
        date: today,
        totalCapacity,
        slots,
      });
    }

    const waitingCount = await QueueEntry.countDocuments({
      officeType, citySize, date: today, status: "waiting"
    });

    res.json({
      success: true,
      office: OFFICE_CAPACITY[officeType]?.name,
      icon: OFFICE_CAPACITY[officeType]?.icon,
      date: today,
      totalCapacity: dailyOffice.totalCapacity,
      totalBooked: dailyOffice.totalBooked,
      spotsLeft: dailyOffice.totalCapacity - dailyOffice.totalBooked,
      waitingNow: waitingCount,
      slots: dailyOffice.slots.map((s) => ({
        slotIndex: s.slotIndex,
        time: s.slotDisplay,
        capacity: s.capacity,
        booked: s.booked,
        available: s.capacity - s.booked,
        isFull: s.booked >= s.capacity,
      })),
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// ─── POST /api/queue/join ──────────────────────────────────────────────────────
// User joins the queue — assigns slot using async queue logic
router.post("/queue/join", async (req, res) => {
  try {
    const { name, phone, purpose, officeType, citySize } = req.body;

    // Validate inputs
    if (!name || !phone || !purpose || !officeType || !citySize) {
      return res.status(400).json({ success: false, message: "All fields are required" });
    }
    if (!OFFICE_CAPACITY[officeType]) {
      return res.status(400).json({ success: false, message: "Invalid office type" });
    }

    const today = getTodayDate();

    // Get or create daily office record
    let dailyOffice = await DailyOffice.findOne({ officeType, citySize, date: today });
    if (!dailyOffice) {
      const officeData = OFFICE_CAPACITY[officeType];
      const totalCapacity = officeData[citySize];
      const slots = generateSlots(totalCapacity);
      dailyOffice = await DailyOffice.create({ officeType, citySize, date: today, totalCapacity, slots });
    }

    // Check if office is full
    if (dailyOffice.totalBooked >= dailyOffice.totalCapacity) {
      return res.status(400).json({
        success: false,
        message: "Sorry! This office is fully booked for today. Please try tomorrow.",
      });
    }

    // ── Async Queue Slot Assignment ──────────────────────────────────────────
    // Find the first slot that still has space
    let assignedSlot = null;
    for (let i = 0; i < dailyOffice.slots.length; i++) {
      const slot = dailyOffice.slots[i];
      if (slot.booked < slot.capacity) {
        // Simulate async queue processing wait
        const processed = await processQueueSlot(i, [name]);
        console.log(`[Queue] Slot ${i} processed: ${JSON.stringify(processed)}`);
        assignedSlot = slot;
        dailyOffice.slots[i].booked += 1;
        break;
      }
    }

    if (!assignedSlot) {
      return res.status(400).json({ success: false, message: "No slots available today." });
    }

    // Assign queue number
    dailyOffice.totalBooked += 1;
    const queueNumber = dailyOffice.totalBooked;
    dailyOffice.markModified("slots"); // needed for mongoose to detect array changes
    await dailyOffice.save();

    // Create queue entry
    const entry = await QueueEntry.create({
      name,
      phone,
      purpose,
      officeType,
      citySize,
      officeName: OFFICE_CAPACITY[officeType].name,
      queueNumber,
      slotIndex: assignedSlot.slotIndex,
      slotTime: assignedSlot.slotTime,
      slotDisplay: assignedSlot.slotDisplay,
      date: today,
    });

    // Calculate notification time (1 hour before slot)
    const [slotHour, slotMin] = assignedSlot.slotTime.split(":").map(Number);
    const notifyHour = slotHour - 1;
    const notifyDisplay = `${notifyHour > 12 ? notifyHour - 12 : notifyHour}:${slotMin.toString().padStart(2, "0")} ${notifyHour >= 12 ? "PM" : "AM"}`;

    res.json({
      success: true,
      message: "You have successfully joined the queue!",
      ticket: {
        queueNumber,
        name,
        phone,
        officeName: OFFICE_CAPACITY[officeType].name,
        icon: OFFICE_CAPACITY[officeType].icon,
        slotTime: assignedSlot.slotDisplay,
        notifyTime: notifyDisplay,
        date: today,
        status: "waiting",
        entryId: entry._id,
        spotsAhead: queueNumber - 1,
      },
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// ─── GET /api/queue/ticket/:id ────────────────────────────────────────────────
// Get ticket status by entry ID
router.get("/queue/ticket/:id", async (req, res) => {
  try {
    const entry = await QueueEntry.findById(req.params.id);
    if (!entry) return res.status(404).json({ success: false, message: "Ticket not found" });

    // Get live position
    const ahead = await QueueEntry.countDocuments({
      officeType: entry.officeType,
      citySize: entry.citySize,
      date: entry.date,
      queueNumber: { $lt: entry.queueNumber },
      status: { $in: ["waiting", "notified"] },
    });

    res.json({
      success: true,
      ticket: {
        queueNumber: entry.queueNumber,
        name: entry.name,
        officeName: entry.officeName,
        slotTime: entry.slotDisplay,
        date: entry.date,
        status: entry.status,
        notified: entry.notified,
        spotsAhead: ahead,
      },
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// ─── GET /api/queue/all/:officeType/:citySize ──────────────────────────────────
// Admin: get all entries for today
router.get("/queue/all/:officeType/:citySize", async (req, res) => {
  try {
    const { officeType, citySize } = req.params;
    const today = getTodayDate();
    const entries = await QueueEntry.find({ officeType, citySize, date: today }).sort("queueNumber");
    res.json({ success: true, total: entries.length, entries });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// ─── PATCH /api/queue/notify-slot ────────────────────────────────────────────
// Trigger notifications for a slot (called by cron job)
router.patch("/queue/notify-slot", async (req, res) => {
  try {
    const { officeType, citySize, slotIndex } = req.body;
    const today = getTodayDate();

    const entries = await QueueEntry.updateMany(
      { officeType, citySize, slotIndex, date: today, status: "waiting" },
      { $set: { status: "notified", notified: true } }
    );

    res.json({
      success: true,
      message: `Notified ${entries.modifiedCount} people for slot ${slotIndex}`,
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

module.exports = router;
