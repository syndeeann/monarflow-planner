import { render, screen } from '@testing-library/react-native';

import App from './App';

describe('App', () => {
  it('shows the placeholder home screen', async () => {
    await render(<App />);

    expect(screen.getByRole('header', { name: 'MonarFlow Planner' })).toBeOnTheScreen();
    expect(screen.getByTestId('home-subtitle')).toHaveTextContent(
      'Your income, debts and savings plan will live here.',
    );
  });
});
