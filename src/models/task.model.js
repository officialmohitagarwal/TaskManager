const mongoose = require("mongoose");

const taskSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    description: String,
    completed: { type: Boolean, default: false },
    fileUrl: String
  },
  { timestamps: true }
);

module.exports = mongoose.model("Task", taskSchema);