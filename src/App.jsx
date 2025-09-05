import { useState, useEffect, useRef } from "react";
import { io } from "socket.io-client";

export default function App() {
  const [username, setUsername] = useState("");
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([]);
  const [loggedIn, setLoggedIn] = useState(false);

  const socketRef = useRef(null);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    socketRef.current = io("http://localhost:3001");

    socketRef.current.on("receive_message", (data) => {
      setMessages((prev) => [...prev, data]);
    });

    return () => {
      if (socketRef.current) {
        socketRef.current.disconnect();
        socketRef.current = null;
      }
    };
  }, []);

  useEffect(() => {
    // scroll automatico para a ultima mensagem
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages]);

  const joinChat = () => {
    if (username.trim() !== "") {
      setLoggedIn(true);
    }
  };

  const sendMessage = () => {
    if (message.trim() === "") return;

    const payload = { user: username, text: message, ts: Date.now() };
    socketRef.current.emit("send_message", payload);

    setMessage("");
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      sendMessage();
    }
  };

  return (
    <main className="flex items-center justify-center min-h-screen bg-gradient-to-br from-blue-50 to-blue-100 p-4">
      {!loggedIn ? (
        <section className="w-full max-w-md bg-white rounded-2xl shadow-lg p-8">
          <h2 className="text-2xl font-bold text-center mb-6">
            Digite seu nome
          </h2>

          <input
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            placeholder="Seu nome..."
            className="w-full px-4 py-3 text-lg border border-blue-400 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500 mb-4"
            onKeyDown={(e) => e.key === "Enter" && joinChat()}
          />

          <button
            onClick={joinChat}
            className="w-full bg-gradient-to-r from-blue-500 to-blue-600 text-white font-semibold text-lg py-3 rounded-lg shadow-md hover:opacity-90 transition cursor-pointer"
          >
            Entrar
          </button>
        </section>
      ) : (
        <section className="w-full max-w-2xl bg-white rounded-2xl shadow-xl p-6 flex flex-col h-[60vh]">
          <header className="text-center text-2xl font-bold mb-4">
            Chat Geral
          </header>

          <div className="flex-1 border border-gray-200 rounded-lg bg-blue-50 p-4 overflow-y-auto">
            {messages.map((m, i) => (
              <div
                key={i}
                className="mb-2 text-gray-800 text-lg flex flex-col items-start"
              >
                <div className="flex items-center gap-2">
                  <strong className="text-blue-600">{m.user}</strong>
                  <p className="text-xs text-gray-500 mt-1">{new Date(m.ts).toLocaleTimeString([], {hour: "2-digit", minute: "2-digit",})}</p>
                </div>
                <span>{m.text}</span>
              </div>
            ))}
            <div ref={messagesEndRef}></div>
          </div>

          <div className="flex mt-4">
            <input
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Digite uma mensagem..."
              className="flex-1 px-4 py-3 text-lg border border-blue-400 rounded-l-lg focus:outline-none focus:ring-1 focus:ring-blue-500"
            />
            <button
              onClick={sendMessage}
              className="w-32 bg-gradient-to-r from-blue-500 to-blue-600 text-white font-semibold text-lg rounded-r-lg shadow-md hover:opacity-90 transition cursor-pointer"
            >
              Enviar
            </button>
          </div>
        </section>
      )}
    </main>
  );
}