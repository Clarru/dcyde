import React, { useState, memo, useCallback } from 'react';
import { GripVertical, Check, Edit2, Trash2, ArrowRight, Plus, FileText, Inbox } from 'lucide-react';
import { Task, TaskState } from '../../types';
import { useTaskStore } from '../../store/useTaskStore';
import { useMatrixStore } from '../../store/useMatrixStore';
import { ActionMenu } from '../common/ActionMenu';
import { PrioritySymbol } from '../common/Logo';
import { CreateMatrixModal } from '../matrix/CreateMatrixModal';
import { QUADRANT_CONFIG, quadrants } from '../../utils/constants';
import { ConfirmDialog } from '../common/ConfirmDialog';
import { TaskStatusCircle } from './TaskStatusCircle';

interface TaskCardProps {
  task: Task;
  quadrant: keyof TaskState;
  isUnassigned?: boolean;
  taskIndex?: number;
  onDragStart: (e: React.DragEvent<HTMLDivElement>, taskId: number, sourceQuadrant: keyof TaskState) => void;
  onDragEnd: (e: React.DragEvent<HTMLDivElement>) => void;
  onTaskMoved?: (taskTitle: string, targetMatrixName: string) => void;
  onOpenStatusPanel?: (task: Task) => void;
}

const TaskCard: React.FC<TaskCardProps> = memo(
  ({
    task,
    quadrant,
    isUnassigned = false,
    taskIndex,
    onDragStart,
    onDragEnd,
    onTaskMoved,
    onOpenStatusPanel,
  }) => {
    const { deleteTask, updateTask, toggleComplete, moveTask } = useTaskStore();
    const { getMatrixSummaries, getCurrentMatrix, moveTaskToMatrix, createMatrix } = useMatrixStore();
    const [contextMenu, setContextMenu] = useState<{ x: number; y: number } | null>(null);
    const [isEditing, setIsEditing] = useState(false);
    const [editText, setEditText] = useState(task.title);
    const [creating, setCreating] = useState(false);
    const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
    const [isDragging, setIsDragging] = useState(false);

    const handleRightClick = useCallback((e: React.MouseEvent) => {
      if (e.target instanceof HTMLInputElement) return;
      e.preventDefault();
      e.stopPropagation();
      setContextMenu({ x: e.clientX, y: e.clientY });
    }, []);

    const closeContextMenu = useCallback(() => setContextMenu(null), []);

    const handleEditSave = useCallback(() => {
      const trimmed = editText.trim();
      if (trimmed && trimmed !== task.title) {
        updateTask(task.id, quadrant, { title: trimmed });
      }
      setIsEditing(false);
    }, [editText, task.title, task.id, quadrant, updateTask]);

    const handleEditKeyPress = useCallback(
      (e: React.KeyboardEvent) => {
        if (e.key === 'Enter') {
          handleEditSave();
        } else if (e.key === 'Escape') {
          setEditText(task.title);
          setIsEditing(false);
        }
      },
      [handleEditSave, task.title],
    );

    const handleOpenStatusPanel = useCallback(() => {
      if (onOpenStatusPanel) {
        onOpenStatusPanel(task);
      }
      closeContextMenu();
    }, [onOpenStatusPanel, task, closeContextMenu]);

    const handleMoveToMatrix = useCallback(
      (targetMatrixId: string, targetQuadrant?: keyof TaskState) => {
        const currentMatrix = getCurrentMatrix();
        if (!currentMatrix) return;

        const success = moveTaskToMatrix(task.id, currentMatrix.id, quadrant, targetMatrixId, targetQuadrant);

        if (success) {
          if (onTaskMoved) {
            const matrices = getMatrixSummaries();
            const targetMatrix = matrices.find((m) => m.id === targetMatrixId);
            if (targetMatrix) {
              onTaskMoved(task.title, targetMatrix.name);
            }
          }
        }
        closeContextMenu();
      },
      [
        task.id,
        task.title,
        quadrant,
        getCurrentMatrix,
        moveTaskToMatrix,
        onTaskMoved,
        getMatrixSummaries,
        closeContextMenu,
      ],
    );

    const handleDragStart = useCallback(
      (e: React.DragEvent<HTMLDivElement>) => {
        setIsDragging(true);
        onDragStart(e, task.id, quadrant);
      },
      [onDragStart, task.id, quadrant],
    );

    const handleDragEnd = useCallback(
      (e: React.DragEvent<HTMLDivElement>) => {
        setIsDragging(false);
        onDragEnd(e);
      },
      [onDragEnd],
    );

    const matrices = getMatrixSummaries();
    const currentMatrix = getCurrentMatrix();
    const otherMatrices = matrices.filter((m) => m.id !== currentMatrix?.id);

    const contextMenuOptions = [
      {
        label: task.completed ? 'Mark as Incomplete' : 'Mark as Complete',
        icon: <Check className="w-4 h-4" />,
        onClick: () => {
          toggleComplete(task.id, quadrant);
          closeContextMenu();
        },
      },
      {
        label: 'Task Details',
        icon: <FileText className="w-4 h-4" />,
        onClick: handleOpenStatusPanel,
      },
      {
        label: 'Edit Task',
        icon: <Edit2 className="w-4 h-4" />,
        onClick: () => {
          setEditText(task.title);
          setIsEditing(true);
          closeContextMenu();
        },
      },
      null,
      {
        label: 'Move to Matrix',
        icon: <ArrowRight className="w-4 h-4" />,
        submenu: [
          ...otherMatrices.map((matrix) => ({
            label: matrix.name,
            icon: <ArrowRight className="w-4 h-4" />,
            onClick: () => handleMoveToMatrix(matrix.id, quadrant),
          })),
          {
            label: 'New Matrix',
            icon: <Plus className="w-4 h-4" />,
            onClick: () => setCreating(true),
          },
        ],
      },
      null,
      ...quadrants.map((area) => ({
        label: 'Move to ' + QUADRANT_CONFIG[area].title,
        icon: <PrioritySymbol area={area} />,
        onClick: () => moveTask(task.id, quadrant, area),
        disabled: quadrant === area,
      })),
      {
        label: 'Move to Unassigned',
        icon: <Inbox />,
        onClick: () => {
          moveTask(task.id, quadrant, 'unassigned');
          closeContextMenu();
        },
        disabled: quadrant === 'unassigned',
      },
      null,
      {
        label: 'Delete Task',
        icon: <Trash2 className="w-4 h-4" />,
        onClick: () => {
          setShowDeleteConfirm(true);
          closeContextMenu();
        },
        danger: true,
      },
    ];

    return (
      <>
        <div
          className={`
          ${isUnassigned ? 'flex' : 'inline-flex'} items-center gap-1.5 p-2 bg-white rounded-md border cursor-move
          ${task.completed ? 'opacity-60' : ''}
          ${isUnassigned ? 'border-gray-300 w-full' : 'border-gray-200'}
          overflow-hidden transition-all duration-200 ease-out
          ${!isDragging ? 'hover:shadow-md hover:scale-[1.02]' : 'shadow-lg scale-105 z-50'}
        `}
          draggable={!isEditing}
          data-task-id={task.id}
          data-task-index={taskIndex}
          onDragStart={handleDragStart}
          onDragEnd={handleDragEnd}
          onContextMenu={handleRightClick}
          tabIndex={isEditing ? -1 : 0}
          aria-label={isEditing ? undefined : task.title}
          role={isEditing ? undefined : 'button'}
          aria-expanded={isEditing ? undefined : !!contextMenu}
          onClick={(event) => {
            if (!isEditing && !isDragging && !contextMenu) {
              const rect = event.currentTarget.getBoundingClientRect();
              setContextMenu({ x: rect.left, y: rect.bottom + 4 });
            }
          }}
          onKeyDown={(event) => {
            if (!isEditing && (event.key === 'Enter' || event.key === ' ')) {
              event.preventDefault();
              const rect = event.currentTarget.getBoundingClientRect();
              setContextMenu({ x: rect.left, y: rect.bottom + 4 });
            }
          }}
          style={{
            ...(isDragging && {
              boxShadow: '0 12px 24px rgba(0, 0, 0, 0.25), 0 6px 12px rgba(0, 0, 0, 0.15)',
              transform: 'scale(1.03) rotate(0.5deg)',
              zIndex: 1000,
            }),
          }}
        >
          <GripVertical className="w-3 h-3 text-gray-400 flex-shrink-0" />

          <div className="flex-1 min-w-0">
            {isEditing ? (
              <input
                type="text"
                aria-label="Edit task title"
                value={editText}
                onChange={(e) => setEditText(e.target.value)}
                onBlur={handleEditSave}
                onKeyDown={handleEditKeyPress}
                className="text-xs font-medium bg-transparent border-none outline-none w-full"
                autoFocus
              />
            ) : (
              <div className="flex items-center gap-1.5">
                <TaskStatusCircle status={task.status} size={8} />
                <span
                  className={`text-xs font-medium ${task.completed ? 'line-through' : ''} ${isUnassigned ? 'flex-1' : 'whitespace-nowrap'}`}
                  title={task.title}
                >
                  {task.title}
                </span>
                {task.notes && task.notes.trim() && (
                  <FileText className="w-3 h-3 text-gray-400 flex-shrink-0" aria-label="Has notes" />
                )}
              </div>
            )}
          </div>
        </div>

        {contextMenu && (
          <ActionMenu {...contextMenu} options={contextMenuOptions} onClose={closeContextMenu} />
        )}
        {creating && (
          <CreateMatrixModal
            isOpen
            moving
            onClose={() => setCreating(false)}
            onCreateMatrix={(name) => {
              const target = createMatrix(name, undefined, false);
              handleMoveToMatrix(target, quadrant);
              setCreating(false);
            }}
          />
        )}

        <ConfirmDialog
          isOpen={showDeleteConfirm}
          title="Delete Task"
          message={`“${task.title}” will be permanently deleted.`}
          confirmText="Delete"
          cancelText="Cancel"
          onConfirm={() => {
            deleteTask(task.id, quadrant);
            setShowDeleteConfirm(false);
          }}
          onCancel={() => setShowDeleteConfirm(false)}
          danger
        />
      </>
    );
  },
);

TaskCard.displayName = 'TaskCard';
export { TaskCard };
