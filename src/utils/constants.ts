import type { QuadrantConfigs, QuadrantKey } from '../types';

export const QUADRANT_CONFIG: QuadrantConfigs = {
  doFirst: {
    title: 'Do first',
    subtitle: 'Urgent & Important',
    description: 'Urgent and important',
    emptyText: 'Drop urgent & important tasks here',
  },
  schedule: {
    title: 'Schedule',
    subtitle: 'Not Urgent & Important',
    description: 'Important, less urgent',
    emptyText: 'Drop important but not urgent tasks here',
  },
  delegate: {
    title: 'Delegate',
    subtitle: 'Urgent & Not Important',
    description: 'Urgent, less important',
    emptyText: 'Drop tasks others could handle',
  },
  eliminate: {
    title: 'Eliminate',
    subtitle: 'Not Urgent & Not Important',
    description: 'Neither urgent nor important',
    emptyText: 'Drop tasks to reconsider',
  },
};

export const quadrants = Object.keys(QUADRANT_CONFIG) as QuadrantKey[];
