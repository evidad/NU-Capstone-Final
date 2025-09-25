import { useEffect, useState } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from "react-router-dom";
import Workouts from "./pages/Workouts";
import WorkoutDetail from "./pages/WorkoutDetail";
import Login from "./pages/Login";
import Navbar from "./components/Navbar";

function App() {
  const [auth, setAuth] = useState(!!localStorage.getItem("access"));
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const access = params.get("access");
    const refresh = params.get("refresh");

    if (access && refresh) {
      localStorage.setItem("access", access);
      localStorage.setItem("refresh", refresh);
      setAuth(true);

      // Clean URL
      window.history.replaceState({}, document.title, "/workouts");
    }

    setLoading(false);
  }, []);

  const handleStravaLogin = () => {
    window.location.href = "http://127.0.0.1:8000/strava/login/";
  };

  const handleLogout = () => {
    localStorage.removeItem("access");
    localStorage.removeItem("refresh");
    setAuth(false);
  };

  if (loading) return <p>Loading...</p>;

  return (
    <Router>
      {/* Show navbar only if logged in */}
      {auth && <Navbar onLogout={handleLogout} />}
      <Routes>
        <Route
          path="/login"
          element={
            auth ? (
              <Navigate to="/workouts" />
            ) : (
              <Login onStravaLogin={handleStravaLogin} />
            )
          }
        />
        <Route
          path="/workouts"
          element={auth ? <Workouts /> : <Navigate to="/login" />}
        />
        <Route
          path="/workouts/:id"
          element={auth ? <WorkoutDetail /> : <Navigate to="/login" />}
        />
        <Route
          path="/"
          element={<Navigate to={auth ? "/workouts" : "/login"} />}
        />
        <Route
          path="*"
          element={<Navigate to={auth ? "/workouts" : "/login"} />}
        />
      </Routes>
    </Router>
  );
}

export default App;
