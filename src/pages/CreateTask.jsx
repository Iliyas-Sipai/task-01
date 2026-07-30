import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

const CreateTaskPage = () => {
  const [formData, setFormData] = useState({
    title: "",
    priority: "Medium",
    category: "Work",
    date: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.title || !formData.date) {
      toast.error("Title and Date are required!");
      return;
    }

    setSubmitting(true);
    try {
      await axios.post("https://jsonplaceholder.typicode.com/todos", {
        title: formData.title,
        completed: false,
        userId: 1,
      });
      toast.success("Task Created Successfully!");
      navigate("/tasks");
    } catch (err) {
      toast.error("Failed to create task");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="max-w-xl mx-auto p-6">
      <div className="bg-white p-6 rounded-xl shadow border">
        <h2 className="text-xl font-bold text-slate-800 mb-4">
          Create & Assign Task
        </h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1">Task Title</label>
            <input
              type="text"
              className="w-full border p-2.5 rounded-lg"
              value={formData.title}
              onChange={(e) =>
                setFormData({ ...formData, title: e.target.value })
              }
              placeholder="Enter task title"
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">Priority</label>
              <select
                className="w-full border p-2.5 rounded-lg"
                value={formData.priority}
                onChange={(e) =>
                  setFormData({ ...formData, priority: e.target.value })
                }
              >
                <option>Low</option>
                <option>Medium</option>
                <option>High</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Category</label>
              <select
                className="w-full border p-2.5 rounded-lg"
                value={formData.category}
                onChange={(e) =>
                  setFormData({ ...formData, category: e.target.value })
                }
              >
                <option>Work</option>
                <option>Personal</option>
                <option>Project</option>
              </select>
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">
              Completion Date
            </label>
            <input
              type="date"
              className="w-full border p-2.5 rounded-lg"
              value={formData.date}
              onChange={(e) =>
                setFormData({ ...formData, date: e.target.value })
              }
            />
          </div>
          <button
            type="submit"
            disabled={submitting}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-2.5 rounded-lg transition"
          >
            {submitting ? "Saving..." : "Create Task"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default CreateTaskPage;
