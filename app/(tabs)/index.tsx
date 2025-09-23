import { FlashCard } from "@/components/flashcard";
import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import {
  FlashCardData,
  getFlashCardData,
  shuffleFlashCards,
} from "@/utils/csv-parser";
import React, { useState } from "react";
import { SafeAreaView, StyleSheet, TouchableOpacity, View } from "react-native";

export default function HomeScreen() {
  const [cards, setCards] = useState<FlashCardData[]>(getFlashCardData());
  const [currentCardIndex, setCurrentCardIndex] = useState(0);
  const [resetFlipTrigger, setResetFlipTrigger] = useState(0);

  const handleNext = () => {
    if (currentCardIndex < cards.length - 1) {
      setCurrentCardIndex(currentCardIndex + 1);
      setResetFlipTrigger((prev) => prev + 1); // Trigger reset to question side
    }
  };

  const handlePrevious = () => {
    if (currentCardIndex > 0) {
      setCurrentCardIndex(currentCardIndex - 1);
      setResetFlipTrigger((prev) => prev + 1); // Trigger reset to question side
    }
  };

  const handleShuffle = () => {
    const shuffledCards = shuffleFlashCards(cards);
    setCards(shuffledCards);
    setCurrentCardIndex(0); // Reset to first card
    setResetFlipTrigger((prev) => prev + 1); // Reset to question side
  };

  const currentCard = cards[currentCardIndex];

  return (
    <SafeAreaView style={styles.container}>
      <ThemedView style={styles.header}>
        <ThemedText type="title">Flash Cards</ThemedText>
        <View style={styles.headerInfo}>
          <ThemedText style={styles.counter}>
            {currentCardIndex + 1} of {cards.length}
          </ThemedText>
          <TouchableOpacity
            style={styles.shuffleButton}
            onPress={handleShuffle}
          >
            <ThemedText style={styles.shuffleButtonText}>🔀 Shuffle</ThemedText>
          </TouchableOpacity>
        </View>
      </ThemedView>

      <View style={styles.cardContainer}>
        {currentCard && (
          <FlashCard
            question={currentCard.question}
            answer={currentCard.answer}
            resetFlip={resetFlipTrigger}
          />
        )}
      </View>

      <ThemedView style={styles.controls}>
        <TouchableOpacity
          style={[
            styles.button,
            currentCardIndex === 0 && styles.buttonDisabled,
          ]}
          onPress={handlePrevious}
          disabled={currentCardIndex === 0}
        >
          <ThemedText
            style={[
              styles.buttonText,
              currentCardIndex === 0 && styles.buttonTextDisabled,
            ]}
          >
            Previous
          </ThemedText>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.button,
            currentCardIndex === cards.length - 1 && styles.buttonDisabled,
          ]}
          onPress={handleNext}
          disabled={currentCardIndex === cards.length - 1}
        >
          <ThemedText
            style={[
              styles.buttonText,
              currentCardIndex === cards.length - 1 &&
                styles.buttonTextDisabled,
            ]}
          >
            Next
          </ThemedText>
        </TouchableOpacity>
      </ThemedView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    padding: 20,
    alignItems: "center",
    borderBottomWidth: 1,
    borderBottomColor: "#e0e0e0",
  },
  headerInfo: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    width: "100%",
    marginTop: 10,
  },
  counter: {
    fontSize: 16,
    opacity: 0.7,
  },
  shuffleButton: {
    backgroundColor: "#34C759",
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 15,
  },
  shuffleButtonText: {
    color: "white",
    fontSize: 14,
    fontWeight: "600",
  },
  cardContainer: {
    flex: 1,
    justifyContent: "center",
    paddingHorizontal: 20,
  },
  controls: {
    flexDirection: "row",
    justifyContent: "space-between",
    padding: 20,
    paddingBottom: 40,
  },
  button: {
    backgroundColor: "#007AFF",
    paddingHorizontal: 40,
    paddingVertical: 60,
    borderRadius: 50,
    minWidth: 140,
    minHeight: 160,
    alignItems: "center",
    justifyContent: "center",
  },
  buttonDisabled: {
    backgroundColor: "#e0e0e0",
  },
  buttonText: {
    color: "white",
    fontSize: 18,
    fontWeight: "600",
  },
  buttonTextDisabled: {
    color: "#999",
  },
});
