const express = require("express");
const { addTask, getTasks, deleteTask } = require("../controllers/taskController");
const router = express.Router();

router.post("/add", addTask);
router.get("/all", getTasks);
router.delete("/:id", deleteTask);

module.exports = router;
