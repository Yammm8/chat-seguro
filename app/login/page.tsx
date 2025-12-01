"use client"

import { error } from "console";
import { MessageSquareLock } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import toast, { Toaster } from "react-hot-toast";

export default function LoginPage(){
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");

    const router = useRouter();

    const handleGoRegister = () => {
        router.push("/register");
    };

    const handleGoHome = () => {
        router.push("/home");
    };

    const handleLogin = async () => {
        if (!username || !password) return toast.error('Faltan campos!');

        try {

        const resp = await fetch("/api/session", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ username, password }),
        });

        const data = await resp.json();
        if (resp.ok) {
            localStorage.setItem("userId", data.user.id);
        }
        else{
            toast.error(data.error);
            return;
        }

        toast.success('Bienvenido');
        handleGoHome();
        } catch (err) {
        console.error(err);
        }
    };

    return (
        <div className="registro-container">
            <Toaster position="top-right" />
            <div className="registro-card">
                <br />
                <div className="flex center-align">
                    <MessageSquareLock size={40}/>
                </div>
                <h1 className="flex center-align text-2xl font-bold">Login</h1>
                <label className="flex center-align">Ingresa tus datos de usuario</label>
                <br />
                <br />

                <div className="form-group">
                <label>Usuario</label>
                <input
                    type="text"
                    placeholder="Escribe tu usuario"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                />
                </div>

                <div className="form-group">
                <label>Contraseña</label>
                <input
                    type="password"
                    placeholder="Escribe tu contraseña"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                />
                </div>

                <button className="btn" onClick={handleLogin}>
                Iniciar Sesión
                </button>

                <p className="mt-4 text-center text-sm text-gray-600">
                    ¿Aún no tienes una cuenta?{" "}
                    <span
                    className="text-blue-500 font-medium hover:underline cursor-pointer"
                    onClick={handleGoRegister}
                    >
                    Registrate aquí
                    </span>
                </p>

            </div>
        </div>
    );
}