import { useState } from 'react';
import { Dialog } from '../common/Dialog';

interface CreateMatrixModalProps {
  isOpen: boolean;
  onClose: () => void;
  onCreateMatrix: (name: string) => void;
  moving?: boolean;
}

export function CreateMatrixModal({ isOpen, ...props }: CreateMatrixModalProps) {
  return isOpen ? <MatrixForm {...props} /> : null;
}

function MatrixForm({ onClose, onCreateMatrix, moving }: Omit<CreateMatrixModalProps, 'isOpen'>) {
  const [name, setName] = useState('');
  return (
    <Dialog title="New matrix" onClose={onClose}>
      <form
        onSubmit={(event) => {
          event.preventDefault();
          if (name.trim()) onCreateMatrix(name.trim());
        }}
      >
        <label className="field-label" htmlFor="matrix-name">
          Matrix name
        </label>
        <input
          id="matrix-name"
          data-initial-focus
          className="field"
          value={name}
          onChange={(event) => setName(event.target.value)}
          placeholder="e.g. Launch week"
          autoComplete="off"
          required
        />
        <div className="form-actions">
          <button type="button" className="action" onClick={onClose}>
            Cancel
          </button>
          <button type="submit" className="action primary" disabled={!name.trim()}>
            {moving ? 'Create and move' : 'Create Matrix'}
          </button>
        </div>
      </form>
    </Dialog>
  );
}
