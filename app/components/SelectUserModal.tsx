import React from "react";

type User = {
  id: string;
  username: string;
  createdAt: string;
};

type Props = {
  users: User[];
  onSelect: (user: User) => void;
  onClose: () => void;
};

export default function SelectUserModal({ users, onSelect, onClose }: Props) {
  return (
    <div
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        backgroundColor: "rgba(0,0,0,0.4)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center"
      }}
    >
      <div
        style={{
          width: "300px",
          background: "white",
          padding: "20px",
          borderRadius: "10px"
        }}
      >
        <h3>Selecciona un usuario</h3>

        <ul style={{ listStyle: "none", padding: 0 }}>
          {users.map((user) => (
            <li
              key={user.id}
              style={{
                padding: "10px",
                marginTop: "8px",
                background: "#eee",
                borderRadius: "6px",
                cursor: "pointer"
              }}
              onClick={() => onSelect(user)}
            >
              {user.username}
            </li>
          ))}
        </ul>

        <button style={{ marginTop: "12px" }} onClick={onClose}>
          Cancelar
        </button>
      </div>
    </div>
  );
}
