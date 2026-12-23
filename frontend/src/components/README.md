# components/

Reusable UI pieces. Nothing in here should know about a specific page.

## Sub-folders

| Folder          | What goes here                                               |
|-----------------|--------------------------------------------------------------|
| `layout/`       | `Navbar` and `Footer` — wrap every page                     |
| `ui/`           | Atomic elements: `Button`, `Tag`, `Card`, etc.              |
| `case-study/`   | Base template components reused by every case study page    |

## Rules
- A component file exports **one default component**.
- Keep styling inside the component (Tailwind classes). Don't put page-specific logic here.

## Adding a New Component
1. Create `ComponentName.jsx` in the right sub-folder.
2. Export it as default.
3. Import it wherever you need it.
