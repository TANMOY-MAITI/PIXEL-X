const mongoose = require("mongoose");

// ─── Office Capacity Data (from your table) ───────────────────────────────────
const OFFICE_CAPACITY = {
  rto: {
    name: "RTO (Driving License / Vehicle)",
    icon: "🚗",
    small: 225,   // avg of 150-300
    medium: 550,  // avg of 400-700
    large: 1150,  // avg of 800-1500
  },
  passport: {
    name: "Passport Seva Kendra",
    icon: "📘",
    small: 75,
    medium: 550,
    large: 1250,
  },
  aadhaar: {
    name: "Aadhaar / CSC Center",
    icon: "🪪",
    small: 200,
    medium: 450,
    large: 800,
  },
  municipal: {
    name: "Municipal Office",
    icon: "🏛️",
    small: 350,
    medium: 750,
    large: 1500,
  },
  hospital: {
    name: "Government Hospital OPD",
    icon: "🏥",
    small: 650,
    medium: 2000,
    large: 5000,
  },
  land: {
    name: "Land Records / Tehsil Office",
    icon: "📜",
    small: 275,
    medium: 600,
    large: 1000,
  },
};

// ─── Slot Generator ────────────────────────────────────────────────────────────
// Office hours: 9 AM to 5 PM = 8 hours = 480 mins
// Each slot = 20 people, gets notified 1 hour before their slot
function generateSlots(totalCapacity) {
  const slots = [];
  const SLOT_SIZE = 20;           // people per slot
  const START_HOUR = 9;           // 9:00 AM
  const END_HOUR = 17;            // 5:00 PM
  const totalSlots = Math.ceil(totalCapacity / SLOT_SIZE);
  const minutesPerSlot = Math.floor(((END_HOUR - START_HOUR) * 60) / totalSlots);

  for (let i = 0; i < totalSlots; i++) {
    const totalMinutes = START_HOUR * 60 + i * minutesPerSlot;
    const hour = Math.floor(totalMinutes / 60);
    const min = totalMinutes % 60;
    const timeStr = `${hour.toString().padStart(2, "0")}:${min.toString().padStart(2, "0")}`;
    const period = hour >= 12 ? "PM" : "AM";
    const displayHour = hour > 12 ? hour - 12 : hour === 0 ? 12 : hour;
    slots.push({
      slotIndex: i,
      slotTime: timeStr,
      slotDisplay: `${displayHour}:${min.toString().padStart(2, "0")} ${period}`,
      capacity: SLOT_SIZE,
      booked: 0,
    });
  }
  return slots;
}

// ─── Queue Entry Schema ────────────────────────────────────────────────────────
const QueueEntrySchema = new mongoose.Schema({
  // User info
  name: { type: String, required: true, trim: true },
  phone: { type: String, required: true },
  purpose: { type: String, required: true },

  // Office info
  officeType: { type: String, required: true, enum: Object.keys(OFFICE_CAPACITY) },
  citySize: { type: String, required: true, enum: ["small", "medium", "large"] },
  officeName: { type: String },

  // Queue info
  queueNumber: { type: Number, required: true },
  slotIndex: { type: Number, required: true },
  slotTime: { type: String, required: true },
  slotDisplay: { type: String, required: true },
  date: { type: String, required: true }, // "YYYY-MM-DD"

  // Status
  status: {
    type: String,
    enum: ["waiting", "notified", "called", "done", "cancelled"],
    default: "waiting",
  },
  notified: { type: Boolean, default: false },

  createdAt: { type: Date, default: Date.now },
});

// ─── Daily Office State Schema ─────────────────────────────────────────────────
// Tracks slots for each office per day
const DailyOfficeSchema = new mongoose.Schema({
  officeType: { type: String, required: true },
  citySize: { type: String, required: true },
  date: { type: String, required: true },
  totalCapacity: { type: Number, required: true },
  totalBooked: { type: Number, default: 0 },
  slots: { type: Array, default: [] },
  createdAt: { type: Date, default: Date.now },
});

DailyOfficeSchema.index({ officeType: 1, citySize: 1, date: 1 }, { unique: true });

const QueueEntry = mongoose.model("QueueEntry", QueueEntrySchema);
const DailyOffice = mongoose.model("DailyOffice", DailyOfficeSchema);

module.exports = { QueueEntry, DailyOffice, OFFICE_CAPACITY, generateSlots };
