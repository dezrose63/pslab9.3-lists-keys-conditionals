# PerScholas Reflection Questions

1. How did you ensure unique keys for your list items?

How ensured: Every task in App.tsx has a unique string id (e.g., "1", "2"). Using those stable ids avoids React reconciliation problems that occur when using array indices.

2. What considerations did you make when implementing the filtering functionality?
   
Data flow: TaskFilter.tsx emits normalized filters (converts the "all" option to undefined) and TaskList.tsx stores filters state and derives the displayed tasks.
Type safety: I aligned types by adding a shared TaskFilters type in TaskList.tsx and using it in TaskFilter.tsx so parent and child agree on filter shape.
Derivation vs duplication: filteredTasks is derived with useMemo from tasks + filters (no duplicated source-of-truth state), so when parent tasks update (status change or delete) the list re-evaluates automatically.
UX edge cases: Implemented a message when the filtered result is empty: “No tasks match these filters.”
Normalization: Converting "all" → undefined avoids mismatches where "all" would not equal a TaskStatus union.
State Updates for Task Status Changes

3. How did you handle state updates for task status changes?

Child → parent flow: TaskItem has a <select> whose onChange calls onStatusChange(task.id, newStatus).
Parent update: App.tsx implements onStatusChange using an immutable update: setTasks(prev => prev.map(t => t.id === id ? { ...t, status: newStatus } : t)). This ensures React re-renders correctly.
Local feedback / sync: TaskItem uses local currentStatus for instant UI feedback and a useEffect to sync that local state when the parent task.status changes (prevents stale child state).
Delete handling: onDelete in App.tsx removes tasks immutably: setTasks(prev => prev.filter(t => t.id !== taskId)).
Conditional Rendering Challenges

4. What challenges did you face when implementing conditional rendering?

Stale derived state (initial bug): Originally TaskList kept filteredTasks initialized from tasks once, so subsequent tasks updates didn’t show. Fixed by deriving filteredTasks from tasks + filters (using useMemo).
Child prop/state desync: Keeping a local currentStatus in TaskItem requires syncing with prop changes (solved with useEffect); otherwise external updates or deletes can leave the UI inconsistent.
Filter value mismatches: Passing "all" strings instead of undefined led to filter conditions failing; normalization was necessary to make conditional checks straightforward.
Performance: Recomputing filters on every render can be wasteful for large lists — useMemo mitigates this. If the app scales, consider virtualization.

# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

```js
export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...

      // Remove tseslint.configs.recommended and replace with this
      tseslint.configs.recommendedTypeChecked,
      // Alternatively, use this for stricter rules
      tseslint.configs.strictTypeChecked,
      // Optionally, add this for stylistic rules
      tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```
