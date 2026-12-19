import { test, expect, vi, afterEach } from 'vitest';
import { render, screen, fireEvent, cleanup } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import useFetch from '../frontend/src/hooks/useFetch.js';
afterEach(() => { cleanup(); vi.unstubAllGlobals(); });
function Demo() {
  const { data, loading, error } = useFetch('/api/jobs');
  return <p>{loading ? 'loading' : error ? 'failed' : data[0]}</p>;
}
test('shows data from a mocked API', async () => {
  vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: true, json: async () => ['React job'] }));
  render(<Demo />);
  expect(await screen.findByText('React job')).toBeTruthy();
});
test('shows an error when the API fails', async () => {
  vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: false, status: 500 }));
  render(<Demo />);
  expect(await screen.findByText('failed')).toBeTruthy();
});
