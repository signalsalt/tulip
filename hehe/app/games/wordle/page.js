"use client";

import { useState } from "react";
import Link from "next/link";

const ANSWER = "CUTIE";
const MAX_GUESSES = 6;

const KEYBOARD = [
  ["Q","W","E","R","T","Y","U","I","O","P"],
  ["A","S","D","F","G","H","J","K","L"],
  ["ENTER","Z","X","C","V","B","N","M","DEL"]
];

export default function WordleCutie() {
  const [guesses, setGuesses] = useState(Array(MAX_GUESSES).fill(""));
  const [evaluations, setEvaluations] = useState(Array(MAX_GUESSES).fill(null));
  const [row, setRow] = useState(0);
  const [current, setCurrent] = useState("");
  const [won, setWon] = useState(false);
  const [lost, setLost] = useState(false);
  const [keyStatus, setKeyStatus] = useState({});

  const evaluateGuess = (guess) => {
    const result = Array(5).fill("absent");
    const answerArr = ANSWER.split("");

    for (let i = 0; i < 5; i++) {
      if (guess[i] === answerArr[i]) {
        result[i] = "correct";
        answerArr[i] = null;
      }
    }

    for (let i = 0; i < 5; i++) {
      if (result[i] === "correct") continue;
      const idx = answerArr.indexOf(guess[i]);
      if (idx !== -1) {
        result[i] = "present";
        answerArr[idx] = null;
      }
    }

    return result;
  };

  const handleKey = (key) => {
    if (won || lost) return;

    if (key === "DEL") {
      setCurrent(c => c.slice(0, -1));
      return;
    }

    if (key === "ENTER") {
      if (current.length !== 5) return;

      const newGuesses = [...guesses];
      const newEvaluations = [...evaluations];
      newGuesses[row] = current;

      const evalResult = evaluateGuess(current);
      newEvaluations[row] = evalResult;

      const newKeyStatus = { ...keyStatus };
      const priority = { correct: 3, present: 2, absent: 1 };

      evalResult.forEach((res, i) => {
        const letter = current[i];
        if (
          !newKeyStatus[letter] ||
          priority[res] > priority[newKeyStatus[letter]]
        ) {
          newKeyStatus[letter] = res;
        }
      });

      setGuesses(newGuesses);
      setEvaluations(newEvaluations);
      setKeyStatus(newKeyStatus);

      if (current === ANSWER) {
        setWon(true);
        return;
      }

      if (row === MAX_GUESSES - 1) {
        setLost(true);
        return;
      }

      setRow(row + 1);
      setCurrent("");
    }

    if (current.length < 5 && key.length === 1) {
      setCurrent(c => c + key);
    }
  };

  const tileBg = (r, c) => {
    const evalRow = evaluations[r];
    if (!evalRow) return "bg-transparent border-[#3a3a3c]";
    if (evalRow[c] === "correct") return "bg-[#538d4e]";
    if (evalRow[c] === "present") return "bg-[#b59f3b]";
    return "bg-[#3a3a3c]";
  };

  const keyClass = (key) => {
    const s = keyStatus[key];
    if (s === "correct") return "bg-[#538d4e]";
    if (s === "present") return "bg-[#b59f3b]";
    if (s === "absent") return "bg-[#3a3a3c]";
    return "bg-[#818384]";
  };

  return (
    <div className="min-h-screen bg-[#121213] text-white flex flex-col items-center">

      {/* Header */}
      <div className="w-full text-center py-3 border-b border-[#3a3a3c]">
        <h1 className="text-[26px] font-bold tracking-widest">Wordle</h1>
      </div>

      {/* Grid */}
      <div className="mt-6 grid gap-[6px]">
        {Array.from({ length: MAX_GUESSES }).map((_, r) => {
          const letters =
            r === row ? current.padEnd(5) : (guesses[r] || "").padEnd(5);

          return (
            <div key={r} className="grid grid-cols-5 gap-[6px]">
              {[...letters].map((l, c) => {
                const flipped = evaluations[r] !== null;
                return (
                  <div key={c} className="w-[56px] h-[56px] sm:w-[60px] sm:h-[60px] perspective">
                    <div
                      className="relative w-full h-full transition-transform duration-500"
                      style={{
                        transform: flipped ? "rotateX(180deg)" : "rotateX(0)",
                        transitionDelay: `${c * 120}ms`,
                        transformStyle: "preserve-3d"
                      }}
                    >
                      <div className="absolute inset-0 flex items-center justify-center border-2 border-[#3a3a3c] text-[32px] font-bold backface-hidden">
                        {l}
                      </div>

                      <div className={`absolute inset-0 flex items-center justify-center text-[32px] font-bold uppercase backface-hidden rotate-x-180 ${tileBg(r,c)}`}>
                        {l}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          );
        })}
      </div>

      {/* Keyboard */}
      <div className="mt-6 w-full max-w-[500px] px-2 space-y-2">
        {KEYBOARD.map((row, i) => (
          <div key={i} className="flex gap-1">
            {row.map((k) => (
              <button
                key={k}
                onClick={() => handleKey(k)}
                className={`${keyClass(k)} ${k === "ENTER" || k === "DEL" ? "flex-[1.5]" : "flex-1"} h-[46px] sm:h-[58px] rounded font-bold text-sm active:scale-95`}
              >
                {k === "DEL" ? "⌫" : k}
              </button>
            ))}
          </div>
        ))}
      </div>

      {/* Win Modal */}
      {won && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center">
          <div className="bg-[#121213] border border-[#3a3a3c] p-6 rounded-lg w-[320px] text-center space-y-4">
            <h2 className="font-bold">YAYYYY</h2>
            <p className="text-sm italic text-gray-300">
              Because ure my <b>cutie</b> igz 🙄
            </p>

            <Link href="/">
              <button className="w-full border border-[#3a3a3c] py-2 text-sm hover:bg-[#1a1a1b]">
                ← Back to menu
              </button>
            </Link>
          </div>
        </div>
      )}

      {/* Lose Modal */}
      {lost && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center">
          <div className="bg-[#121213] border border-[#3a3a3c] p-6 rounded-lg w-[320px] text-center space-y-3">
            <h2 className="font-bold text-red-400">Awww issoke to be a loser</h2>
            <p className="text-sm text-gray-300">
              It's okay the word is <b>CUTIE</b>,
            </p>
            <p className="text-sm italic text-gray-300">
              because ure my cutie :3
            </p>

            <Link href="/">
              <button className="w-full border border-[#3a3a3c] py-2 text-sm hover:bg-[#1a1a1b]">
                ← Back to menu
              </button>
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
