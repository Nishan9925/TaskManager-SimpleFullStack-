let Task = require("../models/Task");

let getTasks = async function (req, res) {
  try {
    let tasks = await Task.findAll();

    res.json(tasks);
  } catch (error) {
    res.status(500).json(error);
  }
};

let createTask = async function (req, res) {
  try {
    let newTask = await Task.create({
      title: req.body.title,
    });

    res.json(newTask);
  } catch (error) {
    res.status(500).json(error);
  }
};

let deleteTask = async function (req, res) {
  try {
    await Task.destroy({
      where: {
        id: req.params.id,
      },
    });

    res.json({
      message: "Task deleted",
    });
  } catch (error) {
    res.status(500).json(error);
  }
};

module.exports = {
  getTasks,
  createTask,
  deleteTask,
};
