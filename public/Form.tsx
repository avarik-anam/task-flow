import { useState } from "react";
import { STATUS, TaskType } from "./types";


export default function Form({ task, onSubmit, setLoading, loading, close }: { task?: TaskType; onSubmit: () => void; setLoading: (loading: boolean) => void; loading: boolean; close: () => void }) {
  const [title, setTitle] = useState<string>(task ? task.title : "");
  const [description, setDescription] = useState<string>(task ? task.description || "" : "");
  const [status, setStatus] = useState<string>(task ? task.status : "Todo");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const token = localStorage.getItem("token");
    setLoading(true);
    try {
      if (task && task.id) {
        await fetch(`/api/tasks/${task.id}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
          body: JSON.stringify({
            title,
            description,
            status
          }),
        });
      } else {
        await fetch(`/api/tasks`, {
          method: "POST",
          headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
          body: JSON.stringify({
            title,
            description,
            status
          }),
        });
      }
      onSubmit();
    } catch (error: any) {
      console.error("Error submitting form:", error);
    } finally {
      setLoading(false);
    }
  };

  return (<div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
    <form
      onSubmit={handleSubmit}
      className="bg-white p-6 rounded-lg shadow-lg w-full max-w-md"
    >
      <h3 className="text-lg font-bold mb-4">{task && task.id ? "Edit Task" : "Add Task"}</h3>
      <label className="block mb-2">Title</label>
      <input
        className="w-full px-3 py-2 border border-slate-300 rounded mb-4"
        value={title}
        onChange={e => setTitle(e.target.value)}
        required
      />
      <label className="block mb-2">Description</label>
      <textarea
        className="w-full px-3 py-2 border border-slate-300 rounded mb-4"
        value={description}
        rows={6}
        onChange={e => setDescription(e.target.value)}
      />
      <label className="block mb-2">Status</label>
      <select
        className="w-full px-3 py-2 border border-slate-300 rounded mb-4"
        value={status}
        onChange={e => setStatus(e.target.value)}
      >
        {STATUS.map(s => (
          <option key={s} value={s}>{s}</option>
        ))}
      </select>
      <div className="flex gap-2 justify-end">
        <button
          type="button"
          className="px-4 py-2 bg-gray-200 rounded hover:bg-gray-300"
          onClick={() => close()}
        >Cancel</button>
        <button
          type="submit"
          className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
          disabled={loading}
        >{task && task.id ? "Update" : "Create"}</button>
      </div>
    </form>
  </div>)
}