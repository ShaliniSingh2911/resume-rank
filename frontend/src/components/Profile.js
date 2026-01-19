import { useState } from "react";

function Profile({ setIsLoggedIn }) {
  const [user, setUser] = useState(null);
  const [message, setMessage] = useState("");

  const getProfile = async () => {
    try {
      const token = localStorage.getItem("token");

      if (!token) {
        setMessage("Please login first");
        return;
      }

      const response = await fetch(
        "http://localhost:5000/api/user/profile",
        {
          method: "GET",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await response.json();

      if (response.ok) {
        setUser(data.user);
        setMessage("Profile loaded");
      } else {
        setMessage(data.message || "Unauthorized");
      }
    } catch (error) {
      setMessage("Something went wrong");
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    setIsLoggedIn(false);   // 🔥 THIS fixes the issue
    setUser(null);
    setMessage("Logged out successfully");
  };

  return (
    <div>
      <h2>Profile</h2>

      <button onClick={getProfile}>Get Profile</button>
      <button onClick={handleLogout} style={{ marginLeft: "10px" }}>
        Logout
      </button>

      <p>{message}</p>

      {user && (
        <div>
          <p><b>Name:</b> {user.name}</p>
          <p><b>Email:</b> {user.email}</p>
        </div>
      )}
    </div>
  );
}

export default Profile;
