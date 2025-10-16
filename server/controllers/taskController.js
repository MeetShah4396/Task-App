import { getAllTasks, addTask, deleteTask } from "../models/taskModel.js";

export const getTasks = (req, res) => {
  getAllTasks((err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results);
  });
};

export const createTask = (req, res) => {
  const { title } = req.body;
  if (!title) return res.status(400).json({ error: "Title is required" });
  addTask(title, (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ id: results.insertId, title });
  });
};

export const removeTask = (req, res) => {
  const { id } = req.params;
  deleteTask(id, (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: "Task deleted" });
  });
};
