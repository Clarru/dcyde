import { QUADRANT_CONFIG, quadrants } from '../../utils/constants';
import { PrioritySymbol } from './Logo';
import { Dialog } from './Dialog';

export function HelpModal({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  if (!isOpen) return null;
  return (
    <Dialog title="How to use Dcyde" variant="help" onClose={onClose}>
      <p>Add tasks in the sidebar, then drag each one to a quadrant based on urgency and importance.</p>
      <dl>
        {quadrants.map((area) => (
          <div key={area}>
            <dt>
              <PrioritySymbol area={area} />
              {QUADRANT_CONFIG[area].title}
            </dt>
            <dd>{QUADRANT_CONFIG[area].description}</dd>
          </div>
        ))}
      </dl>
      <p>
        Open a task to edit, move or complete it. Choose <strong>Task Details</strong> to add notes and set
        its status.
      </p>
      <p>
        Use <strong>Clear completed</strong> to remove finished tasks from a quadrant.
      </p>
      <dl className="shortcuts">
        <div>
          <dt>Show help</dt>
          <dd>
            <kbd>?</kbd>
          </dd>
        </div>
        <div>
          <dt>Close dialog</dt>
          <dd>
            <kbd>Esc</kbd>
          </dd>
        </div>
      </dl>
    </Dialog>
  );
}
