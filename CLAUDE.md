# larislu.github.io

Personal portfolio site: home, resume, design projects, and a sandbox of small
tools (font compare, backlogs, art gallery). Deployed to GitHub Pages at
https://larislu.github.io. The README holds the TODO list.

## Commands

- `npm start`: start the dev server
- `npm run build`: build to `build/` (eslint runs as part of it)
- `npx tsc --noEmit -p .`: type-check only
- `npm run deploy`: build and publish to GitHub Pages. Never run without asking.

After changing code, run the type-check and `npm run build` before calling the
work done. The build already has warnings; don't add new ones.

## Stack

- Create React App (react-scripts), React 18, TypeScript
- React Router, but pages are picked by the `?page=` search param in `src/App.tsx`,
  not by routes. Old `#/` hash links and `?page=artwork` redirect.
- Sandbox tools use `?tool=`: add one in `src/pages/sandbox/toolList.ts`, then give
  it a component in `src/pages/sandbox/tabs/index.ts`.
- CSS Modules for styles. Site colors are CSS variables in `src/index.css`, and
  every color needs a light and a dark value.
- Embla for carousels, Remix Icon for icons.

## Structure

- `src/pages/`: one folder or file per page; sandbox tools in `src/pages/sandbox/tabs/`
- `src/components/`: shared components, each in its own folder with an
  `index.ts` re-export (e.g. `Card`, `ZoomableImage`, `ImageCarousel`)
- `src/projects/`: the project write-ups shown on the Projects page
- `src/assets/`: images

## Preferences

- Ask before adding a new npm dependency.
- Don't commit or push.
- Keep comments short and succinct, ideally a single line, in active voice, and understandable without chat context.
- Change files with the Edit or Write tool, not shell commands like `sed`, so changes show up as diffs in the chat.
- Keep chat messages concise: lead with the answer, use short paragraphs or bullets, and skip filler.
- One component per file.
- Prefer flexbox.
