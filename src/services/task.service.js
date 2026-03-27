const Task = require("../models/task.model");

exports.createTask = (data) => Task.create(data);

exports.getTasks = () => Task.find().sort({ createdAt: -1 });

exports.updateTask = (id, data) =>
  Task.findByIdAndUpdate(id, data, { new: true });

exports.deleteTask = (id) =>
  Task.findByIdAndDelete(id);