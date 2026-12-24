# Srinivasan Nandakumar — Personal Website (`srini-98.github.io`)

Minimalist research & engineering homepage built with [Astro](https://astro.build), supporting Markdown + LaTeX (KaTeX) writing, Shiki syntax highlighting, light/dark mode, and automatic deployment to GitHub Pages via GitHub Actions.

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:4321` in your browser.

## Quick Customization Checklist

1. **Add your downloadable Resume PDF**
   - Copy your resume PDF to `public/resume.pdf`.
   - The **CV** nav link and **Download Resume (PDF)** hero button already point to `/resume.pdf`.

2. **Edit profile, publications, experience, projects & talks**
   - `src/data/profile.ts` — bio, research interests, social links, skills, education
   - `src/data/publications.ts` — papers, venue badges, arXiv links, BibTeX entries
   - `src/data/experience.ts` — work experience & inline links
   - `src/data/projects.ts` — open-source projects & talks

3. **Write a new blog post / technical note**
   - Add a `.md` file in `src/content/writing/` (use `notes-on-rlvr-tool-use-agents.md` as a template; supports inline `$...$` and display `$$...$$` LaTeX math plus fenced code blocks).
   - Set `draft: true` in frontmatter to hide a post until you're ready to publish.

## Deploying to `https://srini-98.github.io`

1. Create a public GitHub repository named **`Srini-98.github.io`** under your `Srini-98` account.
2. Push this project to the `main` branch:

   ```bash
   git init -b main
   git add .
   git commit -m "Initial personal site"
   git remote add origin https://github.com/Srini-98/Srini-98.github.io.git
   git push -u origin main
   ```

3. In your GitHub repo, go to **Settings → Pages → Build and deployment** and set **Source** to **GitHub Actions**.
4. Every push to `main` will trigger `.github/workflows/deploy.yml` and publish to `https://srini-98.github.io`.
