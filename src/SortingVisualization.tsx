import React, { useMemo } from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";

interface NumberDisplayProps {
  totalNumbers: number;
  maxValue: number;
}

export const SortingVisualization: React.FC<NumberDisplayProps> = ({
  totalNumbers,
  maxValue,
}) => {
  const frame = useCurrentFrame();
  const { width, height, fps } = useVideoConfig();

  // Generate 600 sparse random numbers from 1 to 10000 and sort them
  const sortedNumbers = useMemo(() => {
    const numbers = new Set<number>();
    
    // Generate sparse random numbers
    while (numbers.size < totalNumbers) {
      const randomNum = Math.floor(Math.random() * maxValue) + 1;
      numbers.add(randomNum);
    }
    
    // Convert to array and sort
    return Array.from(numbers).sort((a, b) => a - b);
  }, [totalNumbers, maxValue]);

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