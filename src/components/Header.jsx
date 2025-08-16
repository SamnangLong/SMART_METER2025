import React, { useState, useEffect } from "react";
import logo from "../img/KINTEK V2.png";
import { useNavigate } from "react-router-dom";
import { auth } from "../server/firebaseConfig"; // Adjust the import path as necessary
// import { signOut } from "firebase/auth"; // Uncomment if using Firebase auth
import { onAuthStateChanged, signOut } from "firebase/auth"; // Ensure you have Firebase auth set up

function Header() {
  const nav = useNavigate();
  const [open, setOpen] = useState(false);
  const [user, setUser] = useState(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });
    return () => unsubscribe();
  }, []);

  const handleLogout = async () => {
    await signOut(auth);
    nav("/login");
  };

  return (
    <header className="header">
      <div className="brand">
        <div className="brand-logo">KT</div>
        <div>
          <div className="system-title">Smart Metering System</div>
          {/* <div style={{ fontSize: 12, color: "#6b7280" }}>Company Profile</div> */}
        </div>
      </div>

      <div className="header-right">
        <span className="pill">{user?.email || "guest@example.com"}</span>
        <div className="user-menu">
          <div className="user-avatar" onClick={() => setOpen((v) => !v)}>
            {(user?.email || "U").slice(0, 1).toUpperCase()}
          </div>
          {open && (
            <div className="user-dropdown" onMouseLeave={() => setOpen(false)}>
              <button onClick={() => alert("⚙️ Settings (coming soon)")}>
                Settings
              </button>
              <button onClick={handleLogout}>🚪 Logout</button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}

export default Header;
