const express = require("express");
const cors = require("cors");
const app = express();

app.use(cors());
app.use(express.json());

let notes = [];
let nextId = 1;

// Create a note
app.post("/notes", (req, res) => {
  const { title, content } = req.body;

  if (!title || !content) {
    return res.status(400).json({ error: "Title and content are required" });
  }

  const note = {
    id: nextId++,
    title,
    content,
    createdAt: new Date(),
    updatedAt: new Date(),
  };

  notes.push(note);
  res.status(201).json(note);
});

// Get all notes
app.get("/notes", (req, res) => {
  res.json(notes);
});

// Get single note by id
app.get("/notes/:id", (req, res) => {
  const id = Number(req.params.id);
  const note = notes.find((n) => n.id === id);

  if (!note) {
    return res.status(404).json({ error: "Note not found" });
  }

  res.json(note);
});

// Update a note
app.put("/notes/:id", (req, res) => {
  const id = Number(req.params.id);
  const { title, content } = req.body;

  const note = notes.find((n) => n.id === id);

  if (!note) {
    return res.status(404).json({ error: "Note not found" });
  }

  if (!title || !content) {
    return res.status(400).json({ error: "Title and content are required" });
  }

  note.title = title;
  note.content = content;
  note.updatedAt = new Date();

  res.json(note);
});

// Delete a note
app.delete("/notes/:id", (req, res) => {
  const id = Number(req.params.id);
  const index = notes.findIndex((n) => n.id === id);

  if (index === -1) {
    return res.status(404).json({ error: "Note not found" });
  }

  notes.splice(index, 1);
  res.json({ message: "Note deleted successfully" });
});

app.listen(4000, () => {
  console.log("Notes API running on port 4000");
});