import type { Matrix } from '../types';

export const generateSlug = (name: string): string =>
  name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

// Keep existing bookmark URLs. Disambiguate names that share a slug or have none.
export function matrixPath(matrices: Matrix[], id: string): string {
  const matrix = matrices.find(m => m.id === id);
  if (!matrix) return '/';
  const slug = generateSlug(matrix.name);
  const first = matrices.find(m => generateSlug(m.name) === slug);
  return slug && first?.id === id ? '/' + slug : '/' + (slug || 'matrix') + '?id=' + encodeURIComponent(id);
}

export function findMatrixBySlug(matrices: Matrix[], slug: string, id: string | null = null) {
  return matrices.find(m => id ? m.id === id : generateSlug(m.name) === slug);
}
