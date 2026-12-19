import { test, expect, vi, afterEach } from 'vitest';
import { render, screen, fireEvent, cleanup } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import Login from '../frontend/src/pages/Login.jsx';
import { AppProvider } from '../frontend/src/context/AppContext.jsx';
afterEach(cleanup);
test('submitting an empty form shows validation errors', () => {
  const { container } = render(<MemoryRouter><AppProvider><Login /></AppProvider></MemoryRouter>);
  fireEvent.submit(container.querySelector('form'));
  expect(screen.getAllByText(/required|valid|enter your/i).length).toBeGreaterThan(0);
});
