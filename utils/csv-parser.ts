// Load CSV data from assets
import { csvData } from "@/assets/flashcards.js";

export interface FlashCardData {
  question: string;
  answer: string;
  isReversed?: boolean; // true if showing column2 → column1, false if column1 → column2
}

export function parseCSV(csvContent: string): FlashCardData[] {
  const lines = csvContent.trim().split("\n");
  const cards: FlashCardData[] = [];

  for (const line of lines) {
    // Simple CSV parsing - handles basic comma separation
    const columns = line
      .split(",")
      .map((col) => col.trim().replace(/^"|"$/g, ""));

    if (columns.length >= 2 && columns[0] && columns[1]) {
      cards.push({
        question: columns[0],
        answer: columns[1],
        isReversed: false, // Default to normal direction
      });
    }
  }

  return cards;
}

// Fisher-Yates shuffle algorithm to randomize array
function shuffleArray<T>(array: T[]): T[] {
  const shuffled = [...array]; // Create a copy to avoid mutating original
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

// Randomize the direction of flash cards (Korean→English or English→Korean)
function randomizeDirections(cards: FlashCardData[]): FlashCardData[] {
  return cards.map((card) => {
    const shouldReverse = Math.random() < 0.5; // 50% chance to reverse

    if (shouldReverse) {
      return {
        question: card.answer, // Swap: answer becomes question
        answer: card.question, // Swap: question becomes answer
        isReversed: true,
      };
    } else {
      return {
        ...card,
        isReversed: false,
      };
    }
  });
}

// Get flash card data from the actual CSV file (randomized order and direction)
export function getFlashCardData(): FlashCardData[] {
  const cards = parseCSV(csvData);
  const randomizedDirections = randomizeDirections(cards);
  return shuffleArray(randomizedDirections);
}

// Get flash card data in original order (not randomized)
export function getFlashCardDataOrdered(): FlashCardData[] {
  return parseCSV(csvData);
}

// Parse CSV from external file content (for future use)
export function parseCSVFile(fileContent: string): FlashCardData[] {
  return parseCSV(fileContent);
}

// Shuffle existing flash cards array and re-randomize directions
export function shuffleFlashCards(cards: FlashCardData[]): FlashCardData[] {
  // First get the original CSV data to re-randomize directions
  const originalCards = parseCSV(csvData);
  const randomizedDirections = randomizeDirections(originalCards);
  return shuffleArray(randomizedDirections);
}
