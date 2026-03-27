const express = require("express");
const router = express.Router();

const controller = require("../controllers/task.controller");
const upload = require("../config/multer");

router.post("/", upload.single("file"), controller.createTask);
router.put("/:id", upload.single("file"), controller.updateTask);

router.post("/", controller.createTask);
router.get("/", controller.getTasks);
router.put("/:id", controller.updateTask);
router.delete("/:id", controller.deleteTask);

module.exports = router;