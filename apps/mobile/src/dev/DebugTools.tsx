import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { colors, minTouchTarget, spacing } from '@monarflow/ui';

import { debugToolsEnabled, env } from '../config/env';

export const TEST_CRASH_MESSAGE = 'MonarFlow test crash (debug tools)';

type DebugToolsProps = {
  visible: boolean;
  onClose: () => void;
};

/**
 * Hidden debug panel (long-press the app title for 2 seconds). Not available
 * in production builds. "Test crash" throws an unhandled error so Sentry's
 * crash reporting and source maps can be checked.
 */
export function DebugTools({ visible, onClose }: DebugToolsProps) {
  const [crash, setCrash] = useState(false);
  if (crash) throw new Error(TEST_CRASH_MESSAGE);
  if (!debugToolsEnabled || !visible) return null;

  return (
    <View testID="debug-tools" style={styles.panel}>
      <Text style={styles.heading}>Debug tools ({env.appEnv})</Text>
      <Pressable
        testID="debug-test-crash"
        accessibilityRole="button"
        onPress={() => setCrash(true)}
        style={[styles.button, { backgroundColor: colors.light.danger }]}
      >
        <Text style={styles.buttonText}>Test crash</Text>
      </Pressable>
      <Pressable
        testID="debug-close"
        accessibilityRole="button"
        onPress={onClose}
        style={[styles.button, { backgroundColor: colors.light.textMuted }]}
      >
        <Text style={styles.buttonText}>Close</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  panel: { marginTop: spacing.xl, gap: spacing.sm, alignItems: 'stretch', minWidth: 220 },
  heading: { textAlign: 'center', fontWeight: '600', color: colors.light.textMuted },
  button: {
    minHeight: minTouchTarget,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing.md,
  },
  buttonText: { color: '#FFFFFF', fontWeight: '600' },
});
