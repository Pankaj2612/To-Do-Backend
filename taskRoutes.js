import { Router } from "express";
import {
  getAllTasks,
  createTask,
  updateTask,
  deleteTask,
  getCompleteTasks,
} from "./taskcontroller.js";

const router = Router();

router.get("/tasks", getAllTasks);
router.get("/tasks/completed", getCompleteTasks);
router.post("/tasks", createTask);
router.put("/tasks/:id", updateTask);
router.delete("/tasks/:id", deleteTask);

export default router;
