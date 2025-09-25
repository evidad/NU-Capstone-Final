import "./Login.css";

function Login({ onStravaLogin }) {
  return (
    <div className="login-container">
      <div className="login-card">
        <h1>Coach Pace Rabbit</h1>
        <button className="login-btn" onClick={onStravaLogin}>
          Connect with Strava
        </button>
        <p className="login-footer">Track and analyze your workouts smarter</p>
      </div>
    </div>
  );
}

export default Login;
