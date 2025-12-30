"use client";

import { useState, useRef } from "react";
import Link from "next/link";

export default function ZieBook() {
  const EXPECTED_OUTPUT = Array(5).fill("Kinz").join("\n");

  const [studentCode, setStudentCode] = useState("");
  const [output, setOutput] = useState("");
  const [correct, setCorrect] = useState(false);
  const [shake, setShake] = useState(false);

  const bottomRef = useRef(null);

  const runCheck = () => {
    const normalized = studentCode.replace(/\s+/g, "").toLowerCase();

    if (
      normalized.includes("printf(") &&
      normalized.includes("mymine[i]")
    ) {
      setCorrect(true);
      setOutput(EXPECTED_OUTPUT);
    } else {
      setCorrect(false);
      setOutput("Program did not produce the expected output.");

      setShake(true);
      setTimeout(() => setShake(false), 400);
    }

    setTimeout(() => {
      bottomRef.current?.scrollIntoView({ behavior: "smooth" });
    }, 100);
  };

  return (
    <>
      {/* zyBooks View-Only Navbar */}
      <div className="w-full bg-white border-b border-[#d1d1d1] text-[13px] font-sans">
        <div className="max-w-[1200px] mx-auto px-4 py-2 md:h-[48px] flex flex-col md:flex-row md:items-center md:justify-between gap-2">
          <div className="flex items-center gap-4 text-[#374151]">
            <div className="text-[#e96b1f] font-bold text-[26px] md:text-[30px]">
              ZieBook?
            </div>

            <div className="hidden md:flex items-center gap-1 text-[15px] text-[#6b7280]">
              <span>My library</span>
              <span>{">"}</span>
              <span>Chapter 4: Loops</span>
              <span>{">"}</span>
              <span className="text-[#111827] font-medium">
                CH4 LAB: Print array values
              </span>
            </div>
          </div>

          <div className="flex items-center gap-4 text-[15px] text-[#6b7280]">
            <span className="hidden md:inline">What's new</span>
            <span className="hidden md:inline">Adopt a Ziebook</span>
            <span className="hidden md:inline">Help/FAQ</span>

            <div className="flex items-center gap-1 text-[#111827]">
              <div className="w-6 h-6 rounded-full bg-[#e5e7eb] flex items-center justify-center text-[11px] font-semibold">
                KZ
              </div>
              <span>kinzers</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="min-h-screen bg-[#f2f2f2] flex justify-center py-4 md:py-6 font-sans">
        <div className="w-full max-w-[980px] bg-white border border-[#d1d1d1]">

          {/* SUCCESS BANNER */}
          {correct && (
            <div className="bg-[#e6f4ea] border-b border-[#a7d7b8] px-6 py-3 text-[14px] text-[#166534]">
              ✓ Passed — All tests passed successfully.
            </div>
          )}

          {/* Header */}
          <div className="border-b px-4 md:px-6 py-3">
            <h1 className="text-[18px] font-semibold text-[#111827]">
              Chapter 4: Loops
            </h1>
          </div>

          {/* Activity */}
          <div className="px-4 md:px-6 py-3 border-b bg-[#fafafa]">
            <h2 className="font-semibold text-[15px] text-[#111827]">
              CH4 LAB: Print array values
            </h2>
          </div>

          {/* Instruction Panel */}
          <div className="px-4 md:px-6 py-4 border-b">
            <div className="bg-[#e8f0f8] border border-[#c7d7ea] p-4 text-[14px] text-[#111827] leading-[1.6]">
              <p className="mb-2">
                Write a <b>for loop</b> that outputs each element of the array
                <b> myMine</b>.
              </p>
              <p>
                Print one array element per line using
                <code className="bg-white px-1 py-[1px] border border-gray-300 rounded mx-1">
                  printf
                </code>.
              </p>
            </div>
          </div>

          {/* Code Editor */}
          <div className="px-4 md:px-6 py-4">
            <div
              className={`border border-[#d1d1d1] bg-white font-mono text-[14px] overflow-x-auto ${
                shake ? "animate-shake border-red-400" : ""
              }`}
            >
              <div className="grid grid-cols-[48px_1fr] min-w-[600px]">
                {/* Line Numbers */}
                <div className="bg-[#f5f5f5] border-r border-[#d1d1d1] text-right pr-2 text-[#6b7280] select-none">
                  {Array.from({ length: 14 }).map((_, i) => (
                    <div key={i} className="h-[22px] leading-[22px]">
                      {i + 1}
                    </div>
                  ))}
                </div>

                {/* Code */}
                <div className="px-3 py-1 text-[#111827]">
                  <div className="h-[22px] leading-[22px] text-[#1f4fd8]">
                    #include &lt;stdio.h&gt;
                  </div>
                  <div className="h-[22px] leading-[22px] text-[#0f766e]">
                    int main() {"{"}
                  </div>

                  <div className="h-[22px] leading-[22px] pl-4">
                    char myMine[5][10] = {"{"}
                  </div>
                  <div className="h-[22px] leading-[22px] pl-8">
                    /* Array content is secret */
                  </div>
                  <div className="h-[22px] leading-[22px] pl-4">{"};"}</div>

                  <div className="h-[22px] leading-[22px] pl-4">
                    for (int i = 0; i &lt; n; i++) {"{"}
                  </div>

                  <textarea
                    rows={2}
                    spellCheck={false}
                    className="w-full ml-8 resize-none outline-none font-mono text-[14px] leading-[22px]"
                    placeholder="printf(myMine[i]);"
                    value={studentCode}
                    onChange={(e) => setStudentCode(e.target.value)}
                  />

                  <div className="h-[22px] leading-[22px] pl-4">{"}"}</div>
                  <div className="h-[22px] leading-[22px]">{"}"}</div>
                </div>
              </div>
            </div>
          </div>

          {/* Buttons */}
          <div className="px-4 md:px-6 pb-4 flex items-center gap-3">
            <button
              onClick={runCheck}
              className="bg-[#e96b1f] text-white px-5 py-[6px] text-[13px] hover:bg-[#cf5e1c]"
            >
              Check
            </button>

            {correct && (
              <Link href="/">
                <button className="border border-[#d1d1d1] bg-white text-[#374151] px-4 py-[6px] text-[13px] hover:bg-[#f3f3f3]">
                  ← Back to menu
                </button>
              </Link>
            )}
          </div>

          {/* Output */}
          <div ref={bottomRef} className="px-4 md:px-6 pb-6">
            <p className="text-[13px] text-[#111827] font-semibold mb-2">
              Your output
            </p>
            <pre className="bg-[#f3f3f3] p-3 text-[13px] min-h-[120px] whitespace-pre">
              <span
                className={
                  correct
                    ? "bg-[#f5b041] text-[#111827] px-1"
                    : "text-[#111827]"
                }
              >
                {output}
              </span>
            </pre>
          </div>

          {correct && (
            <div className="px-4 md:px-6 pb-4">
              <p className="text-[13px] text-[#0f766e] italic">
                SEE YOU JAGO ALGO WOII, Anyways even if u loop the myMine infinitely it'll still be you :p
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Shake Animation */}
      <style jsx>{`
        @keyframes shake {
          0% { transform: translateX(0); }
          20% { transform: translateX(-6px); }
          40% { transform: translateX(6px); }
          60% { transform: translateX(-4px); }
          80% { transform: translateX(4px); }
          100% { transform: translateX(0); }
        }
        .animate-shake {
          animation: shake 0.4s ease-in-out;
        }
      `}</style>
    </>
  );
}
