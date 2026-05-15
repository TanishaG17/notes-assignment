const express = require("express");
const app = express();

app.use(express.json());

const users = [
  { id: 1, name: "Amit", email: "amit@test.com" },
  { id: 2, name: "Riya", email: "riya@test.com" },
];

const notes = [
  { id: 1, title: "Note 1", content: "Content 1", userId: 1 },
  { id: 2, title: "Note 2", content: "Content 2", userId: 2 },
];

// BUG 1 FIX: userList was not defined, should be allUsers
app.get("/users", (req, res) => {
  const allUsers = users;
  res.send(allUsers);
});

// BUG 2 FIX: params.id is string, must convert to Number
app.get("/users/:id", (req, res) => {
  const id = Number(req.params.id);
  const user = users.find((u) => u.id === id);
  res.send(user);
});

// BUG 3 FIX: function was not returning the user
function getUserById(id) {
  const user = users.find((u) => u.id === id);
  return user;
}

// BUG 4 FIX: lenght is a typo, correct is length
app.get("/notes/count", (req, res) => {
  const total = notes.length;
  res.send({ total });
});

// BUG 5 FIX: fetchExternalData was not awaited and not defined
app.get("/external-data", async (req, res) => {
  try {
    const data = await fetchExternalData();
    res.send(data);
  } catch (err) {
    res.status(500).send({ error: "Failed to fetch external data" });
  }
});

// BUG 6 FIX: notes = [] was assignment not comparison
app.get("/notes", (req, res) => {
  if (notes.length === 0) {
    console.log("No notes found");
  }
  res.send(notes);
});

function generateNoteId() {
  return Math.floor(Math.random() * 1000);
}

// BUG 7 FIX: generateNoteId was not called, missing ()
const newId = generateNoteId();

// BUG 8 FIX: && should be || so both title AND content are required
app.post("/notes", (req, res) => {
  const { title, content, userId } = req.body;

  if (!title || !content) {
    return res.status(400).send({ error: "Title and content are required" });
  }

  const newNote = {
    id: newId,
    title: title,
    content: content,
    userId: userId,
  };

  notes.push(newNote);
  res.send(newNote);
});

app.delete("/notes/:id", (req, res) => {
  const id = Number(req.params.id);
  const noteIndex = notes.findIndex((n) => n.id === id);

  if (noteIndex === -1) {
    return res.status(404).send({ error: "Note not found" });
  }

  notes.splice(noteIndex, 1);
  res.send({ message: "Note deleted" });
});

// BUG 9 FIX: username was not defined, correct variable is name
app.put("/users/:id", (req, res) => {
  const id = Number(req.params.id);
  const { name } = req.body;

  const user = users.find((u) => u.id === id);
  if (!user) return res.status(404).send({ error: "User not found" });

  user.name = name;
  res.send(user);
});

// BUG 10 FIX: = was assignment, changed to === for comparison
app.get("/user-notes/:userId", (req, res) => {
  const userId = Number(req.params.userId);
  const userNotes = notes.filter((n) => n.userId === userId);
  res.send(userNotes);
});

// BUG 11 FIX: || should be && so both email AND password must match
app.post("/login", (req, res) => {
  const { email, password } = req.body;

  if (email === "admin@test.com" && password === "123456") {
    res.send({ message: "Login successful" });
  } else {
    res.send({ message: "Invalid credentials" });
  }
});

// BUG 12 FIX: filter returns array, find returns single object
app.get("/profile/:id", (req, res) => {
  const id = Number(req.params.id);
  const user = users.find((u) => u.id === id);
  if (!user) return res.status(404).send({ error: "User not found" });
  res.send({ name: user.name });
});

app.post("/sum", (req, res) => {
  const { a, b } = req.body;
  const total = a + b;
  res.send({ total });
});

// BUG 13 FIX: console.log said port 5000 but server runs on 3000
app.listen(3000, () => {
  console.log("Server running on port 3000");
});