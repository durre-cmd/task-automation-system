import { useEffect, useState } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';
import '../css/TaskList.css';

const API = 'http://localhost:5000/api/tasks';

function TaskList() {
  const [tasks, setTasks] = useState([]);
  const [form, setForm] = useState({
    title: '',
    description: '',
    assignedTo: '',
    dueDate: ''
  });

  const fetchTasks = async () => {
    try {
      const res = await axios.get(API);
      setTasks(res.data);
    } catch {
      toast.error('Failed to fetch tasks');
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const handleChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const createTask = async e => {
    e.preventDefault();
    try {
      await axios.post(API, form);
      toast.success('Task created and email sent');
      setForm({ title: '', description: '', assignedTo: '', dueDate: '' });
      fetchTasks();
    } catch {
      toast.error('Task creation failed');
    }
  };

  const updateStatus = async (id, status) => {
    try {
      await axios.put(`${API}/${id}`, { status });
      toast.info('Task status updated');
      fetchTasks();
    } catch {
      toast.error('Failed to update status');
    }
  };

  return (
    <div className="container">
      <h1>Task Automation System</h1>

      <form className="task-form" onSubmit={createTask}>
        <input name="title" placeholder="Title" value={form.title} onChange={handleChange} required />
        <input name="description" placeholder="Description" value={form.description} onChange={handleChange} />
        <input name="assignedTo" placeholder="Intern Email" value={form.assignedTo} onChange={handleChange} required />
        <input type="date" name="dueDate" value={form.dueDate} onChange={handleChange} required />
        <button type="submit">Create Task</button>
      </form>

      <div className="task-list">
        {tasks.map(task => (
          <div key={task._id} className={`task-card ${task.status}`}>
            <h3>{task.title}</h3>
            <p>{task.description}</p>
            <p>Email: {task.assignedTo}</p>
            <p>Due: {new Date(task.dueDate).toDateString()}</p>
            <p>Status: {task.status}</p>
            {task.status !== 'completed' && (
              <button onClick={() => updateStatus(task._id, 'completed')}>
                Mark Completed
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default TaskList;
