# Internet Point

Next.js (App Router, TypeScript), Tailwind CSS, shadcn-style components, Framer Motion,
three.js with React Three Fiber. English and Bengali.

## Run it
    npm install
    npm run dev      # http://localhost:3000
    npm run build && npm start

## Where to edit
| What | File |
| --- | --- |
| Services, documents, products, phone, rating, reviews | `data/content.ts` |
| Buttons and headings (both languages) | `data/ui.ts` |
| Updates and offers | `data/updates.json`, or a database (see `docs/ADMIN.md`) |
| 3D mug and phone cover | `components/three/Showcase3D.tsx` |

`public/posters/*.webp` are still images of the 3D models, shown before (or instead of) 3D.
If you change the models, replace these images too.

A link ending `?lang=bn` opens the site in Bengali, useful for sharing on WhatsApp.
