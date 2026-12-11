const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI || "mongodb://127.0.0.1:27017/WebDev_Assgnmnt4", {
      dbName: "WebDev_Assgnmnt4",
    });
    console.log("MongoDB connected to WebDev_Assgnmnt4");
  } catch (err) {
    console.error("MongoDB connection error:", err.message);
    process.exit(1);
  }
};

module.exports = connectDB;
