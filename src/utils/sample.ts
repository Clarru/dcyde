import type { Task, TaskState, TaskStatus } from '../types';

// Generated only on request, then saved and edited like any other matrix.
export function createSampleTasks(): TaskState {
  let nextId = Date.now();
  function task(title: string, status: TaskStatus = 'todo', notes?: string): Task {
    return { id: nextId--, title, status, completed: status === 'done', createdAt: new Date(), notes };
  }
  return {
    doFirst: [
      task('Sign off on the landing page', 'in-review', 'Check the mobile hero and the final pricing copy with Ana.'),
      task('Fix checkout on mobile', 'in-progress', 'The payment button disappears under the keyboard on small screens.'),
      task('Send the launch email', 'todo', 'Send the final draft to the early access list.'),
      task('Approve the app icon', 'done'),
    ],
    schedule: [
      task('Plan the next design sprint', 'in-review', 'Reserve a morning for the team to review the research.'),
      task('Interview three beta users', 'in-progress', 'Ask how they decided which task to start with.'),
      task('Document the type scale', 'todo', 'Cover the display, text and label styles.'),
      task('Review onboarding metrics', 'backlog'),
    ],
    delegate: [
      task('Ask Mia for the press kit', 'in-review', 'Include the wordmark, screenshots and a short bio.'),
      task('Hand off social assets to Alex', 'in-progress', 'Export square and vertical crops.'),
      task('Book a room for the demo', 'done'),
    ],
    eliminate: [
      task('Rework the loading animation', 'backlog', 'Keep the current transition.'),
      task('Explore another logo direction', 'in-review'),
      task('Redesign the internal wiki', 'done'),
    ],
    unassigned: [
      task('Collect feedback from support'),
      task('Test the invite link', 'backlog'),
      task('Write release notes', 'in-review'),
    ],
  };
}
