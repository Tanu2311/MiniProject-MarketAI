import React, { useState } from "react";
import { User, Mail, Shield, Save, LogOut } from "lucide-react";
import { useNavigate } from "react-router-dom";

function Profile() {
  const navigate = useNavigate();

  const savedUser = JSON.parse(localStorage.getItem("user") || "{}");

  const [name, setName] = useState(savedUser.name || "");
  const [email, setEmail] = useState(savedUser.email || "");
  const [message, setMessage] = useState("");

  const handleSave = () => {
    const updatedUser = {
      ...savedUser,
      name,
      email,
    };

    localStorage.setItem("user", JSON.stringify(updatedUser));

    setMessage("Profile updated successfully!");
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <div className="profile-page">
      <div className="profile-header">
        <h1>My Profile</h1>
        <p>Manage your personal account information.</p>
      </div>

      <div className="profile-card">
        <div className="profile-avatar">
          {name.charAt(0).toUpperCase() || "U"}
        </div>

        <h2>{name || "User"}</h2>
        <p>{email || "No email available"}</p>

        <span className="profile-role">
          <Shield size={15} />
          Dashboard User
        </span>
      </div>

      <div className="profile-form-card">
        <h2>Personal Information</h2>

        <label>
          <User size={17} />
          Full Name
        </label>

        <input
          type="text"
          value={name}
          onChange={(e) => {
            setName(e.target.value);
            setMessage("");
          }}
          placeholder="Enter your name"
        />

        <label>
          <Mail size={17} />
          Email Address
        </label>

        <input
          type="email"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            setMessage("");
          }}
          placeholder="Enter your email"
        />

        <button className="profile-save-btn" onClick={handleSave}>
          <Save size={18} />
          Save Profile
        </button>

        {message && <p className="profile-success">{message}</p>}
      </div>

      <div className="profile-account-card">
        <h2>Account Information</h2>
        <p>Account Type: Dashboard User</p>
        <p>Authentication: JWT Token</p>

        <button className="profile-logout-btn" onClick={handleLogout}>
          <LogOut size={18} />
          Logout
        </button>
      </div>
    </div>
  );
}

export default Profile;
