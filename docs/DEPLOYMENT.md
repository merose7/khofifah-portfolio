# Publish the portfolio

## Before you publish

- [ ] Read every page. You should be able to explain each sample in an interview.
- [ ] Confirm that the email address and LinkedIn link in `src/content/site.ts` may be public.
- [ ] Open the CV in `public/files/` and check every line.
- [ ] Run the three manual tests (TC-036 to TC-038) and record them in `src/content/qa/manual-results.ts`.
- [ ] Set `signOff` in `src/content/site.ts` after your review.
- [ ] Check that no employer documents, ID numbers or private files are in the folder.

## 1. Put the code on GitHub

Create an empty repository on your own GitHub account. Do not add a README there. Then run these commands in the project folder, with your own details:

```bash
git init -b main
git config user.name "Your Name"
git config user.email "your-github-email"
git add .
git status
git commit -m "Add portfolio website"
git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPOSITORY.git
git push -u origin main
```

Look at the list from `git status` before you commit. The two `git config` lines apply only to this project. They matter on a shared computer, where another name may be the default.

## 2. Connect Vercel

1. Sign in to [vercel.com](https://vercel.com) with GitHub.
2. Select **Add New**, then **Project**, and import the repository.
3. Keep the detected settings for Next.js. Check that the Node.js version is 22 or later.
4. Select **Deploy**.

## 3. Add the public address

1. In the Vercel project, open **Settings**, then **Environment Variables**.
2. Add `NEXT_PUBLIC_SITE_URL` with the address of the site, for example `https://your-project.vercel.app`, without a slash at the end.
3. Deploy again.

This variable is not a secret. It is used for the sitemap and the preview image in shared links.

The PDFs are created on your computer. To give them working links, build them with the same address:

```bash
NEXT_PUBLIC_SITE_URL=https://your-project.vercel.app npm run assets
```

In PowerShell, run `$env:NEXT_PUBLIC_SITE_URL="https://your-project.vercel.app"` first, then `npm run assets`. Commit and push the changed files.

## 4. Link the source code

After the repository is public, set `github` and `repoUrl` in `src/content/site.ts`. The case studies then link to the source files.

## 5. Check the live site

- Open each page from the menu, on a computer and a phone.
- Download the CV and one PDF.
- Select the email and LinkedIn links.
- Open an address that does not exist and check the not-found page.

## Other hosts

`npm run build` writes a complete static site to `out/`. Any static host works if it serves `/projects` from `projects.html` and uses `404.html` for unknown addresses. The site expects to be at the root of a domain.
