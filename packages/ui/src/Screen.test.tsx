import { render, screen } from '@testing-library/react-native';
import { Text } from 'react-native';

import { Screen } from './Screen';
import { colors, minTouchTarget } from './theme';

describe('Screen', () => {
  it('renders the title as a header and its children', async () => {
    await render(
      <Screen title="Plan" testID="plan">
        <Text>Body</Text>
      </Screen>,
    );

    expect(screen.getByRole('header', { name: 'Plan' })).toBeOnTheScreen();
    expect(screen.getByTestId('plan-title')).toHaveTextContent('Plan');
    expect(screen.getByText('Body')).toBeOnTheScreen();
  });
});

describe('theme', () => {
  it('meets the 44 pt minimum touch target', () => {
    expect(minTouchTarget).toBeGreaterThanOrEqual(44);
  });

  it('defines the same colour keys for light and dark', () => {
    expect(Object.keys(colors.dark).sort()).toEqual(Object.keys(colors.light).sort());
  });
});
