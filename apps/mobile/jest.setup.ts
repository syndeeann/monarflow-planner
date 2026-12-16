// Unit tests never talk to Sentry or PostHog.
jest.mock('@sentry/react-native', () => ({
  init: jest.fn(),
  setTag: jest.fn(),
  wrap: <T>(component: T) => component,
}));

jest.mock('posthog-react-native', () =>
  jest.fn().mockImplementation(() => ({ capture: jest.fn() })),
);
