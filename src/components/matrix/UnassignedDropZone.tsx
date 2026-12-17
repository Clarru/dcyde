import React from 'react';
import { AnimatePresence } from 'framer-motion';
import { Trash2 } from 'lucide-react';
import { useTaskStore } from '../../store/useTaskStore';
import { TaskCard } from '../task/TaskCard';
import { QuadrantMenu } from './QuadrantMenu';
import { TaskState, Task } from '../../types';

interface UnassignedDropZoneProps {
  dragOverTarget: string | null;
  onDragEnter: (e: React.DragEvent<HTMLDivElement>, targetQuadrant: string) => void;
  onDragLeave: (e: React.DragEvent<HTMLDivElement>) => void;
  onDragOver: (e: React.DragEvent<HTMLDivElement>) => void;
  onDrop: (e: React.DragEvent<HTMLDivElement>, targetQuadrant: keyof TaskState) => void;
  onDragStart: (e: React.DragEvent<HTMLDivElement>, taskId: number, sourceQuadrant: keyof TaskState) => void;
  onDragEnd: (e: React.DragEvent<HTMLDivElement>) => void;
  onOpenStatusPanel?: (task: Task) => void;
  onTaskMoved?: (taskTitle: string, targetMatrixName: string) => void;
  onBulkTasksMoved?: (count: number, targetMatrixName: string) => void;
}

export const UnassignedDropZone: React.FC<UnassignedDropZoneProps> = ({
  dragOverTarget,
  onDragEnter,
  onDragLeave,
  onDragOver,
  onDrop,
  onDragStart,
  onDragEnd,
  onOpenStatusPanel,
  onTaskMoved,
  onBulkTasksMoved,
}) => {
  const unassignedTasks = useTaskStore((state) => state.unassigned);
  const clearCompleted = useTaskStore((state) => state.clearCompleted);
  const completedCount = unassignedTasks.filter((t) => t.completed).length;

  return (
    <div
      className="unassigned"
      data-dragging={dragOverTarget === 'unassigned'}
      onDragEnter={(e) => onDragEnter(e, 'unassigned')}
      onDragLeave={onDragLeave}
      onDragOver={onDragOver}
      onDrop={(e) => onDrop(e, 'unassigned')}
    >
      <div className="flex justify-between items-center mb-3">
        <h3 className="font-semibold text-gray-700">Unassigned Tasks</h3>
        <div className="flex items-center gap-2">
          <span className="text-sm font-medium text-gray-500">{unassignedTasks.length}</span>

          <QuadrantMenu area="unassigned" onBulkTasksMoved={onBulkTasksMoved} />
        </div>
      </div>

      {unassignedTasks.length === 0 ? (
        <p className="text-gray-400 text-center py-4 text-xs leading-relaxed rounded-xl border border-dashed">
          Drag tasks from here to a quadrant.
        </p>
      ) : (
        <AnimatePresence>
          <div className="space-y-1.5">
            {unassignedTasks.map((task) => (
              <TaskCard
                key={task.id}
                task={task}
                quadrant="unassigned"
                isUnassigned
                onDragStart={onDragStart}
                onDragEnd={onDragEnd}
                onTaskMoved={onTaskMoved}
                onOpenStatusPanel={onOpenStatusPanel}
              />
            ))}
          </div>
        </AnimatePresence>
      )}

      {/* Clear Completed Button */}
      {completedCount > 0 && (
        <button
          onClick={() => clearCompleted('unassigned')}
          className="mt-3 flex items-center justify-center gap-2 w-full py-2 px-3 text-sm rounded-lg bg-gray-50 hover:bg-gray-100 border border-gray-200 text-gray-600 hover:text-gray-800 transition-all duration-200 hover:scale-[1.02] active:scale-[0.98]"
        >
          <Trash2 className="w-4 h-4" />
          Clear {completedCount} completed
        </button>
      )}
    </div>
  );
};
