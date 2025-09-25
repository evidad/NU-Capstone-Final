import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

function StravaCallback() {
  const navigate = useNavigate();

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const code = params.get("code");

    if (code) {
      const token = localStorage.getItem("access"); // your JWT from login

      fetch("http://127.0.0.1:8000/api/strava/exchange/", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ code }),
      })
        .then((res) => res.json())
        .then((data) => {
          console.log("Strava connected:", data);
          navigate("/"); // go back to dashboard
        });
    }
  }, [navigate]);

  return <p>Connecting Strava...</p>;
}

export default StravaCallback;
