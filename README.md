# Apex Gym & Fitness - Web Application

A modern athletic gym and fitness club website built with React 19, TypeScript, Vite, Tailwind CSS, and Motion.

## 🚀 How to Enable GitHub Pages (Fix Blank Screen)

If your site shows a blank or white screen on GitHub Pages, it is because GitHub is attempting to serve the raw TypeScript files instead of the compiled `dist/` bundle.

### Option 1: Automatic Deployment with GitHub Actions (Recommended)

1. Push this repository to your GitHub account.
2. Go to your repository on GitHub.
3. Click **Settings** (top tab) -> **Pages** (left sidebar).
4. Under **Build and deployment** > **Source**, change the dropdown from *"Deploy from a branch"* to **"GitHub Actions"**.
5. That's it! The included `.github/workflows/deploy.yml` will automatically build the project and deploy it to your live GitHub Pages URL.

---

### Option 2: 1-Step Command Deployment (`npm run deploy`)

If you prefer building and pushing directly from your terminal:
1. Run:
   ```bash
   npm run deploy
   ```
   *(This automatically builds the project and publishes the `dist` folder to your `gh-pages` branch).*
2. In GitHub, go to **Settings > Pages**, select **Source: Deploy from a branch**, and choose **Branch: `gh-pages` / (root)**.

---

## 🛠️ Local Development

```bash
npm install
npm run dev
```

The app will be available at `http://localhost:3000`.
