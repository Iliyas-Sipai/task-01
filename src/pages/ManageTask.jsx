import React, { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import { Trash2, Edit2, Check } from "lucide-react";

const ManageTask = () => {
  const [tasks, setTasks] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [editTitle, setEditTitle] = useState("");
  const [selectedIds, setSelectedIds] = useState([]);

  useEffect(() => {
    axios
      .get("https://jsonplaceholder.typicode.com/todos?_limit=8")
      .then((res) => setTasks(res.data))
      .catch(() => toast.error("Error fetching tasks"));
  }, []);

  const handleEdit = (task) => {
    setEditingId(task.id);
    setEditTitle(task.title);
  };

  const handleSave = async (id) => {
    try {
      await axios.put(`https://jsonplaceholder.typicode.com/todos/${id}`, {
        title: editTitle,
      });
      setTasks(
        tasks.map((t) => (t.id === id ? { ...t, title: editTitle } : t)),
      );
      setEditingId(null);
      toast.success("Task updated!");
    } catch {
      toast.error("Failed to update task");
    }
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`https://jsonplaceholder.typicode.com/todos/${id}`);
      setTasks(tasks.filter((t) => t.id !== id));
      toast.success("Task deleted!");
    } catch {
      toast.error("Failed to delete");
    }
  };

  const handleSelect = (id) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id],
    );
  };

  const handleBulkDelete = () => {
    setTasks(tasks.filter((t) => !selectedIds.includes(t.id)));
    setSelectedIds([]);
    toast.success("Selected tasks cleared!");
  };

  return (
    <div className="max-w-4xl mx-auto p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-slate-800">
          Task Management & Archive
        </h1>
        {selectedIds.length > 0 && (
          <button
            onClick={handleBulkDelete}
            className="bg-red-600 text-white px-4 py-2 rounded-lg text-sm flex items-center gap-1"
          >
            <Trash2 size={16} /> Delete Selected ({selectedIds.length})
          </button>
        )}
      </div>

      <div className="bg-white rounded-xl shadow border overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead className="bg-slate-50 border-b">
            <tr>
              <th className="p-4 w-10">#</th>
              <th className="p-4">Task Title</th>
              <th className="p-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {tasks.map((task) => (
              <tr key={task.id} className="border-b hover:bg-slate-50">
                <td className="p-4">
                  <input
                    type="checkbox"
                    checked={selectedIds.includes(task.id)}
                    onChange={() => handleSelect(task.id)}
                  />
                </td>
                <td className="p-4">
                  {editingId === task.id ? (
                    <input
                      type="text"
                      className="border p-1 rounded w-full"
                      value={editTitle}
                      onChange={(e) => setEditTitle(e.target.value)}
                    />
                  ) : (
                    task.title
                  )}
                </td>
                <td className="p-4 text-right space-x-2">
                  {editingId === task.id ? (
                    <button
                      onClick={() => handleSave(task.id)}
                      className="text-green-600 p-1"
                    >
                      <Check size={18} />
                    </button>
                  ) : (
                    <button
                      onClick={() => handleEdit(task)}
                      className="text-blue-600 p-1"
                    >
                      <Edit2 size={18} />
                    </button>
                  )}
                  <button
                    onClick={() => handleDelete(task.id)}
                    className="text-red-600 p-1"
                  >
                    <Trash2 size={18} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ManageTask;
