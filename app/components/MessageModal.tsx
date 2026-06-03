"use client";

export default function MessageModal({
  message,
  close,
}: {
  message: string;
  close: () => void;
}) {
  return (
    <div
      className="
      fixed
      inset-0
      bg-black/50
      flex
      items-center
      justify-center
      "
    >
      <div className="bg-white p-8 rounded-3xl max-w-lg">

        <h2 className="text-3xl font-black">
          Capsule Opened
        </h2>

        <p className="mt-4 text-xl">
          {message}
        </p>

        <button
          onClick={close}
          className="mt-6 px-6 py-3 border rounded-xl"
        >
          Close
        </button>

      </div>
    </div>
  );
}