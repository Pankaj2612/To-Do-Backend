import mongoose, { Schema } from "mongoose";

const TaskSchema = new Schema({
  id: { type: String, required: true, unique: true },
  title: { type: String, required: true },
  description: { type: String, required: true },
  progress: {
    type: String,
    required: true,
    enum: ["To Do", "Completed"],
    default: "To Do",
  },
});

const Task = mongoose.model("Task", TaskSchema);

export default Task;
