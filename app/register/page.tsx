"use client";
import { useState } from "react";
import generateKeyPair from "../utils/generateKeys";
import { MessageSquareLock } from "lucide-react";
import toast, { Toaster } from "react-hot-toast";
import { useRouter } from "next/navigation";
import generateSignatureKeyPair from "../utils/generateSignatureKeys";

export default function RegisterPage(){
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [status, setStatus] = useState<"idle" | "generating" | "registering" | "done" | "error">("idle");
    
    const router = useRouter();

    const handleGoLogin = () => {
        router.push("/login");
    };

    const handleRegister = async () => {
        if (!username || !password) return toast.error('Faltan campos!');

        try {
            setStatus("generating");
            
            const publicKeyDH = await generateKeyPair();
            const publicKeySign = await generateSignatureKeyPair();

            if (!publicKeyDH || !publicKeySign) {
                toast.error('Error generando claves');
                setStatus("error");
                return;
            }

            setStatus("registering");
            const resp = await fetch("/api/user", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ 
                    username, 
                    password, 
                    publicKeyDH,
                    publicKeySign,
                }),
            });

            const data = await resp.json();
            if (!resp.ok) {
                toast.error(data.error);
                setStatus("error");
                return;
            }

            toast.success('Cuenta creada con éxito!');
            handleGoLogin();
            setStatus("done");
        } catch (err) {
            console.error(err);
            toast.error('Error al crear cuenta');
            setStatus("error");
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
                <h1 className="flex center-align text-2xl font-bold">Registro</h1>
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

                <button className="btn" onClick={handleRegister}>
                Registrar
                </button>

                <p className="mt-4 text-center text-sm text-gray-600">
                    ¿Ya tienes una cuenta?{" "}
                    <span
                    className="text-blue-500 font-medium hover:underline cursor-pointer"
                    onClick={handleGoLogin}
                    >
                    Iniciar sesión
                    </span>
                </p>

            </div>
        </div>
    );
}