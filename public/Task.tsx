import { useEffect, useState } from "react";
import { STATUS, TaskType } from "./types";
import Form from "./Form";
import TaskCard from "./TaskCard";

const BG = [
  "bg-gray-500",
  "bg-blue-500",
  "bg-yellow-500",
  "bg-green-500"
];

const BORDER = [
  "border-gray-500",
  "border-blue-500",
  "border-yellow-500",
  "border-green-500"
];

export default function Task({ token }: { token: string }) {
  const [tasks, setTasks] = useState<TaskType[]>([]);

  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState<{ id?: number; title: string; description: string; status: string }>({ title: "", description: "", status: STATUS[0] });
  const [deleteTask, setDeleteTask] = useState<TaskType | null>(null);
  const [loading, setLoading] = useState(false);

  const fetchTasks = async () => {
    const res = await fetch("/api/tasks", {
      headers: { Authorization: `Bearer ${token}` },
    });
    const data = await res.json();
    setTasks(data.tasks || []);
  };

  useEffect(() => { fetchTasks(); }, []);

  const moveTask = async (id: number, newStatus: string) => {
    await fetch(`/api/tasks/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
      body: JSON.stringify({ status: newStatus }),
    }).finally(() => {
      fetchTasks();
    });
  };

  const handleDelete = async () => {
    setLoading(true);

    try {
      await fetch(`/api/tasks/${deleteTask?.id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });
    } catch (error) {
      console.error("Error deleting task:", error);
    } finally {
      setLoading(false);
      setDeleteTask(null);
      fetchTasks();
    }
  }

  const openForm = (task?: any) => {
    if (task) {
      setForm({ id: task.id, title: task.title, description: task.description || "", status: task.status });
    } else {
      setForm({ title: "", description: "", status: STATUS[0] });
    }
    setShowForm(true);
  };

  return (
    <>
      <div className="container mx-auto">
        <div className="flex justify-between items-center mb-4">
          <button
            className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
            onClick={() => openForm()}
          >Add Task</button>
        </div>
      </div>
      <div className="flex gap-4 overflow-x-auto container mx-auto" style={{ height: `calc(100vh - 160px)` }}>
        {STATUS.map((status, index) => (
          <div key={status} className={`flex-1 min-w-[220px] h-full bg-gray-100 rounded-lg border ${BORDER[index]} overflow-hidden`}>
            <h3 className={`font-bold text-center h-10 flex items-center justify-center text-white ${BG[index]}`}>{status}</h3>
            <div className="space-y-3 p-3 overflow-y-auto" style={{ height: `calc(100% - 40px)` }}>
              {tasks.filter(task => task.status === status).map(task => (
                <TaskCard
                  key={task.id}
                  task={task}
                  onEdit={openForm}
                  onDelete={() => {
                    setDeleteTask(task);
                  }}
                  moveTask={moveTask}
                  loading={loading}
                />
              ))}
            </div>
          </div>
        ))}
      </div>

      {
        showForm && (
          <Form
            task={form}
            onSubmit={() => {
              setShowForm(false);
              fetchTasks();
            }}
            loading={loading}
            setLoading={setLoading}
            close={() => setShowForm(false)}
          />
        )
      }

      {
        deleteTask && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
            <div className="bg-white p-6 rounded-lg shadow-lg w-full max-w-md">
              <h3 className="text-lg font-bold mb-4">Confirm Delete</h3>
              <p className="mb-4">Are you sure you want to delete the task "{deleteTask.title}"?</p>
              <div className="flex gap-2 justify-end">
                <button
                  className="px-4 py-2 bg-gray-200 rounded hover:bg-gray-300"
                  onClick={() => setDeleteTask(null)}
                >Cancel</button>
                <button
                  className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700"
                  onClick={handleDelete}
                >Delete</button>
              </div>
            </div>
          </div>
        )
      }

      {loading && (
        <div className="fixed inset-0 bg-black/20 flex items-center justify-center z-50">
          <div className="bg-white p-4 rounded shadow-lg flex gap-2 items-center">
            <svg className="mr-3 -ml-1 size-5 animate-spin text-blue-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
            <span>
              Loading...
            </span>
          </div>
        </div>
      )}
    </>
  );
}