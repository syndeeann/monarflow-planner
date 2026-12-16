// Metro config: Expo defaults plus Sentry's serializer, which adds Debug IDs
// so crash stack traces map back to the original TypeScript (source maps).
const { getSentryExpoConfig } = require('@sentry/react-native/metro');

module.exports = getSentryExpoConfig(__dirname);
