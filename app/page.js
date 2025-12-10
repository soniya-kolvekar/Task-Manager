"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import taskStore from "./data-store/task-store";

export default function SummaryPage() {
  const router = useRouter();
  const { tasks } = taskStore();
  const [filter, setFilter] = useState("all");

  const total = tasks.length;
  const completed = tasks.filter((t) => t.completed).length;
  const pending = total - completed;

  const filtered =
    filter === "all"
      ? tasks
      : filter === "completed"
      ? tasks.filter((t) => t.completed)
      : tasks.filter((t) => !t.completed);

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#f8fafc] via-[#f1f5f9] to-[#e2e8f0] p-10">
      <div className="max-w-4xl mx-auto">
        
        <div className="mb-10">
          <h1 className="text-4xl font-semibold text-slate-800">Productivity</h1>
          <p className="text-slate-500 mt-1">A calm space to track your daily focus.</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-10">
          <StatCard title="Total Tasks" value={total} accent="from-indigo-500/10 to-indigo-500/30" />
          <StatCard title="Completed" value={completed} accent="from-emerald-500/10 to-emerald-500/30" />
          <StatCard title="Pending" value={pending} accent="from-amber-500/10 to-amber-500/30" />
        </div>
        <div className="flex gap-3 mb-6">
          {["all", "completed", "pending"].map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-5 py-2 rounded-full text-sm border transition ${
                filter === f
                  ? "bg-black text-white"
                  : "bg-white/60 hover:bg-white"
              }`}
            >
              {f.toUpperCase()}
            </button>
          ))}
        </div>
        <div className="space-y-4">
          {filtered.length === 0 ? (
            <div className="text-slate-500 text-center py-10">
              No tasks here yet.
            </div>
          ) : (
            filtered.map((t) => (
              <div
                key={t.id}
                className="bg-white/70 backdrop-blur rounded-xl p-5 border shadow-sm flex justify-between items-center"
              >
                <div>
                  <div className="font-medium text-slate-800">{t.title}</div>
                  <div className="text-sm text-slate-500">{t.desc}</div>
                </div>
                <div className={`text-sm ${t.completed ? "text-emerald-600" : "text-amber-600"}`}>
                  {t.completed ? "Completed" : "Pending"}
                </div>
              </div>
            ))
          )}
        </div>
        <div className="mt-10 flex gap-4">
          <button
            onClick={() => router.push("/tasks")}
            className="px-6 py-3 rounded-xl bg-black text-white"
          >
            View All Tasks
          </button>
          <button
            onClick={() => router.push("/add-task")}
            className="px-6 py-3 rounded-xl border bg-white"
          >
            + Add New Task
          </button>
        </div>

      </div>
    </div>
  );
}

function StatCard({ title, value, accent }) {
  return (
    <div className={`bg-gradient-to-br ${accent} rounded-2xl p-6 border shadow-sm`}>
      <div className="text-sm text-slate-600">{title}</div>
      <div className="text-3xl font-semibold text-slate-800 mt-2">{value}</div>
    </div>
  );
}
