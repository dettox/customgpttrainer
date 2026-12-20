// src/App.test.js
import { render, screen } from '@testing-library/react';
import App from './App';

test('renders customgpttrainer title', () => {
    render(<App />);
    const titleElement = screen.getByText(/customgpttrainer/i);
    expect(titleElement).toBeInTheDocument();
});
