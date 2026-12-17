import { useEffect, useRef, useState } from 'react';
import { Calendar, Check, ChevronDown, ChevronRight } from 'lucide-react';

type DatePeriodType = 'quarter' | 'month' | 'date' | 'custom' | 'nextQuarter';
interface DateSelectorProps {
  onPeriodChange: (period: DatePeriodType, value: string) => void;
}

function quickOptions() {
  const now = new Date();
  const year = now.getFullYear();
  const quarter = Math.floor(now.getMonth() / 3) + 1;
  return [
    {
      type: 'month',
      label: 'This Month',
      value: now.toLocaleDateString('en-US', { month: 'long', year: 'numeric' }),
    },
    { type: 'quarter', label: 'Current Quarter', value: `Q${quarter} ${year}` },
    {
      type: 'nextQuarter',
      label: 'Next Quarter',
      value: quarter === 4 ? `Q1 ${year + 1}` : `Q${quarter + 1} ${year}`,
    },
    {
      type: 'date',
      label: 'Today',
      value: now.toLocaleDateString('en-US', { month: 'long', year: 'numeric', day: 'numeric' }),
    },
  ] as const;
}

function dateLabel(date: string) {
  return new Date(date + 'T00:00:00').toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}

export function DateSelector({ onPeriodChange }: DateSelectorProps) {
  const [selected, setSelected] = useState<DatePeriodType>('month');
  const [view, setView] = useState<'options' | 'custom' | null>(null);
  const [range, setRange] = useState({ start: '', end: '' });
  const [draft, setDraft] = useState(range);
  const root = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const options = quickOptions();
  const rangeLabel = range.start && `${dateLabel(range.start)} – ${dateLabel(range.end)}`;
  const invalid = Boolean(draft.start && draft.end && draft.start > draft.end);

  function close() {
    setView(null);
    trigger.current?.focus();
  }

  useEffect(() => {
    if (!view) return;
    function outside(e: PointerEvent) {
      if (!root.current?.contains(e.target as Node)) setView(null);
    }
    function escape(e: KeyboardEvent) {
      if (e.key === 'Escape') close();
    }
    document.addEventListener('pointerdown', outside);
    document.addEventListener('keydown', escape);
    return () => {
      document.removeEventListener('pointerdown', outside);
      document.removeEventListener('keydown', escape);
    };
  }, [view]);

  function select(period: DatePeriodType, value: string) {
    setSelected(period);
    onPeriodChange(period, value);
    close();
  }

  return (
    <div
      className="relative"
      ref={root}
      onBlur={(event) => {
        if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) setView(null);
      }}
    >
      <button
        ref={trigger}
        aria-expanded={!!view}
        className="period-button"
        onClick={() => setView(view ? null : 'options')}
      >
        <Calendar size={16} />
        {options.find((option) => option.type === selected)?.value ?? rangeLabel}
        <ChevronDown size={16} />
      </button>
      {view === 'options' && (
        <div className="period-menu popover">
          {options.map(({ type, label, value }) => (
            <button key={type} onClick={() => select(type, value)} aria-pressed={selected === type}>
              <span>
                {label}
                <small>{value}</small>
              </span>
              {selected === type && <Check size={17} />}
            </button>
          ))}
          <button
            aria-pressed={selected === 'custom'}
            onClick={() => {
              setDraft(range);
              setView('custom');
            }}
          >
            <span>Custom Range{rangeLabel && <small>{rangeLabel}</small>}</span>
            <ChevronRight size={17} />
          </button>
        </div>
      )}
      {view === 'custom' && (
        <form
          className="period-menu period-form popover"
          onSubmit={(event) => {
            event.preventDefault();
            if (!draft.start || !draft.end || invalid) return;
            setRange(draft);
            select('custom', `${dateLabel(draft.start)} – ${dateLabel(draft.end)}`);
          }}
        >
          <h3>Custom date range</h3>
          <label className="field-label" htmlFor="range-start">
            Start date
          </label>
          <input
            type="date"
            className="field"
            id="range-start"
            required
            autoFocus
            value={draft.start}
            onChange={(event) => setDraft({ ...draft, start: event.target.value })}
          />
          <label className="field-label" htmlFor="range-end">
            End date
          </label>
          <input
            type="date"
            className="field"
            id="range-end"
            required
            min={draft.start}
            value={draft.end}
            aria-invalid={invalid}
            aria-describedby={invalid ? 'range-error' : undefined}
            onChange={(event) => setDraft({ ...draft, end: event.target.value })}
          />
          {invalid && (
            <p id="range-error" role="alert">
              End date must be on or after the start date.
            </p>
          )}
          <div className="form-actions">
            <button
              type="button"
              className="action"
              onClick={() => {
                setView('options');
                trigger.current?.focus();
              }}
            >
              Cancel
            </button>
            <button className="action primary" disabled={!draft.start || !draft.end || invalid}>
              Apply Range
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
