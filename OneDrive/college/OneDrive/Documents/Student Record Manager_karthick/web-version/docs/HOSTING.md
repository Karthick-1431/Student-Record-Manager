# Free Hosting Guide

## Static-site overview

This project is made of static HTML, CSS, and JavaScript files. There is no backend or build step. Upload the contents of `web-version/` to a static host, keeping the `css/` and `js/` folders beside `index.html`.

Each visitor's data stays in that visitor's own browser storage. Hosting does not create shared student records or a central database.

## Before deploying

1. Confirm `index.html`, `css/style.css`, and `js/script.js` are in the expected relative locations.
2. Open `index.html` locally and try add, edit, delete, search, sort, export, and import.
3. Remove any test data from your browser if appropriate; data is stored locally, not in the published files.
4. Do not upload private student information. The static application is not an authenticated or centrally managed student database.
5. Keep the documented relative paths and include all three project folders/files.

## Option A: GitHub Pages

1. Sign in to GitHub and create a new repository. For a project site, use a name such as `student-record-manager`.
2. Put the **contents** of `web-version/` at the repository root, so `index.html` is at the top level.
3. Initialize Git and push the files using the commands in [Basic Git commands](#basic-git-commands).
4. In the repository, open **Settings → Pages**.
5. Under **Build and deployment**, choose **Deploy from a branch**, select `main` and the `/ (root)` folder, then save.
6. Wait for the deployment. The usual project URL format is:

   `https://YOUR-USERNAME.github.io/REPOSITORY-NAME/`

For a user site repository named `YOUR-USERNAME.github.io`, the URL is usually `https://YOUR-USERNAME.github.io/`.

## Option B: Netlify

### Drag-and-drop deploy

1. Sign in to Netlify and open the team dashboard.
2. Choose **Add new site** / **Deploy manually** (the exact label can vary).
3. Drag the `web-version/` folder, or a ZIP containing its contents, into the deploy area.
4. Netlify publishes the site and gives it a `*.netlify.app` address. Open that URL and test the app.

### Git-based deploy

1. Push the project to a GitHub, GitLab, or Bitbucket repository.
2. In Netlify, choose **Add new site → Import an existing project** and connect the repository.
3. Select the repository and branch.
4. Set the publish directory to the folder containing `index.html` (for this repository layout, `web-version`). Leave the build command empty.
5. Deploy. Future pushes to the selected branch trigger a new deploy.

## Option C: Vercel

1. Push the project to a GitHub repository.
2. Sign in to Vercel and choose **Add New → Project**.
3. Import the GitHub repository and select the correct root directory. Choose `web-version` if the project is in that subfolder.
4. No build command or output directory is needed for plain static files; if asked, configure the project to serve the selected folder as static content.
5. Click **Deploy**. Vercel provides a `*.vercel.app` URL.
6. Verify that `index.html` opens and the stylesheet and script load.

## Basic Git commands

Run these commands from the `web-version` directory. Replace the example remote with your repository URL:

```bash
git init
git add .
git commit -m "Add Student Record Manager web app"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/REPOSITORY-NAME.git
git push -u origin main
```

If Git is already initialized, skip `git init`. If `origin` already exists, update it with `git remote set-url origin YOUR-REPOSITORY-URL` instead of adding it again.

## Updating the live site

1. Edit and test the local files.
2. Save and push the changes:

   ```bash
   git add .
   git commit -m "Update Student Record Manager"
   git push
   ```
3. Git-based GitHub Pages, Netlify, and Vercel deployments publish the new commit automatically. A manual Netlify drag-and-drop deploy must be uploaded again.
4. Refresh the published page. If old assets remain visible, try a hard refresh or wait for the host's deployment to finish.

## Optional custom domain

1. Buy or use a domain from a domain registrar.
2. Open the hosting project's domain settings and add the domain.
3. Follow the host's displayed DNS instructions (commonly a CNAME for a subdomain or A/AAAA records for an apex domain).
4. Wait for DNS propagation and enable the host's HTTPS certificate.
5. Test both the custom URL and asset loading. Do not guess DNS values; copy the current values shown by the provider.

## Common problems

| Problem | Likely cause and fix |
|---|---|
| 404 page | Confirm the deployed folder contains `index.html` at its publish root. On GitHub Pages, check the selected branch and folder in **Settings → Pages** and wait for the deployment to complete. |
| CSS does not load | Keep the relative path `css/style.css` and the `css` folder beside `index.html`. Check capitalization; paths can be case-sensitive on hosting providers. |
| JavaScript does not load | Keep `js/script.js` at the matching relative path and inspect the browser developer console for loading errors. |
| Data looks different on another device or domain | `localStorage` is per browser and per origin (scheme, host, and port). It is not uploaded or synchronized. Export a CSV on one browser and import it on the other to transfer records. |
| A local file cannot save records | Browser privacy settings may restrict storage for `file://` pages. Try opening the folder with VS Code Live Server or a static host; storage remains local to that browser origin. |
| Imported CSV is rejected | Use the Java-compatible headerless five-column format `id,name,age,course,marks`; remove duplicate IDs and commas or line breaks from names and courses. The import is all-or-nothing. |

## Data and privacy note

The hosted files do not receive student records. Each visitor's records remain in that visitor's browser `localStorage`. Clearing browser site data, switching browsers, or changing the site origin may make those records unavailable. Use **Export CSV** for a portable backup.
