import { useEffect, useState } from 'react';
import axios from 'axios';
import '../css/TaskList.css';

const API = 'http://localhost:5000/api/tasks';

function AdminDashboard() {
  const [tasks, setTasks] = useState([]);

  const fetchTasks = async () => {
    const res = await axios.get(API);
    setTasks(res.data);
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const completed = tasks.filter(t => t.status === 'completed').length;
  const pending = tasks.length - completed;

  return (
    <div className="container">
      <h1>Admin Dashboard</h1>
      <p>Total Tasks: {tasks.length}</p>
      <p>Completed: {completed}</p>
      <p>Pending: {pending}</p>

      <div className="task-list">
        {tasks.map(task => (
          <div key={task._id} className={`task-card ${task.status}`}>
            <h3>{task.title}</h3>
            <p>{task.description}</p>
            <p>Email: {task.assignedTo}</p>
            <p>Due: {new Date(task.dueDate).toDateString()}</p>
            <p>Status: {task.status}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default AdminDashboard;
