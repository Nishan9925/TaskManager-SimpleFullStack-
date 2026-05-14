let express = require("express");

let router = express.Router();

let {
  getTasks,
  createTask,
  deleteTask,
} = require("../controllers/tasksController");

router.get("/", getTasks);

router.post("/", createTask);

router.delete("/:id", deleteTask);

module.exports = router;
