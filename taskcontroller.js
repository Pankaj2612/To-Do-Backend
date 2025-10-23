import Task from "./taskModal.js";

//get all tasks
export const getAllTasks = async (req, res) => {
  try {
    const tasks = await Task.find();
    res.json(tasks);
  } catch (error) {
    res.status(500).json({ error: "Error fetching tasks" });
  }
};

//get only completed tasks
export const getCompleteTasks = async (req, res) => {
  try {
    const tasks = await Task.find({ progress: "Completed" });
    res.json(tasks);
  } catch (error) {
    res.status(500).json({ error: "Error fetching tasks" });
  }
};

//create a task
export const createTask = async (req, res) => {
  try {
    const { id, title, description } = req.body;

    const task = new Task(req.body);
    await task.save();
    res.status(201).json(task);
  } catch (error) {
    res.status(400).json({ error: "Error creating task" });
  }
};

//delete a task
export const deleteTask = async (req, res) => {
  try {
    const { id } = req.params;

    const deletedTask = await Task.deleteOne({ id: id });

    if (!deletedTask) {
      return res.status(404).json({ message: "Task not found" });
    }

    return res.status(201).json({ message: "Task deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Error Deleting Task" });
  }
};


//update a task
export const updateTask = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, description, progress } = req.body;

    const updatedTask = await Task.findOneAndUpdate(
      { id },
      { title, description, progress },
      {
        new: true,
      }
    );

    if (!updatedTask) {
      return res.status(404).json({ message: "Task not found" });
    }

    return res.status(201).json(updatedTask);
  } catch (error) {
    console.error("Error updating task:", error);
    res.status(500).json({ message: "Error Updating task" });
  }
};
