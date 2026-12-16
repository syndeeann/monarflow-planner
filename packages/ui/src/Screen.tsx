import type { ReactNode } from 'react';
import { StyleSheet, Text, View, useColorScheme } from 'react-native';

import { colors, spacing } from './theme';

type ScreenProps = {
  title: string;
  children?: ReactNode;
  /** Test ID for the screen container; the title gets `${testID}-title`. */
  testID?: string;
};

/** Basic themed screen container with a title, following the system light/dark setting. */
export function Screen({ title, children, testID }: ScreenProps) {
  const scheme = useColorScheme() === 'dark' ? 'dark' : 'light';
  const theme = colors[scheme];

  return (
    <View testID={testID} style={[styles.container, { backgroundColor: theme.background }]}>
      <Text
        accessibilityRole="header"
        testID={testID ? `${testID}-title` : undefined}
        style={[styles.title, { color: theme.text }]}
      >
        {title}
      </Text>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: spacing.lg,
  },
  title: {
    fontSize: 24,
    fontWeight: '600',
    marginBottom: spacing.md,
  },
});
