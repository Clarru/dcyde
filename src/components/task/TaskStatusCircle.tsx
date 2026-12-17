import type { TaskStatus } from '../../types';
import { statusLabels } from '../../utils/constants';

export function TaskStatusCircle({ status = 'todo', size = 8 }: { status?: TaskStatus; size?: number }) {
  return (
    <span
      className="status-dot"
      data-status={status}
      style={{ width: size, height: size }}
      title={`Status: ${statusLabels[status]}`}
    />
  );
}
