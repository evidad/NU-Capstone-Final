import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import "./WorkoutDetail.css";

function WorkoutDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [workout, setWorkout] = useState(null);
  const [insights, setInsights] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let ignore = false; // ✅ flag to prevent duplicate state updates
    const token = localStorage.getItem("access");

    if (!token) {
      navigate("/login");
      return;
    }

    const fetchWorkout = async () => {
      try {
        const res = await fetch(
          `http://127.0.0.1:8000/api/workouts/${id}/insights/`,
          {
            headers: { Authorization: `Bearer ${token}` },
          }
        );

        if (res.ok && !ignore) {
          const data = await res.json();
          setWorkout(data.workout);
          setInsights(data.insights);
        } else if (!res.ok) {
          console.error("Failed to fetch workout detail:", res.status);
        }
      } catch (err) {
        console.error("Error:", err);
      } finally {
        if (!ignore) setLoading(false);
      }
    };

    fetchWorkout();

    return () => {
      ignore = true; // ✅ cleanup prevents second render from updating state
    };
  }, [id, navigate]);

  if (loading) return <p className="status-message loading">Loading workout details...</p>;
  if (!workout) return <p className="status-message error">Workout not found</p>;


  return (
    <div className="workout-detail">
      {/* Back Button */}
      <button
        className="back-button"
        onClick={() => navigate("/workouts")}
      >
        ← Back to Workouts
      </button>

      <h2>Workout Details</h2>
      <p>
        <strong>Date:</strong>{" "}
        {new Date(workout.date).toLocaleDateString()}
      </p>
      <p>
        <strong>Distance:</strong> {workout.distance.toFixed(2)} miles
      </p>
      <p>
        <strong>Duration:</strong> {Math.round(workout.duration)} mins
      </p>
      <p>
        <strong>Avg HR:</strong> {Math.round(workout.avg_heart_rate)} bpm
      </p>
      <p>
        <strong>Pace:</strong> {workout.avg_pace.toFixed(1)} min/mi
      </p>

      <h3>AI Insights</h3>
      <pre>{insights}</pre>
    </div>
  );
}

export default WorkoutDetail;
