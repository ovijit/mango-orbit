// Update completed status
app.put("/sessions/:id", (req, res) => {
  const { id } = req.params;
  const { completed } = req.body;

  db.run(
    "UPDATE sessions SET completed = ? WHERE id = ?",
    [completed ? 1 : 0, id],
    function (err) {
      if (err) {
        return res.status(500).json({ error: err.message });
      }

      res.json({ message: "Session updated" });
    }
  );
});