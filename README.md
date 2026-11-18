# Jake Katz personal site

This project is a customizable Next.js site. The code and content live in GitHub; Vercel builds and hosts the site after updates are pushed to the production branch. The interface uses TypeScript, React, and CSS variables, so pages, interactions, and the visual theme can all be adjusted.

## Pages

- `/` — existing homepage content and ideas
- `/books` — a responsive cover gallery of Jake’s book list
- `/music` — a cover gallery with click-to-play previews and listening links
- `/podcasts` — podcast collection template, with no autoplay
- `/people` — people collection landing page
- `/interests` — intentionally left open for Jake to organize
- `/contact` — email link

The homepage text and structure live in `app/page.tsx`; book, music, podcast, and principle data live in `content/site-data.ts`. Add a book’s `coverUrl` or a song’s `artworkUrl`, `previewUrl`, and service links there. Music previews begin only when a visitor presses the play control. Shared layout and navigation live in `components/`. Global type and color settings are CSS variables near the top of `app/globals.css`.

## Run it on your computer

Install [Node.js 20.9 or later](https://nodejs.org/), then open this folder in VS Code.

1. Open **Terminal → New Terminal** in VS Code.
2. Run `npm install` once to install the listed packages.
3. Run `npm run dev` to start the preview.
4. Open `http://localhost:3000` in your browser.
5. Stop the preview by pressing `Ctrl+C` in the terminal.

The Next.js App Router uses the `app/` folder for page routes. Create another folder such as `app/writing/` with a `page.tsx` file to add a new page.

## Upload this folder to GitHub

GitHub Desktop is the easiest path for this existing local Git folder:

1. Install and open [GitHub Desktop](https://desktop.github.com/) and sign in.
2. Select **File → Add Local Repository** and choose this `Website` folder.
3. In the Changes view, enter `Build customizable personal website` as the summary.
4. Select **Commit to master** (that is the current local branch in this folder).
5. Select **Publish repository** and choose public or private.

Publishing in GitHub Desktop creates the remote repository and pushes the commit. This project has no GitHub remote yet; no code has been uploaded.

## Connect GitHub to Vercel

1. Sign in to [Vercel](https://vercel.com/) and choose **Add New → Project**.
2. Import the GitHub repository you just published.
3. Let Vercel detect Next.js. Leave the build and output settings at their defaults.
4. Select **Deploy**. Vercel will provide a URL ending in `vercel.app`.
5. Vercel will watch the connected GitHub branch. Each push to the production branch triggers a new deployment; pushes to other branches can create previews. After deployment finishes, the live site reflects the new code.

## Connect `jakekatz.com`

First deploy to the Vercel preview URL and review it. Connecting `jakekatz.com` requires changing the domain's DNS settings so Vercel serves the homepage. That would replace WordPress as the public front end at that domain. WordPress hosting and content remain separate; no WordPress settings or DNS records have been changed. If you want to keep editing content in WordPress, the Next.js site can be connected to the WordPress REST API. If you prefer to edit content in GitHub, keep updating `content/site-data.ts` and the page files instead.

## Content and Supabase

You chose to edit content in code on GitHub. Books, music, podcasts, and principles are data-driven in `content/site-data.ts`. Edit the data, commit, and push; Vercel will rebuild the site automatically. Music previews are started by the visitor. Podcasts do not play automatically.

Supabase is not connected yet because you chose to store and edit content in GitHub. Add Supabase later if you want data to change without a code update, private editing, accounts, or other database features. Never commit Supabase secret keys to GitHub.

## Notes

- `static-draft/` is an earlier HTML prototype and is ignored by Git. The active app is at the repository root.
- The repo currently has no GitHub remote. Publishing it from GitHub Desktop is the next step.
