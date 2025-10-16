const mongoose = require("mongoose");

const TaskSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String },
  dueDate: { type: Date },       // store as a proper Date
  completed: { type: Boolean, default: false } // status
});

module.exports = mongoose.model("Task", TaskSchema);
