import { useMemo } from "react";

interface UseSortedNumbersProps {
  totalNumbers: number;
  maxValue: number;
}

export const useSortedNumbers = ({
  totalNumbers,
  maxValue,
}: UseSortedNumbersProps) => {
  return useMemo(() => {
    const numbers = new Set<number>();
    
    // Generate sparse random numbers
    while (numbers.size < totalNumbers) {
      const randomNum = Math.floor(Math.random() * maxValue) + 1;
      numbers.add(randomNum);
    }
    
    // Convert to array and sort
    return Array.from(numbers).sort((a, b) => a - b);
  }, [totalNumbers, maxValue]);
};