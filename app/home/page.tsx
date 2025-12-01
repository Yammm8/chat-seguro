"use client";

import { useEffect, useRef, useState } from "react";
import { MessageSquare, LogOut, Plus } from "lucide-react";
import toast, { Toaster } from "react-hot-toast";
import SelectUserModal from "../components/SelectUserModal";
import { useRouter } from "next/navigation";

type User = {
  id: string;
  username: string;
  createdAt: string;
}

type Conversation = {
  id: string;
  messages: Message[];
  members: Member[]
};

type Member = {
    user: User;
}


type Message = {
  id?: string;
  cipherText: string;
  senderId: string;
};

export default function ChatHomePage() {
    const [conversations, setConversations] = useState<Conversation[]>([]);
    const [showModal, setShowModal] = useState(false);
    const [users, setUsers] = useState<User[]>([]);
    const [actualUser, setActualUser] = useState("");
    const messagesEndRef = useRef<HTMLDivElement>(null);

    const router = useRouter()

    const [activeConversation, setActiveConversation] = useState<Conversation | null>(null);
    const [message, setMessage] = useState("");

    const handleUsers = async () => {
        try {
            const resp = await fetch("api/user", {
                method: "GET",
                headers: {
                    "Content-Type": "application/json",
                },
            });

            if (!resp.ok) throw new Error("Error al cargar usuarios");

            const data: User[] = await resp.json();

            const filtered = data.filter(user => user.id !== actualUser); // elimina usuario logueado
            setUsers(filtered);

        } catch (err) {
            console.error(err);
        }
    };


    const getConversations = async() => {
        try{
            const resp = await fetch("api/conversation", {
                method: "GET",
                headers: {
                    "Content-Type": "application/json",
                }
            })
            if(!resp) throw new Error("error al cargar conversaciones");
            const data = await resp.json();
            setConversations(data);
        }
        catch(err){
            console.error(err);
        }
    }

    const getMessages = async (idconv: string) => {
    try {
        const resp = await fetch(`api/conversation/${idconv}/message`, {
            method: "GET",
            headers: { "Content-Type": "application/json" },
        });
        if (!resp.ok) throw new Error("Error al cargar mensajes");

        const data: Message[] = await resp.json();

        // Reemplazamos los mensajes de la conversación activa
        setConversations(prev =>
            prev.map(conv =>
                conv.id === idconv ? { ...conv, messages: data } : conv
            )
        );

        setActiveConversation(prev =>
            prev && prev.id === idconv ? { ...prev, messages: data } : prev
        );

    } catch (err) {
        console.error(err);
        toast.error("Error al recuperar mensajes");
    }
};


    useEffect(() => {
        // Carga inicial de usuarios y conversaciones
        const init = async () => {
            const u = localStorage.getItem("userId");
            if (u) setActualUser(u);

            await handleUsers();
            await getConversations();
        };
        init();
    }, []); // solo al montar

    useEffect(() => {
        // Cada vez que cambie la conversación activa, cargamos sus mensajes
        if (activeConversation?.id) {
            getMessages(activeConversation.id);
        }
    }, [activeConversation?.id]);

    useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [activeConversation?.messages]);

    const handleSendMessage = async () => {
    if (!message.trim() || !activeConversation) return;

    try {
        const resp = await fetch(`api/conversation/${activeConversation.id}/message`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({ text: message })
        });

        if (!resp.ok) {
            toast.error("Error al enviar el mensaje");
            return;
        }

        const newMessage: Message = await resp.json();

        // Actualiza conversación activa y lista de conversaciones
        setActiveConversation(prev =>
            prev ? { ...prev, messages: [...prev.messages, newMessage] } : prev
        );

        setConversations(prev =>
            prev.map(conv =>
                conv.id === activeConversation?.id
                    ? { ...conv, messages: [...conv.messages, newMessage] }
                    : conv
            )
        );


        setMessage(""); // limpia input
        toast.success("Mensaje enviado!");
    } catch (err) {
        console.error(err);
        toast.error("Error al enviar el mensaje");
    }
};


        

    const createConversation = async (user: any) => {
        const res = await fetch("api/conversation",
            {
                method: "POST",
                headers: { 
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({idUserB : user.id})
            }
            
        );

        if(!res){
            toast.error("Error al crear la conversación");
        }

        const newConv = await res.json()

        setConversations((prev) => [{ ...newConv, messages: newConv.messages ?? [], members: newConv.members}, ...prev]);
        setActiveConversation(newConv);
        setShowModal(false);
        toast.success(`Conversación creada!`);
    };

    const logOut = async () => {
        const resp = await fetch("/api/logout", { method: "POST" });
        router.push("/login");
    }

    return (
  <div className="flex h-screen bg-gray-100 font-sans">
    <Toaster position="top-right" />

    {showModal && (
      <SelectUserModal
        users={users}
        onSelect={createConversation}
        onClose={() => setShowModal(false)}
      />
    )}

    {/* Sidebar */}
    <div className="w-1/4 bg-white border-r border-gray-300 flex flex-col">
      <div className="p-4 flex items-center justify-between border-b border-gray-300">
        <h1 className="font-bold text-xl">Chats de </h1>
        <div className="flex gap-2">
          <button
            className="p-2 hover:bg-gray-200 rounded transition"
            onClick={logOut}
            title="Cerrar Sesión"
          >
            <LogOut size={20} />
          </button>
          <button
            className="p-2 hover:bg-gray-200 rounded transition"
            onClick={() => setShowModal(true)}
          >
            <Plus size={20} />
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto">
        {conversations.map((conv) => {
          const otherUser = conv.members.find(m => m.user.id !== actualUser)?.user;
          return (
            <div
              key={conv.id}
              onClick={() => setActiveConversation(conv)}
              className={`p-4 cursor-pointer border-b border-gray-200 hover:bg-gray-100 transition flex flex-col ${
                activeConversation?.id === conv.id ? "bg-gray-200" : ""
              }`}
            >
              <p className="font-medium">{otherUser?.username ?? "Desconocido"}</p>
              <p className="text-sm text-gray-500 truncate">
                {conv.messages?.length
                  ? conv.messages[conv.messages.length - 1].cipherText
                  : "Sin mensajes"}
              </p>
            </div>
          );
        })}
      </div>
    </div>

    {/* Chat area */}
    <div className="flex-1 flex flex-col">
      {activeConversation ? (
        <>
          {/* Header */}
          <div className="p-4 border-b border-gray-300 font-bold bg-white shadow-sm">
            Chat con: {activeConversation.members.find(m => m.user.id !== actualUser)?.user.username}
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-2 bg-gray-50" ref={messagesEndRef}>
            {activeConversation.messages?.length > 0 ? (
              activeConversation.messages.map((msg, index) => (
                <div
                  key={index}
                  className={`p-3 rounded-xl max-w-xs break-words shadow-sm ${
                    msg.senderId === actualUser
                      ? "bg-blue-500 text-white ml-auto"
                      : "bg-white border border-gray-200"
                  }`}
                >
                  {msg.cipherText}
                </div>
              ))
            ) : (
              <p className="text-gray-500 text-center mt-4">Aún no hay mensajes</p>
            )}
          </div>

          {/* Input */}
          <div className="p-4 border-t border-gray-300 flex bg-white">
            <input
              type="text"
              placeholder="Escribe un mensaje..."
              className="flex-1 p-3 border border-gray-300 rounded-l-xl focus:outline-none focus:ring-2 focus:ring-blue-400"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSendMessage()}
            />
            <button
              className="bg-blue-500 text-white px-6 rounded-r-xl hover:bg-blue-600 transition"
              onClick={handleSendMessage}
            >
              Enviar
            </button>
          </div>
        </>
      ) : (
        <div className="flex-1 flex items-center justify-center text-gray-500 text-lg">
          Selecciona una conversación
        </div>
      )}
    </div>
  </div>
);

}
