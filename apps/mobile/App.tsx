import { StatusBar } from 'expo-status-bar';
import { Text, useColorScheme } from 'react-native';

import { Screen, colors } from '@monarflow/ui';

export default function App() {
  const scheme = useColorScheme() === 'dark' ? 'dark' : 'light';

  return (
    <Screen title="MonarFlow Planner" testID="home-screen">
      <Text testID="home-subtitle" style={{ color: colors[scheme].textMuted, textAlign: 'center' }}>
        Your income, debts and savings plan will live here.
      </Text>
      <StatusBar style="auto" />
    </Screen>
  );
}
