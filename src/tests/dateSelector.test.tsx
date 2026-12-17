import { fireEvent, render, screen } from '@testing-library/react';
import { expect, it, vi } from 'vitest';
import { DateSelector } from '../components/common/DateSelector';

it('validates a new range without changing the saved dates on cancel', () => {
  const change = vi.fn();
  const { container } = render(<DateSelector onPeriodChange={change} />);
  const trigger = container.querySelector('.period-button')!;
  function edit() {
    fireEvent.click(trigger);
    fireEvent.click(screen.getByRole('button', { name: /Custom Range/ }));
  }
  edit();
  fireEvent.change(screen.getByLabelText('Start date'), { target: { value: '2026-03-10' } });
  fireEvent.change(screen.getByLabelText('End date'), { target: { value: '2026-03-09' } });
  expect(screen.getByRole('alert')).toHaveTextContent('End date must be on or after');
  expect(screen.getByText('Apply Range')).toBeDisabled();
  fireEvent.change(screen.getByLabelText('End date'), { target: { value: '2026-03-11' } });
  fireEvent.click(screen.getByText('Apply Range'));
  expect(change).toHaveBeenCalledWith('custom', 'Mar 10 – Mar 11');
  edit();
  fireEvent.change(screen.getByLabelText('End date'), { target: { value: '2026-03-12' } });
  fireEvent.click(screen.getByText('Cancel'));
  expect(trigger).toHaveTextContent('Mar 10 – Mar 11');
  expect(change).toHaveBeenCalledTimes(1);
});
