import { StatusBar } from 'expo-status-bar';
import { useEffect, useState } from 'react';
import { Text, useColorScheme } from 'react-native';

import { Screen, colors } from '@monarflow/ui';

import { debugToolsEnabled } from './src/config/env';
import { DebugTools } from './src/dev/DebugTools';
import { trackAppOpened } from './src/monitoring/analytics';
import { Sentry, initSentry } from './src/monitoring/sentry';

initSentry();

function App() {
  const scheme = useColorScheme() === 'dark' ? 'dark' : 'light';
  const [debugOpen, setDebugOpen] = useState(false);

  useEffect(() => {
    trackAppOpened();
  }, []);

  return (
    <Screen
      title="MonarFlow Planner"
      testID="home-screen"
      onTitleLongPress={debugToolsEnabled ? () => setDebugOpen(true) : undefined}
    >
      <Text testID="home-subtitle" style={{ color: colors[scheme].textMuted, textAlign: 'center' }}>
        Your income, debts and savings plan will live here.
      </Text>
      <DebugTools visible={debugOpen} onClose={() => setDebugOpen(false)} />
      <StatusBar style="auto" />
    </Screen>
  );
}

export default Sentry.wrap(App);
