import 'bootstrap/dist/css/bootstrap.min.css';
import { BrowserRouter as Router, Routes, Route, Link, useNavigate } from 'react-router-dom';
import Register from './pages/Register';
import Login from './pages/Login';
import Workouts from './pages/Workouts';
import AddWorkout from './pages/AddWorkout';

function Navbar() {
  const navigate = useNavigate();
  const token = localStorage.getItem('token');

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/login');
  };

  return (
    <nav className="navbar navbar-expand-lg px-4 py-3 mb-5 bg-warm-nav">
      <Link className="navbar-brand text-uppercase" to="/workouts">
        <i className="bi bi-activity me-2"></i> Fitness Flow
      </Link>
      <div className="ms-auto">
        {!token ? (
          <>
            <Link className="btn btn-outline-light me-3 fw-bold border-0" to="/login">Login</Link>
            <Link className="btn btn-primary px-4" to="/register">Register</Link>
          </>
        ) : (
          <>
            <Link className="btn btn-primary me-3 px-4" to="/addWorkouts">+ Add Workout</Link>
            <button className="btn btn-outline-light border-0 fw-bold" onClick={handleLogout}>Logout</button>
          </>
        )}
      </div>
    </nav>
  );
}

export default function App() {
  return (
    <Router>
      <Navbar />
      <div className="container pb-5">
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/login" element={<Login />} />
          <Route path="/workouts" element={<Workouts />} />
          <Route path="/addWorkouts" element={<AddWorkout />} />
        </Routes>
      </div>
    </Router>
  );
}