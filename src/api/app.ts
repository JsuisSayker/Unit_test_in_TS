import express from "express";

const app = express();

app.use(express.json());

const tasks: { id: number; title: string }[] = [];

app.post("/tasks", (req, res) => {
  const title = req.body.title;

  if (!title || !title.trim()) {
    return res.status(400).json({
      error: "Title is required",
    });
  }

  const task = {
    id: tasks.length + 1,
    title,
  };
  tasks.push(task);
  return res.status(200).json(task);
});

app.get("/tasks/:id", (req, res) => {
  const taskId = req.params.id;
  console.log(tasks);
  console.log(tasks.find((t) => t.id === Number(taskId)));
  res.send(tasks.find((t) => t.id === Number(taskId)));
});

export default app;
