import { test, expect, vi, afterEach } from 'vitest';
import { render, screen, fireEvent, cleanup } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import JobCard from '../frontend/src/components/JobCard.jsx';
const job = { id: 1, company: 'Acme', title: 'Developer', location: 'Cairo', salaryMin: 1, salaryMax: 2, type: 'Remote', skills: ['React'], postedDaysAgo: 1 };
afterEach(cleanup);
const show = (props) => render(<MemoryRouter><JobCard job={job} {...props} /></MemoryRouter>);

test('clicking the heart saves the job', () => {
  const onToggleSave = vi.fn();
  show({ saved: false, onToggleSave });
  fireEvent.click(screen.getByLabelText('Save job'));
  expect(onToggleSave).toHaveBeenCalledWith(1);
});
test('a saved job shows the remove button', () => {
  show({ saved: true });
  expect(screen.getByLabelText('Remove from saved')).toBeTruthy();
});
