import { useState, useRef } from 'react';
import { Plus } from 'lucide-react';
import { useTaskStore } from '../../store/useTaskStore';

export function TaskInput() {
  const [title, setTitle] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const addTask = useTaskStore((state) => state.addTask);

  return (
    <form
      className="space-y-3"
      onSubmit={(event) => {
        event.preventDefault();
        if (!title.trim()) return;
        addTask(title);
        setTitle('');
        inputRef.current?.focus();
      }}
    >
      <input
        ref={inputRef}
        className="field"
        aria-label="New task"
        autoFocus
        value={title}
        onChange={(event) => setTitle(event.target.value)}
        placeholder="What needs to be done?"
      />
      <button type="submit" disabled={!title.trim()} className="action primary w-full">
        <Plus size={16} /> Add Task
      </button>
    </form>
  );
}
