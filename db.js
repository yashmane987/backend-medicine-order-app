const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    // Use environment variable if available, otherwise fall back to local
     const MONGO_URI =
      process.env.MONGO_URI || "mongodb://127.0.0.1:27017/medicine_app";

    await mongoose.connect(MONGO_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });

    console.log(" MongoDB Connected");
  } catch (err) {
    console.error("MongoDB connection error:", err.message);
    process.exit(1);
  }
};

module.exports = connectDB;
