import React from "react";

const Cell = ({
  cell,
  onClick,
  isSelected,
  glossAnimation,
  cellSize,
  isCompleted,
}) => {
  const handleClick = () => {
    if (cell.isClue) return;
    onClick();
  };

  const size = cellSize || 36;

  return (
    <div
      onClick={handleClick}
      className={`cell border border-gray-300 flex items-center justify-center relative transition-all duration-200 hover:transform hover:scale-105 hover:shadow-lg hover:z-10
        ${cell.isClue ? "cursor-default" : "cursor-pointer"}
        ${
          isCompleted
            ? "bg-blue-700"
            : cell.isInfluencer || cell.isHole
            ? "bg-gray-500"
            : "bg-white"
        }
        ${isSelected ? "ring-4 ring-blue-600" : ""}
        ${glossAnimation ? "animate-gloss" : ""}
      `}
      style={{ width: size, height: size, minWidth: size, minHeight: size }}
    >
      {cell.color && (
        <span
          className={`font-bold text-shadow-sm pointer-events-none ${
            isCompleted ? "text-white" : "text-gray-800"
          }`}
          style={{ fontSize: Math.round(size * 0.6) }}
        >
          {cell.color}
        </span>
      )}
      {cell.isIncorrect && (
        <svg
          className="absolute inset-0 incorrect-x pointer-events-none z-10"
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
        >
          <line
            x1="10"
            y1="10"
            x2="90"
            y2="90"
            stroke="red"
            strokeWidth="10"
            strokeLinecap="round"
          />
          <line
            x1="10"
            y1="90"
            x2="90"
            y2="10"
            stroke="red"
            strokeWidth="10"
            strokeLinecap="round"
          />
        </svg>
      )}
    </div>
  );
};

export default Cell;
