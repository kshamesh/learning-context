import { useState } from "react";
import { useAuth } from "../../contexts/auth";
import { useNotification } from "../../contexts/notifications";

export default function LoginForm() {
  const { isLoggedIn, user, login, logout } = useAuth();
  const { addNotification } = useNotification();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();

    if (!name || !email) {
      addNotification("Please fill in all fields", "warning");
      return;
    }

    login(name, email);
    addNotification(`Welcome, ${name}!`, "success");
    setName("");
    setEmail("");
  };

  const handleLogout = () => {
    logout();
    addNotification("You have been logged out", "info");
  };

  return (
    <div
      style={{
        padding: "20px",
        border: "1px solid #ccc",
        borderRadius: "8px",
        marginBottom: "20px",
      }}
    >
      <h3>Login</h3>

      {isLoggedIn && user ? (
        <div>
          <p>
            Logged in as: <strong>{user.name}</strong> ({user.email})
          </p>
          <button
            onClick={handleLogout}
            style={{
              padding: "8px 16px",
              backgroundColor: "#dc3545",
              color: "white",
              border: "none",
              borderRadius: "4px",
              cursor: "pointer",
            }}
          >
            Logout
          </button>
        </div>
      ) : (
        <form onSubmit={handleLogin}>
          <div style={{ marginBottom: "10px" }}>
            <label>
              Name:{" "}
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                style={{ marginLeft: "5px", padding: "5px" }}
              />
            </label>
          </div>
          <div style={{ marginBottom: "10px" }}>
            <label>
              Email:{" "}
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                style={{ marginLeft: "5px", padding: "5px" }}
              />
            </label>
          </div>
          <button
            type="submit"
            style={{
              padding: "8px 16px",
              backgroundColor: "#28a745",
              color: "white",
              border: "none",
              borderRadius: "4px",
              cursor: "pointer",
            }}
          >
            Login
          </button>
        </form>
      )}
    </div>
  );
}
