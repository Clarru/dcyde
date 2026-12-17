# Dcyde

Dcyde is a free, open-source **Eisenhower Matrix** for deciding what to do first and what can wait. Drag tasks into four quadrants, keep a board for each project, and pick up where you left off. No account required.

**[Open Dcyde](https://dcyde.vercel.app/)** · [Interactive tour](https://clarru.com/dcyde) · [Run locally](#run-locally)

[![Dcyde’s Launch week board with three unassigned tasks beside the Do first, Schedule, Delegate and Eliminate quadrants](docs/images/launch-week.webp)](https://dcyde.vercel.app/)

## What would you do first?

You have an hour before the launch call. Checkout is broken on mobile, the press kit is due, and someone wants another logo concept. Here’s one way to sort the work.

| | Urgent | Not urgent |
| --- | --- | --- |
| **Important** | **Do first**<br>Fix mobile checkout | **Schedule**<br>Plan the next sprint |
| **Not important** | **Delegate**<br>Ask Mia for the press kit | **Eliminate**<br>Explore another logo direction |

## Try a change of plans

[Open Dcyde](https://dcyde.vercel.app/) and choose **Try a sample** on your first visit. You’ll get an editable launch plan with 17 tasks.

1. Drag **Test the invite link** from **Unassigned Tasks** into **Schedule**. Invitations go out on Friday.
2. Now imagine the team moves the launch to this afternoon. Click the task and choose **Move to Do first**.
3. Look at **Task Overview** in the sidebar. The list has changed too. Copy it into your next project update.

![The invite test moves from Schedule to Do first when the deadline changes. The task menu shows the same move alongside editing and status options.](docs/images/change-priority.webp)

## Use it for your own projects

- **Capture first.** Add tasks in the sidebar and sort them when you’re ready. Drag to reorder, or press Enter on a focused task to open its actions.
- **Keep the details attached.** Open **Task Details** to add notes and a status. They travel with the task when you move it.
- **Separate projects.** Move a task to another matrix from its menu, or use the three-dot menu to move a whole quadrant.

**Dcyde saves your boards in this browser on this device.** Bookmark a board to reopen it here. Its URL doesn’t contain your tasks or sync them across devices. Clearing site data can erase your boards, so use **Export tasks** to download a JSON copy of each one you want to keep.

## Run locally

Use Node.js 20 or newer and npm.

```sh
git clone https://github.com/Clarru/dcyde.git
cd dcyde
npm ci
npm run dev
```

Open the local URL printed by Vite. The local app has its own browser storage, separate from the hosted version.

Dcyde uses React, TypeScript, Zustand and Tailwind CSS. Start with the [UI components](src/components) or [task and matrix stores](src/store).

| Command | Purpose |
| --- | --- |
| `npm run lint` | Check the code with ESLint |
| `npm test -- --run` | Run the test suite once |
| `npm run build` | Create the production build in `dist/` |
| `npm run preview` | Preview the production build locally |

[Report a bug or suggest a feature](https://github.com/Clarru/dcyde/issues). Pull requests are welcome. For UI changes, include a screenshot and a short note on how you tested the change.

---

Designed and built by [Clau Marin](https://clarru.com/) · [MIT License](LICENSE)
