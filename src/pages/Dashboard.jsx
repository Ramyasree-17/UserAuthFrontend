import { useNavigate } from "react-router-dom";
import "../styles/Dashboard.css";

function Dashboard() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));

  const logout = () => {
    localStorage.clear();
    navigate("/");
  };

  return (
    <div className="dashboard-page">
      <div className="dashboard-card">
        <h2>Dashboard</h2>

        {user ? (
          <>
            <p>
              <span>Name:</span> {user.fullName}
            </p>
            <p>
              <span>Email:</span> {user.email}
            </p>
          </>
        ) : (
          <p>No user data found</p>
        )}

        <button onClick={logout}>Logout</button>
      </div>
    </div>
  );
}

export default Dashboard;
