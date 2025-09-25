import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

function StravaCallback({ setAuth }) {
  const navigate = useNavigate();

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const access = params.get("access");
    const refresh = params.get("refresh");

    if (access && refresh) {
      // Save tokens to localStorage
      localStorage.setItem("access", access);
      localStorage.setItem("refresh", refresh);

      // Mark user as logged in
      setAuth(true);

      // Redirect to workouts page
      navigate("/workouts", { replace: true });
    } else {
      // If no tokens, send to login
      navigate("/login", { replace: true });
    }
  }, [navigate, setAuth]);

  return <p>Logging you in with Strava...</p>;
}

export default StravaCallback;
