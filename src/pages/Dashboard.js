import { useNavigate } from "react-router-dom";
import "../style.css";

function Dashboard() {
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("user"));

  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");
    navigate("/");
  };

  return (
    <div className="container">
      <div className="card">
        <h1>Welcome {user?.name}</h1>

        <p>You have successfully logged in.</p>

        <button
          className="btn"
          onClick={handleLogout}
        >
          Logout
        </button>
      </div>
    </div>
  );
}

export default Dashboard;