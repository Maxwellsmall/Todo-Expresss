import express, { Express, Request, Response } from "express";

const app: Express = express();

interface Todo {
  id: number;
  title: string;
  data: string;
  startDate: string;
  endDate: string;
}

let todos: Todo[] = [];

app.get("/", (req: Request, res: Response) => {
  res.status(200).json({ message: "Gotten all todos successfully", todos });
});

app.post("/Create-todo", (req: Request, res: Response) => {
  const { id, title, data, startDate, endDate } = req.body;

  if (id && title && data && startDate && endDate) {
    todos.push({ id: todos.length + 1, title, data, startDate, endDate });
    res.status(201).json({
      Message: "Created successfully",
      todos: { title, data, startDate, endDate },
    });
  } else {
    let theMessage = "Fill all inputs";
    if (!title) theMessage: "Title is required";
    if (!data) theMessage: "Data is required";
    if (!startDate) theMessage: "startDate is required";
    if (!endDate) theMessage: "EndState is required";
    res.status(400).json({ message: theMessage });
  }
});

app.get("/:id", (req: Request, res: Response) => {
  const { id } = req.params;
  const getOneTodo = todos.find((e: any) => e.id === id);

  if (!getOneTodo) {
    res.status(404).json({ message: "No todo on this path" });
  } else {
    res
      .status(200)
      .json({ message: "Gotten the specific todo", data: getOneTodo });
  }
});

app.patch("/:id", (req: Request, res: Response) => {
  const { id } = req.params;

  const getOneTodo = todos.find((e: any) => e.id === id);

  if (getOneTodo) {
    const { title, data, startDate, endDate }: Partial<Todo> = req.body;
    if (title) getOneTodo.title = title;
    if (data) getOneTodo.data = data;
    if (startDate) getOneTodo.startDate = startDate;
    if (endDate) getOneTodo.endDate = endDate;
    res.status(200).json({ message: "Todo successfully updated" });
  } else {
    res.status(400).json({ message: "Todo not found" });
  }
});

app.delete("/:id", (req: Request, res: Response) => {
  const { id } = req.params;

  const initialLength = todos.length;
  todos = todos.filter((e: any) => e.id === id);

  if (todos.length < initialLength)
    res.status(200).json({ message: "Todo successfully deleted" });
  else res.status(404).json({ message: "Todo not found" });
});

app.delete("/", (req: Request, res: Response) => {
  const { id } = req.params;
  res.status(200).json({ message: "Todo successfully deleted" });
});

