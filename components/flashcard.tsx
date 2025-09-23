import React, { useEffect, useState } from "react";
import { StyleSheet, TouchableOpacity, View } from "react-native";
import { ThemedText } from "./themed-text";
import { ThemedView } from "./themed-view";

interface FlashCardProps {
  question: string;
  answer: string;
  resetFlip?: number; // New prop to trigger reset to question side (changes when reset needed)
}

export function FlashCard({ question, answer, resetFlip }: FlashCardProps) {
  const [isFlipped, setIsFlipped] = useState(false);

  // Reset to question side when resetFlip changes
  useEffect(() => {
    if (resetFlip !== undefined) {
      setIsFlipped(false);
    }
  }, [resetFlip]);

  const handleCardPress = () => {
    setIsFlipped(!isFlipped);
  };

  return (
    <TouchableOpacity onPress={handleCardPress} style={styles.cardContainer}>
      <ThemedView style={styles.card}>
        <View style={styles.cardContent}>
          <ThemedText style={styles.label}>
            {isFlipped ? "Answer:" : "Question:"}
          </ThemedText>
          <ThemedText style={styles.text}>
            {isFlipped ? answer : question}
          </ThemedText>
          <ThemedText style={styles.instruction}>
            {isFlipped ? "Tap to see question" : "Tap to reveal answer"}
          </ThemedText>
        </View>
      </ThemedView>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  cardContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 20,
  },
  card: {
    width: "100%",
    minHeight: 200,
    borderRadius: 15,
    borderWidth: 2,
    borderColor: "#e0e0e0",
    elevation: 5,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  cardContent: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 30,
  },
  label: {
    fontSize: 16,
    opacity: 0.7,
    marginBottom: 15,
  },
  text: {
    fontSize: 24,
    textAlign: "center",
    fontWeight: "500",
    marginBottom: 20,
    lineHeight: 32,
  },
  instruction: {
    fontSize: 14,
    opacity: 0.5,
    textAlign: "center",
  },
});
