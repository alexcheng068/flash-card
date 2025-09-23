const { getDefaultConfig } = require("expo/metro-config");

const config = getDefaultConfig(__dirname);

// Standard expo configuration - no special CSV handling needed
module.exports = config;
