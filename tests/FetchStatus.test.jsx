import { test, expect, vi, afterEach } from 'vitest';
import { render, screen, fireEvent, cleanup } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import FetchStatus from '../frontend/src/components/FetchStatus.jsx';
afterEach(cleanup);
test('shows loading, then an error with Retry', () => {
  const onRetry = vi.fn();
  const view = render(<FetchStatus loading />);
  expect(screen.getByRole('status')).toBeTruthy();
  view.rerender(<FetchStatus loading={false} onRetry={onRetry} />);
  fireEvent.click(screen.getByText('Retry'));
  expect(onRetry).toHaveBeenCalled();
});
