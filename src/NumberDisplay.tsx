import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { useSortedNumbers } from "./hooks/useSortedNumbers";

export interface NumberDisplayProps {
  totalNumbers: number;
  maxValue: number;
}

export const NumberDisplay: React.FC<NumberDisplayProps> = ({
  totalNumbers,
  maxValue,
}) => {
  const frame = useCurrentFrame();
  const { width, height, fps } = useVideoConfig();

  const sortedNumbers = useSortedNumbers({ totalNumbers, maxValue });

  // Calculate which number to display based on current frame
  // Each second (30 frames) shows one number
  const numberIndex = Math.floor(frame / fps);
  const currentNumber = sortedNumbers[numberIndex] || sortedNumbers[sortedNumbers.length - 1];

  return (
    <div
      style={{
        backgroundColor: "#000000",
        width,
        height,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontFamily: "Arial, sans-serif",
        color: "#ffffff",
      }}
    >
      <div
        style={{
          fontSize: Math.min(width * 0.3, height * 0.4),
          fontWeight: "bold",
          textAlign: "center",
          textShadow: "0 0 20px rgba(255, 255, 255, 0.3)",
        }}
      >
        {currentNumber}
      </div>
    </div>
  );
};