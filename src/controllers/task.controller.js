const taskService = require("../services/task.service");

exports.createTask = async (req, res, next) => {
  try {
    console.log("FILE:", req.file); // debug

    const fileUrl = req.file ? `/uploads/${req.file.filename}` : "";

    const task = await taskService.createTask({
      ...req.body,
      fileUrl
    });

    res.json(task);
  } catch (err) {
    console.error(err);
    next(err);
  }
};

exports.getTasks = async (req, res, next) => {
  try {
    const tasks = await taskService.getTasks();
    res.json(tasks);
  } catch (err) {
    next(err);
  }
};

exports.updateTask = async (req, res, next) => {
  try {
    const fileUrl = req.file ? `/uploads/${req.file.filename}` : undefined;

    const updatedData = {
      ...req.body,
      ...(fileUrl && { fileUrl })
    };

    const task = await taskService.updateTask(req.params.id, updatedData);

    res.json(task);
  } catch (err) {
    next(err);
  }
};

exports.deleteTask = async (req, res, next) => {
  try {
    await taskService.deleteTask(req.params.id);
    res.json({ message: "Deleted" });
  } catch (err) {
    next(err);
  }
};