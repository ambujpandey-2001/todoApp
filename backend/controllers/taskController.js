const db = require("../config/db");
const jwt = require("jsonwebtoken");

const verifyUser = (req) => {
  const token = req.headers["authorization"];
  if (!token) throw new Error("No token provided");
  return jwt.verify(token, process.env.JWT_SECRET);
};

exports.addTask = async (req, res) => {
  try {
    const decoded = verifyUser(req);
    const { title } = req.body;
    await db.query("INSERT INTO tasks (user_id, title) VALUES (?,?)", [decoded.id, title]);
    res.json({ message: "Task added" });
  } catch (err) {
    res.status(401).json({ error: err.message });
  }
};

exports.getTasks = async (req, res) => {
  try {
    const decoded = verifyUser(req);
    const [tasks] = await db.query("SELECT * FROM tasks WHERE user_id=?", [decoded.id]);
    res.json(tasks);
  } catch (err) {
    res.status(401).json({ error: err.message });
  }
};

exports.deleteTask = async (req, res) => {
  try {
    const decoded = verifyUser(req);
    const { id } = req.params;
    await db.query("DELETE FROM tasks WHERE id=? AND user_id=?", [id, decoded.id]);
    res.json({ message: "Task deleted" });
  } catch (err) {
    res.status(401).json({ error: err.message });
  }
};
