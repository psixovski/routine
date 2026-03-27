"use client";

declare global {
  interface Window {
    Telegram: any;
  }
}

import { useState, useEffect } from "react";

export default function Home() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState<string[]>([]);

  useEffect(() => {
    if (window.Telegram) {
      window.Telegram.WebApp.ready();
    }
  }, []);

  const addTask = () => {
    if (!task) return;
    setTasks([...tasks, task]);
    setTask("");
  };

  return (
    <div className="p-4">
      <h1 className="text-xl mb-4">Rout MVP</h1>

      <input
        className="border p-2 w-full mb-2"
        placeholder="Введите задачу"
        value={task}
        onChange={(e) => setTask(e.target.value)}
      />

      <button
        onClick={addTask}
        className="bg-black text-white px-4 py-2 rounded w-full mb-4"
      >
        Добавить
      </button>

      <ul>
        {tasks.map((t, i) => (
          <li key={i} className="border p-2 mb-2">
            {t}
          </li>
        ))}
      </ul>
    </div>
  );
}