"use client";

import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#121213] text-white flex flex-col items-center justify-center px-6">

      {/* Title */}
      <h1 className="text-3xl sm:text-4xl font-bold mb-2 tracking-wide text-center">
        Herroo, I made some games for you.
      </h1>

      <p className="text-gray-400 text-center mb-10 max-w-sm">
      </p>

      {/* Game Cards */}
      <div className="grid gap-6 w-full max-w-sm">

        {/* Zybook */}
        <Link href="/games/ziebook">
          <div
            className="
              group cursor-pointer
              border border-[#3a3a3c]
              rounded-2xl
              p-6
              bg-[#1a1a1b]
              hover:bg-[#222]
              transition-all duration-200
              hover:scale-[1.02]
              hover:shadow-lg hover:shadow-black/40
            "
          >
            <h2 className="text-xl font-bold mb-2">
              Hmmm
            </h2>
            <p className="text-sm text-gray-400 group-hover:text-gray-300">
              I'm sorry for this hehe
            </p>
          </div>
        </Link>

        {/* Wordle */}
        <Link href="/games/wordle">
          <div
            className="
              group cursor-pointer
              border border-[#3a3a3c]
              rounded-2xl
              p-6
              bg-[#1a1a1b]
              hover:bg-[#222]
              transition-all duration-200
              hover:scale-[1.02]
              hover:shadow-lg hover:shadow-black/40
            "
          >
            <h2 className="text-xl font-bold mb-2">
              Humm
            </h2>
            <p className="text-sm text-gray-400 group-hover:text-gray-300">
              This is fun
            </p>
          </div>
        </Link>

      </div>

      {/* Footer */}
      <p className="mt-12 text-xs text-gray-500 italic text-center max-w-xs leading-relaxed">
        If i were to live in a soul of a man, i would choose the one who's heart belongs to one. 
      </p>
    </div>
  );
}
