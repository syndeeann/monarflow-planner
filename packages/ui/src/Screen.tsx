import type { ReactNode } from 'react';
import { Pressable, StyleSheet, Text, View, useColorScheme } from 'react-native';

import { colors, spacing } from './theme';

type ScreenProps = {
  title: string;
  children?: ReactNode;
  /** Test ID for the screen container; the title gets `${testID}-title`. */
  testID?: string;
  /** Called after the title is held for 2 seconds (used for hidden tools). */
  onTitleLongPress?: () => void;
};

/** Basic themed screen container with a title, following the system light/dark setting. */
export function Screen({ title, children, testID, onTitleLongPress }: ScreenProps) {
  const scheme = useColorScheme() === 'dark' ? 'dark' : 'light';
  const theme = colors[scheme];

  return (
    <View testID={testID} style={[styles.container, { backgroundColor: theme.background }]}>
      <Pressable
        disabled={!onTitleLongPress}
        delayLongPress={2000}
        onLongPress={onTitleLongPress}
        accessible={false}
      >
        <Text
          accessibilityRole="header"
          testID={testID ? `${testID}-title` : undefined}
          style={[styles.title, { color: theme.text }]}
        >
          {title}
        </Text>
      </Pressable>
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
