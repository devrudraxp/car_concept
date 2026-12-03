import { render, screen } from '@testing-library/react';
import App from './App';

test('renders car concept branding', () => {
  render(<App />);
  const linkElement = screen.getByText(/drive your dream/i);
  expect(linkElement).toBeInTheDocument();
});
