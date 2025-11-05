import { render, screen } from '@testing-library/react';
import App from '../src/App';

test('renders Hola Mundo heading', () => {
  render(<App />);
  expect(screen.getByText(/Hola Mundo!/i)).toBeInTheDocument();
});
