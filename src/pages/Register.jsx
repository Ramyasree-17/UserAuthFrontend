import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../services/api";
import "../styles/Auth.css";

function Register() {
  const [user, setUser] = useState({
    fullName: "",
    email: "",
    passwordHash: "",
  });

  const navigate = useNavigate();

 const register = async () => {
  try {
    await api.post("/auth/register", user);
    alert("Registration Successful");
    navigate("/");
  } catch (error) {
    console.error(error.response?.data || error.message);
    alert(error.response?.data || "Registration Failed");
  }
};


  return (
    <div className="auth-container">
      <div className="auth-card">
        <h2>Register</h2>

        <input
          placeholder="Full Name"
          value={user.fullName}
          onChange={(e) =>
            setUser({ ...user, fullName: e.target.value })
          }
        />

        <input
          type="email"
          placeholder="Email"
          value={user.email}
          onChange={(e) =>
            setUser({ ...user, email: e.target.value })
          }
        />

        <input
          type="password"
          placeholder="Password"
          value={user.passwordHash}
          onChange={(e) =>
            setUser({ ...user, passwordHash: e.target.value })
          }
        />

        <button onClick={register}>Register</button>

        <p>
          Already have an account? <Link to="/">Login</Link>
        </p>
      </div>
    </div>
  );
}

export default Register;
