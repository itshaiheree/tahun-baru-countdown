import mongoose from "mongoose";

const MONGODB_URI = process.env.URI;

// Aktifkan debug untuk melihat query / connection
mongoose.set("debug", true);

export default async function connectDB() {
  if (mongoose.connection.readyState === 1) return mongoose;

  const b64 = process.env.MONGO_CA_B64;
  if (!MONGODB_URI || !b64) {
    throw new Error("URI atau MONGO_CA_B64 belum diset");
  }

  try {
    console.log(
      "🔌 Trying MongoDB:",
      MONGODB_URI.replace(/:[^:@/]+@/, ":***@") // sembunyikan password di log
    );

    const conn = await mongoose.connect(MONGODB_URI, {
      ca: Buffer.from(b64, "base64").toString("utf8"),
      serverSelectionTimeoutMS: 5000,
      socketTimeoutMS: 45000,
      bufferCommands: false, // cegah buffering error jika DB belum siap
    });

    console.log("✅ MongoDB CONNECTED");
    return conn;
  } catch (err) {
    console.error("❌ MONGODB ERROR FULL:", err);
    throw err;
  }
}
