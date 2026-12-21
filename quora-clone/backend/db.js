const mongoose = require("mongoose");

const url = process.env.MONGODB_URI;

module.exports.connect = () => {
  if (!url) {
    console.error("MONGODB_URI is not set");
    return;
  }
  mongoose
    .connect(url, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    })
    .then(() => {
      console.log("MongoDB connected");
    })
    .catch((error) => console.error("MongoDB connection error:", error));
};
