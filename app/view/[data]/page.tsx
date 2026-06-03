"use client";

import { useParams } from "next/navigation";
import { useState } from "react";

import GachaMachine from "@/app/components/GachaMachine";
import MessageModal from "@/app/components/MessageModal";

type DecodedData = {
  title: string;
  messages: string[];
};

export default function ViewPage() {
  const params = useParams();

  const encoded = params.data as string;

  let decoded: DecodedData;

  try {
    decoded = JSON.parse(
      atob(decodeURIComponent(encoded))
    ) as DecodedData;
  } catch {
    return <div>Invalid link</div>;
  }

  const [message, setMessage] = useState<string | null>(null);

  function draw() {
    const random =
      decoded.messages[
        Math.floor(Math.random() * decoded.messages.length)
      ];

    setMessage(random);
  }

  return (
    <main className="min-h-screen bg-[#dceaf0] p-10">
      <h1 className="text-5xl font-black text-center mb-10">
        {decoded.title}
      </h1>

      <GachaMachine onDraw={draw} />

      {message && (
        <MessageModal
          message={message}
          close={() => setMessage(null)}
        />
      )}
    </main>
  );
}