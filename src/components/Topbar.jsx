import { useState } from "react";

export default function Topbar({ title }) {
  const [open, setOpen] = useState(false);
  const email = localStorage.getItem("fittrack_user");

  return (
    <div className="topbar">
      <h3>{title}</h3>

      <div className="profile-box">
        <div className="profile-icon" onClick={() => setOpen(!open)}>
          👤
        </div>

        {open && (
          <div className="profile-dropdown">
            <p>{email}</p>
            <button
              onClick={() => {
                localStorage.removeItem("fittrack_user");
                window.location.href = "/auth";
              }}
            >
              Logout
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
