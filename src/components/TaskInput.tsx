import { useState } from "react";
import ErrorMessage from "./ErrorMessage";

interface Props {
  onAdd: (text: string) => void;
}

export default function TaskInput({ onAdd }: Props) {
  const [text, setText] = useState("");
  const [touched, setTouched] = useState(false);

  const isValid = text.trim().length > 0;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isValid) return;
    onAdd(text.trim());
    setText("");
    setTouched(false);
  };

  return (
    <form onSubmit={handleSubmit} className="flex gap-2 mb-4">
      <input
        type="text"
        value={text}
        onChange={e => setText(e.target.value)}
        onBlur={() => setTouched(true)}
        placeholder="Enter task..."
        className={`flex-1 border rounded px-2 py-1 ${
          !isValid && touched ? "border-red-500" : "border-gray-300"
        }`}
      />
      <button
        type="submit"
        disabled={!isValid}
        className="bg-blue-500 text-white px-4 py-1 rounded disabled:opacity-50"
      >
        Add
      </button>
      {!isValid && touched && <ErrorMessage message="Task cannot be empty" />}
    </form>
  );
}
