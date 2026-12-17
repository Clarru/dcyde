import { afterEach, describe, expect, it } from 'vitest';
import { useMatrixStore } from '../store/useMatrixStore';
import { useTaskStore } from '../store/useTaskStore';
import { createSampleTasks } from '../utils/sample';

const matrices = useMatrixStore.getState;
const tasks = useTaskStore.getState;

afterEach(() => {
  useMatrixStore.setState({ matrices: [], currentMatrixId: null });
  useTaskStore.setState({ ...useTaskStore.getInitialState() });
});

describe('matrix menu actions', () => {
  it('creates a destination without switching boards and removes moved tasks from the visible list', () => {
    const sample = createSampleTasks();
    const source = { id: 'existing', name: 'Existing', tasks: sample, created: '', lastModified: '' };
    useMatrixStore.setState({ matrices: [source], currentMatrixId: source.id });
    useTaskStore.setState(sample);

    const destination = matrices().createMatrix('Next', undefined, false);
    expect(matrices().currentMatrixId).toBe(source.id);
    const task = sample.doFirst[0];
    expect(matrices().moveTaskToMatrix(task.id, source.id, 'doFirst', source.id)).toBe(false);
    expect(matrices().moveTaskToMatrix(task.id, source.id, 'doFirst', destination)).toBe(true);
    expect(tasks().doFirst).toEqual(sample.doFirst.slice(1));
    expect(matrices().moveAllTasksToMatrix(source.id, 'delegate', destination)).toBe(sample.delegate.length);
    expect(tasks().delegate).toEqual([]);
    const target = matrices().matrices.find(matrix => matrix.id === destination)!;
    expect(target.tasks.doFirst).toEqual([task]);
    expect(target.tasks.delegate).toEqual(sample.delegate);
    expect(matrices().getCurrentMatrix()?.tasks.delegate).toEqual([]);
  });

  it('undo keeps edits and does not resurrect deleted tasks', () => {
    const sample = createSampleTasks();
    useTaskStore.setState(sample);
    const [edited, removed] = sample.delegate;
    tasks().moveAllTasksBetweenQuadrants('delegate', 'schedule');
    tasks().updateTask(edited.id, 'schedule', { title: 'Revised' });
    tasks().deleteTask(removed.id, 'schedule');
    expect(tasks().undoLastMoveAll()).toBe(true);
    expect(tasks().delegate).toEqual([{ ...edited, title: 'Revised' }, ...sample.delegate.slice(2)]);
    expect(tasks().schedule).toEqual(sample.schedule);
    expect(tasks().undoLastMoveAll()).toBe(false);
  });
});
