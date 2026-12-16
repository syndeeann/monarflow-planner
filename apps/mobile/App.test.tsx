import { act, fireEvent, render, screen } from '@testing-library/react-native';

import { Component, type ReactNode } from 'react';

import App from './App';
import { DebugTools, TEST_CRASH_MESSAGE } from './src/dev/DebugTools';

describe('App', () => {
  it('shows the placeholder home screen', async () => {
    await render(<App />);

    expect(screen.getByRole('header', { name: 'MonarFlow Planner' })).toBeOnTheScreen();
    expect(screen.getByTestId('home-subtitle')).toHaveTextContent(
      'Your income, debts and savings plan will live here.',
    );
  });

  it('keeps the debug tools hidden until the title is long-pressed', async () => {
    await render(<App />);
    expect(screen.queryByTestId('debug-tools')).toBeNull();

    await act(async () => {
      fireEvent(screen.getByText('MonarFlow Planner'), 'longPress');
    });

    expect(screen.getByTestId('debug-tools')).toBeOnTheScreen();
    expect(screen.getByTestId('debug-test-crash')).toHaveTextContent('Test crash');
  });

  it('throws a recognisable error from "Test crash"', async () => {
    jest.spyOn(console, 'error').mockImplementation(() => {});
    const caught: Error[] = [];

    class Boundary extends Component<{ children: ReactNode }, { failed: boolean }> {
      override state = { failed: false };
      static getDerivedStateFromError() {
        return { failed: true };
      }
      override componentDidCatch(error: Error) {
        caught.push(error);
      }
      override render() {
        return this.state.failed ? null : this.props.children;
      }
    }

    await render(
      <Boundary>
        <DebugTools visible onClose={() => {}} />
      </Boundary>,
    );
    await act(async () => {
      fireEvent.press(screen.getByTestId('debug-test-crash'));
    });

    expect(caught[0]?.message).toBe(TEST_CRASH_MESSAGE);
  });
});
