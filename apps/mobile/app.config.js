// Dynamic Expo config on top of app.json.
//
// Sentry source-map upload needs Sentry credentials at build time. Until a
// SENTRY_AUTH_TOKEN is set (EAS secret), skip the upload so release builds
// still succeed; crash reporting is off anyway without a DSN. Once the token
// is added in EAS, builds upload source maps automatically. (MFA-69 / SCRUM-74)
const SENTRY_PLUGIN = '@sentry/react-native/expo';

module.exports = ({ config }) => {
  const uploadSourceMaps = Boolean(process.env.SENTRY_AUTH_TOKEN);

  return {
    ...config,
    plugins: (config.plugins ?? []).map((plugin) =>
      Array.isArray(plugin) && plugin[0] === SENTRY_PLUGIN
        ? [plugin[0], { ...plugin[1], disableAutoUpload: !uploadSourceMaps }]
        : plugin,
    ),
  };
};
