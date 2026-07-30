import React, { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";

const Tasks = () => {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("All");

  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    setLoading(true);
    try {
      // 1. Minimum 1.5 second ka artificial delay add kiya hai taaki loader ache se dikhe
      const delayPromise = new Promise((resolve) => setTimeout(resolve, 1500));
      const apiPromise = axios.get(
        "https://jsonplaceholder.typicode.com/todos?_limit=10",
      );

      const [, res] = await Promise.all([delayPromise, apiPromise]);

      const localTasks = JSON.parse(
        localStorage.getItem("my_created_tasks") || "[]",
      );
      setTasks([...localTasks, ...res.data]);
    } catch (err) {
      console.error(err);
      toast.error("Failed to load tasks");
    } finally {
      setLoading(false);
    }
  };

  const toggleStatus = async (id, currentStatus) => {
    try {
      await axios.patch(`https://jsonplaceholder.typicode.com/todos/${id}`, {
        completed: !currentStatus,
      });
      setTasks(
        tasks.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t)),
      );
      toast.info("Status updated!");
    } catch (err) {
      toast.error("Failed to update status");
    }
  };

  const filteredTasks = tasks.filter((t) => {
    if (filter === "Completed") return t.completed;
    if (filter === "Pending") return !t.completed;
    return true;
  });

  const completedCount = tasks.filter((t) => t.completed).length;
  const progressPercent = tasks.length
    ? Math.round((completedCount / tasks.length) * 100)
    : 0;

  return (
    <div className="max-w-4xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-4 text-slate-800">
        Main Task Board
      </h1>

      {/* Progress Indicator */}
      <div className="bg-white p-4 rounded-xl shadow border mb-6">
        <div className="flex justify-between text-sm font-semibold mb-2">
          <span>Completion Progress</span>
          <span>{progressPercent}%</span>
        </div>
        <div className="w-full bg-slate-200 h-3 rounded-full overflow-hidden">
          <div
            className="bg-blue-600 h-full transition-all duration-300"
            style={{ width: `${progressPercent}%` }}
          ></div>
        </div>
      </div>

      <div className="flex gap-2 mb-4">
        {["All", "Completed", "Pending"].map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`px-4 py-2 rounded-lg font-medium text-sm transition ${
              filter === f
                ? "bg-blue-600 text-white"
                : "bg-white border text-slate-600 hover:bg-slate-50"
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="flex flex-col items-center justify-center py-20 gap-4 bg-white/50 rounded-xl border border-slate-100">
          <div className="flex items-end gap-2 h-14">
            <div className="w-3 bg-blue-600 rounded-md animate-bounce h-full"></div>
            <div className="w-3 bg-blue-500 rounded-md animate-bounce [animation-delay:0.15s] h-4/5"></div>
            <div className="w-3 bg-blue-600 rounded-md animate-bounce [animation-delay:0.3s] h-full"></div>
            <div className="w-3 bg-blue-400 rounded-md animate-bounce [animation-delay:0.45s] h-3/5"></div>
            <div className="w-3 bg-blue-600 rounded-md animate-bounce [animation-delay:0.6s] h-4/5"></div>
          </div>
          <p className="text-base font-semibold text-slate-600 tracking-wide">
            Fetching Board Tasks...
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {filteredTasks.map((task) => (
            <div
              key={task.id}
              className="bg-white p-4 rounded-lg shadow border flex items-center justify-between"
            >
              <span
                className={`font-medium ${task.completed ? "line-through text-slate-400" : "text-slate-800"}`}
              >
                {task.title}
              </span>
              <input
                type="checkbox"
                checked={task.completed}
                onChange={() => toggleStatus(task.id, task.completed)}
                className="w-5 h-5 cursor-pointer accent-blue-600"
              />
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Tasks;
