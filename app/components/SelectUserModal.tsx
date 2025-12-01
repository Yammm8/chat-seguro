import React from "react";

type User = {
  id: string;
  username: string;
  createdAt: string;
  publicKeyDH: JsonWebKey;
  publicKeySign: JsonWebKey;
}

type Props = {
  users: User[];
  onSelect: (user: User) => void;
  onClose: () => void;
};

export default function SelectUserModal({ users, onSelect, onClose }: Props) {
    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
        <div className="bg-white rounded-2xl shadow-2xl w-80 max-w-full p-6 relative animate-fadeIn">
            {/* Header */}
            <div className="flex justify-between items-center mb-4">
            <h3 className="text-xl font-semibold text-gray-800">Selecciona un usuario</h3>
            <button
                onClick={onClose}
                className="text-gray-400 hover:text-gray-600 transition"
                aria-label="Cerrar"
            >
                ✕
            </button>
            </div>

            {/* Lista de usuarios */}
            <ul className="max-h-64 overflow-y-auto space-y-2">
            {users.map((user) => (
                <li
                key={user.id}
                onClick={() => onSelect(user)}
                className="p-3 rounded-lg bg-gray-100 hover:bg-blue-100 cursor-pointer transition flex items-center gap-3"
                >
                {/* Avatar de usuario */}
                <div className="w-8 h-8 bg-blue-400 rounded-full flex items-center justify-center text-white font-bold">
                    {user.username.charAt(0).toUpperCase()}
                </div>
                <span className="text-gray-800 font-medium">{user.username}</span>
                </li>
            ))}
            </ul>

            {/* Botón de cancelar */}
            <button
            onClick={onClose}
            className="mt-4 w-full py-2 bg-gray-200 hover:bg-gray-300 text-gray-800 font-medium rounded-lg transition"
            >
            Cancelar
            </button>
        </div>

        {/* Animación simple */}
        <style jsx>{`
            .animate-fadeIn {
            animation: fadeIn 0.25s ease-out forwards;
            }
            @keyframes fadeIn {
            from {
                opacity: 0;
                transform: translateY(-10px);
            }
            to {
                opacity: 1;
                transform: translateY(0);
            }
            }
        `}</style>
        </div>
    );
}
