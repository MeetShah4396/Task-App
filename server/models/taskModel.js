import db from "../config/db.js";

export const getAllTasks = (callback) => {
  db.query("SELECT * FROM tasks", callback);
};

export const addTask = (title, callback) => {
  db.query("INSERT INTO tasks (title) VALUES (?)", [title], callback);
};

export const deleteTask = (id, callback) => {
  db.query("DELETE FROM tasks WHERE id = ?", [id], callback);
};
