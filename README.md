# Facundo Amado · Frontend portfolio

Portfolio site with live demos of my frontend work. English and Spanish.

## Edit the projects

Everything shown lives in `src/data/projects.ts`:

- Add, remove or reorder items in the `projects` list.
- `featured: true` puts a project in the top row (the first one shows large).
- Screenshots go in `public/work/` (16:9, about 1280 px wide).
- Fill `email` and `linkedin` in `profile` to show them in the contact section.

Texts for both languages are in `src/data/copy.ts`.

## Run it

```bash
npm install
npm run dev
```

Pushing to `main` deploys to Vercel.
