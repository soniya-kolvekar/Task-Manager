"use client";
import taskStore from "../data-store/task-store";
import { useRouter } from "next/navigation";

export default function TaskListPage() {
  const { tasks, toggleTask, deleteTask } = taskStore();
  const router = useRouter();

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#f8fafc] to-[#e2e8f0] p-10">
      <div className="max-w-3xl mx-auto">
        
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-semibold text-slate-800">Your Tasks</h1>
            <p className="text-slate-500">Stay consistent. Stay focused.</p>
          </div>

          <button
            onClick={() => router.push("/add-task")}
            className="px-5 py-2 rounded-lg bg-black text-white"
          >
            + Add
          </button>
        </div>

        {tasks.length === 0 ? (
          <div className="text-center text-slate-500 py-20">
            No tasks added yet.
          </div>
        ) : (
          <div className="space-y-4">
            {tasks.map((t) => (
              <div
                key={t.id}
                className="bg-white/80 backdrop-blur p-5 rounded-xl border shadow-sm flex justify-between items-center"
              >
                <div>
                  <div className={`font-medium ${t.completed ? "line-through text-slate-400" : "text-slate-800"}`}>
                    {t.title}
                  </div>
                  <div className="text-sm text-slate-500">{t.desc}</div>
                </div>

                <div className="flex gap-3">
                  <button
                    onClick={() => toggleTask(t.id)}
                    className="px-3 py-1 rounded-md bg-emerald-100 text-emerald-700 text-sm"
                  >
                    {t.completed ? "Undo" : "Done"}
                  </button>

                  <button
                    onClick={() => deleteTask(t.id)}
                    className="px-3 py-1 rounded-md bg-red-100 text-red-700 text-sm"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        <button
          onClick={() => router.push("/")}
          className="block mt-10 text-slate-600 underline"
        >
          Back to Summary
        </button>

      </div>
    </div>
  );
}
