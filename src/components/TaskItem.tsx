import { useState } from "react";
// import { Task } from "../types";
import type { Task } from "../types";


interface Props {
  task: Task;
  onToggle: (id: number) => void;
  onDelete: (id: number) => void;
  onUpdate: (id: number, text: string) => void;
}

export default function TaskItem({ task, onToggle, onDelete, onUpdate }: Props) {
  const [isEditing, setIsEditing] = useState(false);
  const [text, setText] = useState(task.text);

  const handleSave = () => {
    if (text.trim()) {
      onUpdate(task.id, text.trim());
      setIsEditing(false);
    }
  };

  return (
    <li className="flex items-center gap-2 border p-2 rounded">
      <input
        type="checkbox"
        checked={task.completed}
        onChange={() => onToggle(task.id)}
        className="h-4 w-4"
      />

      {isEditing ? (
        <input
          value={text}
          onChange={e => setText(e.target.value)}
          onBlur={handleSave}
          autoFocus
          className="flex-1 border-b border-gray-300 px-1"
        />
      ) : (
        <span
          className={`flex-1 ${task.completed ? "line-through text-gray-400" : ""}`}
          onDoubleClick={() => setIsEditing(true)}
        >
          {task.text}
        </span>
      )}

      <button
        onClick={() => onDelete(task.id)}
        className="text-red-500 hover:text-red-700"
      >
        ✕
      </button>
    </li>
  );
}
