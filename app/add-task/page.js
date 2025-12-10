"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import taskStore from "../data-store/task-store";

export default function AddTaskPage() {
  const { addTask } = taskStore();
  const router = useRouter();
  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");

  function handleAdd() {
    if (!title.trim()) return alert("Enter a task title");

    addTask({
      id: Date.now(),
      title,
      desc,
      completed: false,
    });

    router.push("/tasks");
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#eef2ff] to-[#f8fafc] flex items-center justify-center p-8">
      <div className="bg-white/80 backdrop-blur p-8 rounded-2xl shadow-lg border w-full max-w-md">
        <h1 className="text-2xl font-semibold text-slate-800">Create Task</h1>
        <p className="text-sm text-slate-500 mb-6">What do you want to focus on?</p>

        <input
          className="w-full p-3 border rounded-lg mb-4 focus:outline-none"
          placeholder="Task title"
          onChange={(e) => setTitle(e.target.value)}
        />

        <textarea
          className="w-full p-3 border rounded-lg mb-4 focus:outline-none"
          placeholder="Short description"
          rows={3}
          onChange={(e) => setDesc(e.target.value)}
        />

        <button
          onClick={handleAdd}
          className="w-full py-3 rounded-xl bg-black text-white"
        >
          Add Task
        </button>

        <button
          onClick={() => router.push("/")}
          className="block text-center mt-4 text-sm text-slate-500 underline"
        >
          Back to summary
        </button>
      </div>
    </div>
  );
}
