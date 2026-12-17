import { useState } from 'react';
import { ArrowRight, Inbox, MoreHorizontal, Move, Plus, Trash2, Undo } from 'lucide-react';
import { useMatrixStore } from '../../store/useMatrixStore';
import { useTaskStore } from '../../store/useTaskStore';
import type { TaskState } from '../../types';
import { QUADRANT_CONFIG, quadrants } from '../../utils/constants';
import { ActionMenu } from '../common/ActionMenu';
import { PrioritySymbol } from '../common/Logo';
import { CreateMatrixModal } from './CreateMatrixModal';

interface QuadrantMenuProps {
  area: keyof TaskState;
  onBulkTasksMoved?: (count: number, targetMatrixName: string) => void;
}

export function QuadrantMenu({ area, onBulkTasksMoved }: QuadrantMenuProps) {
  const [position, setPosition] = useState<{ x: number; y: number }>();
  const [creating, setCreating] = useState(false);
  const { currentMatrixId, matrices, createMatrix, moveAllTasksToMatrix } = useMatrixStore();
  const tasks = useTaskStore((state) => state[area]);
  const { clearCompleted, moveAllTasksBetweenQuadrants, undoLastMoveAll, lastMove } = useTaskStore();
  const target = area === 'unassigned' ? 'doFirst' : area;
  function moveTo(id: string, name: string) {
    if (!currentMatrixId) return;
    const count = moveAllTasksToMatrix(currentMatrixId, area, id, target);
    if (count) onBulkTasksMoved?.(count, name);
  }
  return (
    <>
      <button
        className="p-1 hover:bg-gray-100 rounded transition-colors"
        title="More actions"
        aria-label="More actions"
        aria-expanded={!!position}
        onClick={(event) => {
          const rect = event.currentTarget.getBoundingClientRect();
          setPosition({ x: rect.right - 236, y: rect.bottom + 5 });
        }}
      >
        <MoreHorizontal className="w-4 h-4 text-gray-500" />
      </button>
      {position && (
        <ActionMenu
          {...position}
          onClose={() => setPosition(undefined)}
          options={[
            {
              label: 'Move all to matrix',
              icon: <ArrowRight />,
              disabled: !tasks.length,
              submenu: [
                ...matrices
                  .filter((m) => m.id !== currentMatrixId)
                  .map((m) => ({
                    label: m.name,
                    icon: <PrioritySymbol area={target} />,
                    onClick: () => moveTo(m.id, m.name),
                  })),
                { label: 'New Matrix', icon: <Plus />, onClick: () => setCreating(true) },
              ],
            },
            {
              label: 'Move all to quadrant',
              icon: <Move />,
              disabled: !tasks.length,
              submenu: [
                ...quadrants
                  .filter((q) => q !== area)
                  .map((q) => ({
                    label: QUADRANT_CONFIG[q].title,
                    icon: <PrioritySymbol area={q} />,
                    onClick: () => moveAllTasksBetweenQuadrants(area, q),
                  })),
                ...(area === 'unassigned'
                  ? []
                  : [
                      {
                        label: 'Unassigned',
                        icon: <Inbox />,
                        onClick: () => moveAllTasksBetweenQuadrants(area, 'unassigned'),
                      },
                    ]),
              ],
            },
            null,
            { label: 'Undo last move', icon: <Undo />, disabled: !lastMove, onClick: undoLastMoveAll },
            {
              label: 'Clear completed tasks',
              icon: <Trash2 />,
              danger: true,
              disabled: !tasks.some((t) => t.completed),
              onClick: () => clearCompleted(area),
            },
          ]}
        />
      )}
      <CreateMatrixModal
        isOpen={creating}
        moving
        onClose={() => setCreating(false)}
        onCreateMatrix={(name) => {
          moveTo(createMatrix(name, undefined, false), name);
          setCreating(false);
        }}
      />
    </>
  );
}
