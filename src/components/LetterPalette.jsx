import React from "react";

const LetterPalette = ({ onLetterClick }) => {
  // Letters that spell out numbers 1-10: ONE, TWO, THREE, FOUR, FIVE, SIX, SEVEN, EIGHT, NINE, TEN
  // In alphabetical order: E, E, E, F, G, H, I, N, N, O, R, S, T, T, U, V, W, X
  // Unique letters: E, F, G, H, I, N, O, R, S, T, U, V, W, X (14 letters)
  const letters = [
    "E",
    "F",
    "G",
    "H",
    "I",
    "N",
    "O",
    "R",
    "S",
    "T",
    "U",
    "V",
    "W",
    "X",
  ];

  return (
    <div
      className="grid gap-1 justify-center mx-auto"
      style={{
        gridTemplateColumns: `repeat(7, 36px)`,
        gridTemplateRows: `repeat(2, 36px)`,
        maxWidth: `${7 * 36 + 6 * 4}px`, // 7 buttons * 36px + 6 gaps * 4px
      }}
    >
      {letters.map((letter) => (
        <button
          key={letter}
          onClick={() => {
            console.log("Letter button clicked, applying letter:", letter);
            onLetterClick(letter);
          }}
          className="w-[min(8vw,36px)] h-[min(8vw,36px)] sm:w-8 sm:h-8 rounded-full flex-shrink-0 p-0 flex items-center justify-center
            bg-blue-700 border border-black thin-white-ring ring-offset-2 hover:bg-blue-600 transition-colors"
        >
          <span className="font-bold pointer-events-none text-[14px] flex items-center justify-center text-shadow-sm text-white">
            {letter}
          </span>
        </button>
      ))}
    </div>
  );
};

export default LetterPalette;
