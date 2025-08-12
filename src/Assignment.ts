import express, { Express, Request, Response } from "express";
import mongoose, { Schema, model } from "mongoose";

const app: Express = express();
const port = 4000;
app.use(express.json());

mongoose
  .connect("mongodb:localhost:217021/intensDb")
  .then(() => {
    console.log("Connected");
  })
  .catch((err: any) => {
    console.log("An error has occurred");
  });
interface ITodo {
  title: string;
  data: string;
  endDate: string;
  startDate: string;
}

const todoSchema = new Schema<ITodo>({
  title: { type: String, required: true },
  data: { type: String, required: true },
  startDate: { type: String, required: true },
  endDate: { type: String, required: true },
});

const Todos = model("myTodos", todoSchema);

app.get("/Todos", async (req: Request, res: Response) => {
  try {
    const getUsers = await Todos.find();
    res
      .status(200)
      .json({ message: "Todos gotten successfully", data: getUsers });
  } catch (err: any) {
    res.status(500).json({ message: "An error occurred", err: err.message });
  }
});

app.get("/get-Todos/:id", async (req: Request, res: Response) => {
  try {
    const getATodo = await Todos.findById(req.params.id);
    if (!getATodo) {
      res.status(404).json({ message: "Todos not found" });
    }
    res
      .status(200)
      .json({ message: "Todos gotten successfully", data: getATodo });
  } catch (err: any) {
    res.status(500).json({ message: "An error occurred" });
  }
});

app.post("/create-Todos", async (req: Request, res: Response) => {
  try {
    const { title, data, startDate, endDate } = req.body;
    const checkIfTodosExist = await Todos.findOne({ title });
    if (!checkIfTodosExist) {
      res.status(404).json({ message: "Todos not found" });
    }

    const newTodos = await Todos.create({ title, data, endDate, startDate });
    res
      .status(201)
      .json({ message: "Todos created successfully", data: newTodos });
  } catch (err: any) {
    res.status(500).json({ message: "An error occurred", err: err.message });
  }
});

app.patch("/update-Todos", async (req: Request, res: Response) => {
  try {
    const { title, data, startDate, endDate } = req.body as Partial<ITodo>;
    const updateTodos = await Todos.findByIdAndUpdate(req.params.id);
    if (!updateTodos) {
      res.status(404).json({ message: "Todos not found" });
    }
    res
      .status(200)
      .json({ message: "Todos updated successfully", data: updateTodos });
  } catch (err: any) {
    res.status(500).json({ message: "An error occurred", err: err.message });
  }
});

app.delete("/delete-todos/:id", async (req: Request, res: Response) => {
  try {
    const findTodosToDelete = await Todos.findByIdAndDelete(req.params.id);
    if (findTodosToDelete) {
      res.status(200).json({ message: "Todos deleted successfully" });
    }
    res.status(404).json({ message: "Todos not found" });
  } catch (err: any) {
    res.status(500).json({ message: "An error occurred", err: err.message });
  }
});

app.delete("/delete-every", async (req: Request, res: Response) => {
  try {
    await Todos.deleteMany();
    res.status(200).json({ message: "Todos deleted successfully" });
  } catch (err: any) {
    res.status(500).json({ message: "An error occurred", err: err.message });
  }
});

app.listen(port, () => {
  console.log(`server is running on http://localhost:${port}`)
})
