import { afterEach, describe, expect, it } from 'vitest';
import { useMatrixStore } from '../store/useMatrixStore';
import { createSampleTasks } from '../utils/sample';
import { findMatrixBySlug, matrixPath } from '../utils/urlUtils';

const store = useMatrixStore.getState;

afterEach(() => {
  useMatrixStore.setState({ matrices: [], currentMatrixId: null });
});

describe('matrix library', () => {
  it('creates blank matrices by default and counts the inbox when a sample is requested', () => {
    store().createMatrix('Blank');
    expect(store().getMatrixSummaries()[0].totalTasks).toBe(0);
    const tasks = createSampleTasks();
    store().createMatrix('Sample', tasks);
    const summary = store().getMatrixSummaries()[1];
    const assigned = Object.values(summary.taskCounts).reduce((sum, count) => sum + count, 0);
    expect(summary.totalTasks).toBe(assigned + tasks.unassigned.length);
    expect(summary.totalTasks).toBeGreaterThan(0);
  });

  it('keeps old bookmarks working and gives duplicate or non-Latin names distinct URLs', () => {
    store().createMatrix('Launch week');
    const [first] = store().matrices;
    const duplicate = { ...first, name: 'Launch-week!', id: 'second' };
    const other = { ...first, name: '旅行', id: 'third' };
    const matrices = [first, duplicate, other];
    expect(matrixPath(matrices, first.id)).toBe('/launch-week');
    for (const matrix of matrices) {
      const url = new URL(matrixPath(matrices, matrix.id), 'https://dcyde.vercel.app');
      expect(findMatrixBySlug(matrices, url.pathname.slice(1), url.searchParams.get('id'))).toBe(matrix);
    }
    expect(findMatrixBySlug(matrices, 'launch-week', 'missing')).toBeUndefined();
    expect(matrixPath(matrices, 'missing')).toBe('/');
  });
});
