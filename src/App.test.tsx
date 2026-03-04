import { render, screen } from '@testing-library/react';
import App from './App';

test('renders the hero brand text', () => {
  render(<App />);
  expect(screen.getByText(/mweya green energy/i)).toBeInTheDocument();
});
