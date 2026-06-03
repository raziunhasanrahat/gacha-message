"use client";

import { useState } from "react";

export default function CreatePage() {
  const [title, setTitle] = useState("");
  const [messages, setMessages] = useState([""]);

  function addMessage() {
    setMessages([...messages, ""]);
  }

  function generateLink() {
    const data = btoa(
      JSON.stringify({
        title,
        messages,
      })
    );

    const url =
      window.location.origin +
      "/view/" +
      encodeURIComponent(data);

    navigator.clipboard.writeText(url);

    alert("Link copied!");
  }

  return (
    <main className="min-h-screen p-10 bg-[#dceaf0]">

      <div className="max-w-3xl mx-auto">

        <h1 className="text-5xl font-black">
          Create Message Machine
        </h1>

        <input
          placeholder="Machine title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="w-full mt-8 p-4 rounded-xl border-4 border-black"
        />

        {messages.map((msg, i) => (
          <textarea
            key={i}
            value={msg}
            onChange={(e) => {
              const copy = [...messages];
              copy[i] = e.target.value;
              setMessages(copy);
            }}
            placeholder="Message"
            className="w-full mt-4 p-4 rounded-xl border-4 border-black"
          />
        ))}

        <button
          onClick={addMessage}
          className="mt-4 px-6 py-3 border-4 border-black rounded-xl"
        >
          Add Message
        </button>

        <button
          onClick={generateLink}
          className="mt-4 ml-4 px-6 py-3 bg-black text-white rounded-xl"
        >
          Generate Link
        </button>

      </div>

    </main>
  );
}