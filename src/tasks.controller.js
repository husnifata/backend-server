const db = require("./db");

const getTasks = async (req, res) => {
  try {
    const { rows } = await db.query("SELECT * FROM tasks ORDER BY id ASC");
    res.status(200).json(rows);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Internal Server Error" });
  }
};

module.exports = {
  getTasks,
};
