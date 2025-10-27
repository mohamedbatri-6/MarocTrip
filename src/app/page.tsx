"use client";

import { useState } from "react";

type ChatMessage = {
  role: "user" | "assistant";
  content: string;
  time: string;
};

export default function ChatPage() {
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: "assistant",
      content:
        "Salut 👋 Je suis MarocTrips. Dis-moi ce que tu cherches : nuit dans le désert, quad, transfert aéroport, riad... Dis aussi la ville et le nombre de personnes.",
      time: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
    },
  ]);
  const [loading, setLoading] = useState(false);

  async function handleSend() {
    if (!input.trim() || loading) return;

    const userMsg: ChatMessage = {
      role: "user",
      content: input.trim(),
      time: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
    };

    // Ajoute le message utilisateur
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setLoading(true);

    try {
      // TODO backend plus tard:
      // const res = await fetch("http://localhost:4000/assistant", {...})
      // const data = await res.json()

      const assistantMsg: ChatMessage = {
        role: "assistant",
        content:
          "Merci pour ta demande  ! Nous avons des options possibles pour ça. Tu veux que je te détaille le programme, le prix, et ce qui est inclus ?",
        time: new Date().toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        }),
      };

      setTimeout(() => {
        setMessages((prev) => [...prev, assistantMsg]);
        setLoading(false);
      }, 800);
    } catch (err) {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100 py-6 px-4">
      <div className="w-full max-w-4xl bg-white rounded-2xl shadow-lg overflow-hidden flex flex-col border border-gray-200">

        {/* HEADER BRAND */}
        <header className="flex items-start justify-between p-4 bg-white border-b border-gray-200">
          {/* Bloc gauche : logo + textes */}
          <div className="flex items-start gap-3">
            {/* Logo rond */}
            <div className="w-10 h-10 rounded-full bg-gradient-to-r from-pink-500 via-purple-600 to-blue-600 flex items-center justify-center text-white text-xs font-semibold shadow">
              MT
            </div>

            {/* Texte marque */}
            <div className="flex flex-col">
              <div className="flex items-center gap-2">
                <span className="text-sm font-semibold bg-gradient-to-r from-pink-500 via-purple-600 to-blue-600 bg-clip-text text-transparent">
                  MarocTrips
                </span>
                <span className="text-[10px] px-2 py-[2px] rounded-full bg-gray-100 border border-gray-300 text-gray-500 font-medium leading-none">
                  
                </span>
              </div>

              <span className="text-[11px] text-gray-500 leading-snug">
                Excursions désert · Transferts privés · Riads partenaires
              </span>
            </div>
          </div>
        </header>

        {/* CHAT AREA */}
        <div className="flex-1 overflow-y-auto p-6 space-y-8 bg-white">
          {messages.map((msg, i) => (
            <div
              key={i}
              className={`flex items-end ${
                msg.role === "user" ? "justify-end" : "justify-start"
              }`}
            >
              {/* avatar assistant côté gauche */}
              {msg.role === "assistant" && (
                <div className="w-9 h-9 rounded-full bg-gradient-to-r from-pink-500 via-purple-600 to-blue-600 text-white flex items-center justify-center text-[10px] font-semibold mr-3 shadow">
                  MT
                </div>
              )}

              {/* bubble + time */}
              <div className="max-w-[70%]">
                <div
                  className={`px-4 py-2 rounded-xl shadow-md text-sm leading-relaxed ${
                    msg.role === "user"
                      ? "bg-gradient-to-r from-pink-500 via-purple-600 to-blue-600 text-white rounded-br-none"
                      : "bg-gray-100 text-gray-700 rounded-bl-none border border-gray-200"
                  }`}
                >
                  {msg.content}
                </div>

                <div
                  className={`text-[11px] mt-2 text-gray-400 ${
                    msg.role === "user"
                      ? "text-right pr-1"
                      : "text-left pl-1"
                  }`}
                >
                  {msg.time}
                </div>
              </div>

              {/* avatar user côté droit */}
              {msg.role === "user" && (
                <div className="w-9 h-9 rounded-full bg-gray-200 text-gray-600 flex items-center justify-center text-[10px] font-semibold ml-3 shadow">
                  YOU
                </div>
              )}
            </div>
          ))}

          {loading && (
            <div className="flex items-end justify-start">
              <div className="w-9 h-9 rounded-full bg-gradient-to-r from-pink-500 via-purple-600 to-blue-600 text-white flex items-center justify-center text-[10px] font-semibold mr-3 shadow">
                MT
              </div>
              <div className="bg-gray-100 text-gray-500 px-4 py-2 rounded-xl shadow-md text-sm italic border border-gray-200 rounded-bl-none">
                ...je prépare une offre pour toi
              </div>
            </div>
          )}
        </div>

        {/* INPUT BAR */}
        <footer className="border-t border-gray-200 bg-gray-50 p-4 flex items-center gap-3">
          <input
            type="text"
            placeholder="Décris ton besoin. Exemple: 'On est 2, on veut 1 nuit désert depuis Marrakech samedi matin'"
            className="flex-1 rounded-full border border-gray-300 bg-white px-4 py-2 text-sm text-gray-700 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                e.preventDefault();
                handleSend();
              }
            }}
          />

          <button
            onClick={handleSend}
            disabled={loading || input.trim() === ""}
            className="bg-gradient-to-r from-pink-500 via-purple-600 to-blue-600 text-white px-4 py-2 rounded-full shadow hover:opacity-90 disabled:opacity-50 transition text-sm"
          >
            ➤
          </button>
        </footer>
      </div>
    </div>
  );
}
