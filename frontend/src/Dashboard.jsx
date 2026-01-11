import React from "react";
import PengaduanPage from "./PengaduanPage";

export default function Dashboard({ user, onLogout }) {
  return (
    <div>
      <div style={{ background: "#eee", padding: 10 }}>
        👤 Login sebagai <b>{user.username}</b>

        <button
          style={{ float: "right" }}
          onClick={onLogout}
        >
          Logout
        </button>
      </div>

      <PengaduanPage />
    </div>
  );
}
