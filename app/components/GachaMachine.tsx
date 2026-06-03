"use client";

import { motion } from "framer-motion";

export default function GachaMachine({
  onDraw,
}: {
  onDraw: () => void;
}) {
  return (
    <div className="w-[420px] mx-auto">

      <div
        className="
        h-[300px]
        bg-white
        rounded-t-[40px]
        border-[8px]
        border-black
        flex
        items-center
        justify-center
      "
      >
        <h2 className="text-orange-500 text-5xl font-black text-center">
          OPEN
          <br />
          WHEN
          <br />
          READY
        </h2>
      </div>

      <div
        className="
        h-[280px]
        bg-gray-100
        border-[8px]
        border-black
        border-t-0
        relative
      "
      >

        <motion.button
          whileTap={{
            rotate: 180,
          }}
          transition={{
            duration: 0.5,
          }}
          onClick={onDraw}
          className="
          w-36
          h-36
          rounded-full
          border-[10px]
          border-blue-500
          bg-white
          absolute
          left-1/2
          bottom-8
          -translate-x-1/2
          "
        />

      </div>

    </div>
  );
}