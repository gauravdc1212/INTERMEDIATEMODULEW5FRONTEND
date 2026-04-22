import { useEffect, useState } from "react";
import { getTasksApi, deleteTaskApi } from "../../api/taskApi";
import { useAuth } from "../../auth/useAuth";
import toast from "react-hot-toast";

interface Task {
  _id: string;
  title: string;
  description: string;
  user: {
    name: string;
    email: string;
  };
}

const AdminDashboard = () => {
  const { logout } = useAuth();
  const [tasks, setTasks] = useState<Task[]>([]);

  const fetchTasks = async () => {
    const res = await getTasksApi();
    setTasks(res.data);
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const handleDelete = async (id: string) => {
    await deleteTaskApi(id);
    toast.success("Deleted by admin");
    fetchTasks();
  };

  return (
    <div className="p-6">
      <div className="flex justify-between mb-4">
        <h2 className="text-xl font-bold">Admin Dashboard</h2>
        <button
          onClick={logout}
          className="bg-red-500 text-white px-4 py-1 rounded"
        >
          Logout
        </button>
      </div>

      {tasks.map((task) => (
        <div key={task._id} className="border p-3 mb-2">
          <h3 className="font-semibold">{task.title}</h3>
          <p>{task.description}</p>

          <p className="text-sm text-gray-500">
            By: {task.user?.name} ({task.user?.email})
          </p>

          <button
            onClick={() => handleDelete(task._id)}
            className="bg-red-500 text-white px-2 mt-2"
          >
            Delete
          </button>
        </div>
      ))}
    </div>
  );
};

export default AdminDashboard;
