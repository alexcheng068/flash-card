#!/usr/bin/env node

// Script to sync flashcards.csv to assets/flashcards.js
// Run: node scripts/sync-csv.js

const fs = require("fs");
const path = require("path");

const csvPath = path.join(__dirname, "..", "flashcards.csv");
const jsPath = path.join(__dirname, "..", "assets", "flashcards.js");

try {
  // Read the CSV content
  const csvContent = fs.readFileSync(csvPath, "utf8").trim();

  // Generate the JS file content
  const jsContent = `// Flash card data in CSV format
// This file contains the actual CSV content as a string for reliable bundling in React Native
export const csvData = \`${csvContent}\`;`;

  // Write to the JS file
  fs.writeFileSync(jsPath, jsContent);

  console.log("✅ Successfully synced flashcards.csv to assets/flashcards.js");
  console.log(`📊 ${csvContent.split("\n").length} flash cards loaded`);
} catch (error) {
  console.error("❌ Error syncing CSV:", error.message);
  process.exit(1);
}
