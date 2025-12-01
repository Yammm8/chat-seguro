"use client";

import { useRouter } from "next/navigation";
import { LogIn, UserPlus, ShieldCheck } from "lucide-react";

export default function LandingPage() {
  const router = useRouter();

  return (
    <div className="flex flex-col min-h-screen bg-gradient-to-br from-blue-500 to-indigo-600 text-white">
      {/* Navbar */}
      <nav className="flex justify-between items-center p-6 max-w-7xl mx-auto w-full">
        <h1 className="text-2xl font-bold">Chat Seguro</h1>
        <div className="space-x-4">
          <button
            onClick={() => router.push("/login")}
            className="px-4 py-2 bg-white text-blue-600 font-semibold rounded-lg hover:bg-gray-100 transition"
          >
            Iniciar Sesión
          </button>
          <button
            onClick={() => router.push("/register")}
            className="px-4 py-2 border border-white font-semibold rounded-lg hover:bg-white hover:text-blue-600 transition"
          >
            Registrarse
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="flex-1 flex flex-col items-center justify-center text-center px-6">
        <ShieldCheck size={80} className="mb-6 text-white" />
        <h2 className="text-5xl font-bold mb-4 drop-shadow-lg">
          Tu Chat, Seguro y Privado
        </h2>
        <p className="text-lg max-w-xl mb-8 drop-shadow-md">
          Con Chat Seguro, tus conversaciones siempre estarán cifradas. Comunícate con
          confianza y protege tu privacidad.
        </p>
        <br />
      </header>

      {/* Features Section */}
        <section className="bg-white text-gray-800 py-20">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-3 gap-10 text-center">
            <div className="p-6 border rounded-xl shadow-lg hover:shadow-2xl transition">
            <ShieldCheck size={40} className="mx-auto mb-4 text-blue-600" />
            <h3 className="font-bold text-xl mb-2">Mensajes Cifrados</h3>
            <p>
                Todos tus mensajes se envían de forma segura para que solo tú y la persona
                con la que hablas puedan leerlos.
            </p>
            </div>
            <div className="p-6 border rounded-xl shadow-lg hover:shadow-2xl transition">
            <ShieldCheck size={40} className="mx-auto mb-4 text-green-600" />
            <h3 className="font-bold text-xl mb-2">Identidad Verificada</h3>
            <p>
                Cada mensaje asegura que quien lo envía eres realmente tú, evitando
                suplantaciones.
            </p>
            </div>
            <div className="p-6 border rounded-xl shadow-lg hover:shadow-2xl transition">
            <ShieldCheck size={40} className="mx-auto mb-4 text-purple-600" />
            <h3 className="font-bold text-xl mb-2">Chat Rápido y Claro</h3>
            <p>
                Una experiencia de chat sencilla, intuitiva y rápida, disponible en todos
                tus dispositivos.
            </p>
            </div>
        </div>
        </section>


      {/* Footer */}
      <footer className="bg-blue-800 text-white py-6 text-center">
        © {new Date().getFullYear()} Chat Seguro. Todos los derechos reservados.
      </footer>
    </div>
  );
}
