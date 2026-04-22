// import { useEffect, useState } from "react";
// import { getTasksApi, createTaskApi, deleteTaskApi } from "../../api/taskApi";
// import { useAuth } from "../../auth/useAuth";
// import toast from "react-hot-toast";

// interface Task {
//   _id: string;
//   title: string;
//   description: string;
// }

// const UserDashboard = () => {
//   const { logout } = useAuth();
//   const [tasks, setTasks] = useState<Task[]>([]);
//   const [title, setTitle] = useState("");
//   const [description, setDescription] = useState("");

//   const loadTasks = async () => {
//     try {
//       const res = await getTasksApi();
//       setTasks(res.data);
//     } catch {
//       toast.error("Failed to load tasks");
//     }
//   };

//   useEffect(() => {
//     loadTasks();
//   }, []);

//   // Create task
//   const handleCreate = async () => {
//     if (!title) return toast.error("Title required");

//     await createTaskApi({ title, description });
//     toast.success("Task created");

//     setTitle("");
//     setDescription("");
//     loadTasks();
//   };

//   // Delete task
//   const handleDelete = async (id: string) => {
//     await deleteTaskApi(id);
//     toast.success("Task deleted");
//     loadTasks();
//   };

//   return (
//     <div className="p-6">
//       <div className="flex justify-between mb-4">
//         <h2 className="text-xl font-bold">User Dashboard</h2>
//         <button
//           onClick={logout}
//           className="bg-red-500 text-white px-4 py-1 rounded"
//         >
//           Logout
//         </button>
//       </div>

//       {/* Create Task */}
//       <div className="mb-4">
//         <input
//           placeholder="Title"
//           className="border p-2 mr-2"
//           value={title}
//           onChange={(e) => setTitle(e.target.value)}
//         />
//         <input
//           placeholder="Description"
//           className="border p-2 mr-2"
//           value={description}
//           onChange={(e) => setDescription(e.target.value)}
//         />
//         <button
//           onClick={handleCreate}
//           className="bg-blue-500 text-white px-3 py-2"
//         >
//           Add
//         </button>
//       </div>

//       {/* Task List */}
//       {tasks.map((task) => (
//         <div key={task._id} className="border p-3 mb-2 flex justify-between">
//           <div>
//             <h3 className="font-semibold">{task.title}</h3>
//             <p>{task.description}</p>
//           </div>

//           <button
//             onClick={() => handleDelete(task._id)}
//             className="bg-red-500 text-white px-2"
//           >
//             Delete
//           </button>
//         </div>
//       ))}
//     </div>
//   );
// };

// export default UserDashboard;

import { useEffect, useState } from "react";
import {
  getTasksApi,
  createTaskApi,
  deleteTaskApi,
  updateTaskApi,
} from "../../api/taskApi";
import { useAuth } from "../../auth/useAuth";
import toast from "react-hot-toast";
import axios from "axios";

interface Task {
  _id: string;
  title: string;
  description: string;
}

const UserDashboard = () => {
  const { logout } = useAuth();

  const [tasks, setTasks] = useState<Task[]>([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [editId, setEditId] = useState<string | null>(null);

  // Load tasks
  const loadTasks = async () => {
    try {
      const res = await getTasksApi();
      setTasks(res.data);
    } catch (error: unknown) {
      if (axios.isAxiosError(error)) {
        toast.error(error.response?.data?.message || "Error occurred");
      } else {
        toast.error("Something went wrong");
      }
    }
  };

  useEffect(() => {
    loadTasks();
  }, []);

  // Create Task
  const handleCreate = async () => {
    if (!title) return toast.error("Title required");

    try {
      await createTaskApi({ title, description });
      toast.success("Task created");

      setTitle("");
      setDescription("");
      loadTasks();
    } catch (error: unknown) {
      if (axios.isAxiosError(error)) {
        toast.error(error.response?.data?.message || "Error occurred");
      } else {
        toast.error("Something went wrong");
      }
    }
  };

  // Edit click

  const handleEdit = (task: Task) => {
    setTitle(task.title);
    setDescription(task.description);
    setEditId(task._id);
  };

  // Update Task
  
  const handleUpdate = async () => {
    if (!title) return toast.error("Title required");
    if (!editId) return;

    try {
      await updateTaskApi(editId, { title, description });
      toast.success("Task updated");

      setTitle("");
      setDescription("");
      setEditId(null);

      loadTasks();
    } catch (error: unknown) {
      if (axios.isAxiosError(error)) {
        toast.error(error.response?.data?.message || "Error occurred");
      } else {
        toast.error("Something went wrong");
      }
    }
  };

  // Delete Task

  const handleDelete = async (id: string) => {
    try {
      await deleteTaskApi(id);
      toast.success("Task deleted");
      loadTasks();
    } catch (error: unknown) {
      if (axios.isAxiosError(error)) {
        toast.error(error.response?.data?.message || "Error occurred");
      } else {
        toast.error("Something went wrong");
      }
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-gray-800">User Dashboard</h2>
        <button
          onClick={logout}
          className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg shadow"
        >
          Logout
        </button>
      </div>

  
      <div className="bg-white p-5 rounded-xl shadow-md mb-6 max-w-2xl">
        <h3 className="text-lg font-semibold mb-3 text-gray-700">
          {editId ? "Update Task" : "Create Task"}
        </h3>

        <input
          placeholder="Title"
          className="w-full border border-gray-300 rounded-lg p-2 mb-3 focus:outline-none focus:ring-2 focus:ring-blue-400"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

    
        <textarea
          placeholder="Description..."
          rows={4}
          className="w-full border border-gray-300 rounded-lg p-2 mb-3 resize-none focus:outline-none focus:ring-2 focus:ring-blue-400"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        <div className="flex gap-2">
          <button
            onClick={editId ? handleUpdate : handleCreate}
            className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg shadow"
          >
            {editId ? "Update" : "Add"}
          </button>

          {editId && (
            <button
              onClick={() => {
                setEditId(null);
                setTitle("");
                setDescription("");
              }}
              className="bg-gray-400 hover:bg-gray-500 text-white px-4 py-2 rounded-lg"
            >
              Cancel
            </button>
          )}
        </div>
      </div>

      
      <div className="grid gap-4 max-w-3xl">
        {tasks.map((task) => (
          <div
            key={task._id}
            className="bg-white p-4 rounded-xl shadow-sm hover:shadow-md transition flex justify-between items-start"
          >
          
            <div>
              <h3 className="font-semibold text-gray-800 text-lg">
                {task.title}
              </h3>
              <p className="text-gray-600 text-sm mt-1">{task.description}</p>
            </div>

            
            <div className="flex gap-2">
              <button
                onClick={() => handleEdit(task)}
                className="bg-yellow-400 hover:bg-yellow-500 text-white px-3 py-1 rounded-md text-sm"
              >
                Edit
              </button>

              <button
                onClick={() => handleDelete(task._id)}
                className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded-md text-sm"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default UserDashboard;
