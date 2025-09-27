import { useState } from "react";
// import { Task } from "./types";
import type { Task } from "./types";
import TaskInput from "./components/TaskInput";
import TaskList from "./components/TaskList";
import FilterButtons from "./components/FilterButtons";
import toast from "react-hot-toast";

type Filter = "all" | "active" | "completed";

export default function App() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [filter, setFilter] = useState<Filter>("all");

  const addTask = (text: string) => {
    const newTask: Task = {
      id: Date.now(),
      text,
      completed: false,
    };
    setTasks([...tasks, newTask]);
    toast.success("Task added ✅");
  };

  const updateTask = (id: number, newText: string) => {
    setTasks(tasks.map(task => task.id === id ? { ...task, text: newText } : task));
    toast.success("Task updated ✏️");
  };

  const toggleTask = (id: number) => {
    setTasks(tasks.map(task => task.id === id ? { ...task, completed: !task.completed } : task));
    toast.success("Task status changed 🔄");
  };

  const deleteTask = (id: number) => {
    setTasks(tasks.filter(task => task.id !== id));
    toast.error("Task deleted ❌");
  };

  const filteredTasks = tasks.filter(task => {
    if (filter === "active") return !task.completed;
    if (filter === "completed") return task.completed;
    return true;
  });

  return (
    <div className="max-w-md mx-auto mt-10 p-4 shadow-lg rounded bg-white">
      <h1 className="text-2xl font-bold mb-4 text-center">React ToDo App</h1>

      <TaskInput onAdd={addTask} />
      <TaskList
        tasks={filteredTasks}
        onToggle={toggleTask}
        onDelete={deleteTask}
        onUpdate={updateTask}
      />
      <FilterButtons filter={filter} setFilter={setFilter} />

      <p className="mt-4 text-sm text-gray-500">
        {tasks.filter(t => !t.completed).length} tasks remaining
      </p>
    </div>
  );
}
