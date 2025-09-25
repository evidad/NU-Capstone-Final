import { Link, useNavigate } from "react-router-dom";
import "./Navbar.css";

function Navbar({ onLogout }) {
  const navigate = useNavigate();

  const handleLogoutClick = () => {
    onLogout(); // clears tokens + updates auth in App.jsx
    navigate("/login"); // redirect cleanly
  };

  return (
    <nav className="navbar">
      <div className="navbar-left">
        <Link to="/workouts" className="nav-logo">
          CoachApp
        </Link>
      </div>
      <div className="navbar-right">
        <Link to="/workouts" className="nav-link">
          Workouts
        </Link>
        <button className="nav-link logout-btn" onClick={handleLogoutClick}>
          Logout
        </button>
      </div>
    </nav>
  );
}

export default Navbar;
