import { useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";

function StravaCallback({ setAuth }) {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  useEffect(() => {
    const token = searchParams.get("token");
    if (token) {
      localStorage.setItem("access", token);  // save JWT
      setAuth(true);                          // mark user as logged in
      navigate("/workouts");                  // go to workouts
    } else {
      navigate("/login");
    }
  }, [searchParams, navigate, setAuth]);

  return <p>Completing login...</p>;
}

export default StravaCallback;
