import { render, screen, within } from '@testing-library/react';
import { expect, it, vi } from 'vitest';
import { AllMatricesPage } from '../components/pages/AllMatricesPage';

it('maps each homepage action to its urgency column and importance row', () => {
  render(<AllMatricesPage welcome open={vi.fn()} onWelcomeChange={vi.fn()} />);
  const table = within(screen.getByRole('table', { name: 'Eisenhower decision matrix' }));
  const [header, important, notImportant] = table.getAllByRole('row');

  expect(within(header).getAllByRole('columnheader').map(cell => cell.textContent)).toEqual([
    'Urgent', 'Not urgent',
  ]);
  expect(within(important).getByRole('rowheader')).toHaveTextContent(/^Important$/);
  expect(within(important).getAllByRole('cell').map(cell => cell.textContent)).toEqual([
    'Do first', 'Schedule',
  ]);
  expect(within(notImportant).getByRole('rowheader')).toHaveTextContent(/^Not important$/);
  expect(within(notImportant).getAllByRole('cell').map(cell => cell.textContent)).toEqual([
    'Delegate', 'Eliminate',
  ]);
});
