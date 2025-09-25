import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Workouts.css";

function Workouts() {
  const [workouts, setWorkouts] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("access");
    if (!token) {
      navigate("/login");
      return;
    }

    const fetchWorkouts = async () => {
      try {
        const res = await fetch("http://127.0.0.1:8000/api/workouts/", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        if (res.status === 401) {
          localStorage.removeItem("access");
          localStorage.removeItem("refresh");
          navigate("/login");
          return;
        }

        if (!res.ok) {
          throw new Error(`Fetch failed with status ${res.status}`);
        }

        const data = await res.json();
        setWorkouts(data);
      } catch (err) {
        console.error("Error fetching workouts:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchWorkouts();
  }, [navigate]);

  if (loading) return <p>Loading workouts...</p>;

  return (
    <div className="workouts-container">
      <h2>Your Workouts</h2>
      {workouts.length === 0 ? (
        <p>No workouts found.</p>
      ) : (
        <ul className="workout-list">
          {workouts.map((w) => {
            const type = w.distance_miles > 0 ? "Run" : "Gym";
            return (
              <li key={w.id} className="workout-item">
                <Link to={`/workouts/${w.id}`}>
                  <h3>
                    {new Date(w.date).toLocaleDateString()}
                    <span className={`badge ${type.toLowerCase()}`}>
                      {type}
                    </span>
                  </h3>
                  {type === "Run" && <p>{w.distance_miles} miles</p>}
                </Link>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}

export default Workouts;
