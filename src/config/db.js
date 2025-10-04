const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    console.log("🔍 Attempting to connect to:", process.env.MONGO_URI); // Add this
    
    await mongoose.connect(process.env.MONGO_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    
    console.log("✅ MongoDB Connected...");
    console.log("📍 Connected to Host:", mongoose.connection.host); // Add this
    console.log("📁 Database Name:", mongoose.connection.name); // Add this
  } catch (error) {
    console.error("❌ MongoDB connection failed:", error.message);
    process.exit(1);
  }
};

module.exports = connectDB;