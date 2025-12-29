import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import TaskList from './pages/TaskList';
import AdminDashboard from './pages/AdminDashboard';
import './css/App.css';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

function App() {
  return (
    <Router>
      <nav className="navbar">
        <Link to="/">Tasks</Link>
        <Link to="/admin">Admin</Link>
      </nav>

      <Routes>
        <Route path="/" element={<TaskList />} />
        <Route path="/admin" element={<AdminDashboard />} />
      </Routes>

      <ToastContainer />
    </Router>
  );
}

export default App;
