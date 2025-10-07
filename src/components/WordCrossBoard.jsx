import React from "react";
import ColorBoard from "./ColorBoard";

const WordCrossBoard = ({
  board,
  onCellClick,
  selectedCell,
  lightAnimation,
  cellSize,
  completedWords,
  rowSums = [],
  colSums = [],
}) => {
  if (!board || board.length === 0) {
    return <div>Loading board...</div>;
  }

  console.log("WordCrossBoard received rowSums:", rowSums);
  console.log("WordCrossBoard received colSums:", colSums);

  const gridSize = board.length;
  const sumHintSize = 40; // Size for sum hint boxes
  const gap = 4; // Gap between cells

  return (
    <div className="relative">
      {/* Top row sums */}
      <div
        className="absolute flex"
        style={{
          top: -sumHintSize - gap,
          left: sumHintSize + gap,
          gap: gap,
        }}
      >
        {colSums.map((sum, index) => (
          <div
            key={`col-sum-${index}`}
            className="flex items-center justify-center bg-gray-800 text-white font-bold border border-gray-600"
            style={{
              width: cellSize,
              height: sumHintSize,
            }}
          >
            {sum || ""}
          </div>
        ))}
      </div>

      {/* Left column sums */}
      <div
        className="absolute flex flex-col"
        style={{
          top: 0,
          left: -sumHintSize - gap,
          gap: gap,
        }}
      >
        {rowSums.map((sum, index) => (
          <div
            key={`row-sum-${index}`}
            className="flex items-center justify-center bg-gray-800 text-white font-bold border border-gray-600"
            style={{
              width: sumHintSize,
              height: cellSize,
            }}
          >
            {sum || ""}
          </div>
        ))}
      </div>

      {/* Main grid with shadow */}
      <div
        style={{
          marginTop: sumHintSize + gap,
          marginLeft: sumHintSize + gap,
        }}
      >
        <ColorBoard
          board={board}
          onCellClick={onCellClick}
          selectedCell={selectedCell}
          lightAnimation={lightAnimation}
          cellSize={cellSize}
          completedWords={completedWords}
        />
      </div>
    </div>
  );
};

export default WordCrossBoard;
