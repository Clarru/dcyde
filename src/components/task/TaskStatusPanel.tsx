import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import type { Task, TaskStatus } from '../../types';
import { Dialog } from '../common/Dialog';
import { TaskStatusCircle } from './TaskStatusCircle';
import { statusLabels } from '../../utils/constants';

interface TaskStatusPanelProps {
  isOpen: boolean;
  task: Task | null;
  onClose: () => void;
  onSave: (status: TaskStatus, notes: string, title?: string) => void;
}

const notesLimit = 1000;

export function TaskStatusPanel({ isOpen, task, ...props }: TaskStatusPanelProps) {
  return isOpen && task ? <TaskForm key={task.id} task={task} {...props} /> : null;
}

function TaskForm({
  task,
  onClose,
  onSave,
}: Pick<TaskStatusPanelProps, 'onClose' | 'onSave'> & { task: Task }) {
  const [title, setTitle] = useState(task.title);
  const [status, setStatus] = useState<TaskStatus>(task.status ?? 'todo');
  const [notes, setNotes] = useState(task.notes ?? '');

  return (
    <Dialog title="Task Details" variant="drawer" onClose={onClose}>
      <form
        onSubmit={(event) => {
          event.preventDefault();
          if (!title.trim()) return;
          onSave(status, notes, title.trim());
          onClose();
        }}
        onKeyDown={(event) => {
          if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 's') {
            event.preventDefault();
            event.currentTarget.requestSubmit();
          }
        }}
      >
        <div className="task-fields">
          <label className="field-label" htmlFor="task-title">
            Task title
          </label>
          <input
            className="field"
            id="task-title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
          <label className="field-label" htmlFor="task-status">
            Status
          </label>
          <div className="status-control">
            <TaskStatusCircle status={status} size={10} />
            <select
              id="task-status"
              className="field"
              value={status}
              onChange={(e) => setStatus(e.target.value as TaskStatus)}
            >
              {Object.entries(statusLabels).map(([key, label]) => (
                <option key={key} value={key}>
                  {label}
                </option>
              ))}
            </select>
            <ChevronDown size={16} aria-hidden="true" />
          </div>
          <div className="field-label">
            <label htmlFor="task-notes">Notes</label>
            <span>
              {notes.length} / {notesLimit}
            </span>
          </div>
          <textarea
            id="task-notes"
            className="field"
            maxLength={notesLimit}
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Add notes…"
          />
        </div>
        <div className="form-actions">
          <button className="action" type="button" onClick={onClose}>
            Cancel
          </button>
          <button className="action primary" disabled={!title.trim()}>
            Save &amp; Close
          </button>
        </div>
      </form>
    </Dialog>
  );
}
