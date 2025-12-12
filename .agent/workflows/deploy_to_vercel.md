---
description: How to deploy the Meaning Miles application to Vercel
---

# Deploying to Vercel

There are two main ways to deploy to Vercel: using the Vercel CLI directly from your terminal, or connecting a GitHub repository.

## Option 1: Using GitHub (Recommended)

This is the most robust method. Every time you push code to GitHub, Vercel will automatically redeploy your site.

1.  **Initialize Git (if not done):**
    ```bash
    git init
    git add .
    git commit -m "Initial commit of Meaning Miles"
    ```

2.  **Create a Repo on GitHub:**
    Go to [GitHub.com/new](https://github.com/new) and create a new repository (e.g., `meaning-miles`).

3.  **Link and Push:**
    Follow the instructions shown by GitHub to push your existing repository:
    ```bash
    git remote add origin https://github.com/YOUR_USERNAME/meaning-miles.git
    git branch -M main
    git push -u origin main
    ```

4.  **Connect in Vercel:**
    - Go to [Vercel.com](https://vercel.com).
    - Click **"Add New..."** > **"Project"**.
    - Select your GitHub repository.
    - Click **"Deploy"**.

## Option 2: Using Vercel CLI (Fastest for testing)

If you just want to see it live immediately without setting up a remote GitHub repo yet.

1.  **Install Vercel CLI:**
    ```bash
    npm i -g vercel
    ```

2.  **Login:**
    ```bash
    vercel login
    ```
    (Follow the instructions to log in via browser).

3.  **Deploy:**
    Run this command in your project folder:
    ```bash
    vercel
    ```
    - Accept default settings (Keep pressing Enter).
    - Wait for the "Production: [link]" URL.

## Important Note on Environment Variables

If your project uses any `.env` keys (API keys, etc.), remember to add them in the Vercel Dashboard under **Settings > Environment Variables**.

# How to Update Your Site

Since you connected your project via GitHub (Option 1), updating is very simple. Vercel watches your repository for changes.

**The Workflow:**

1.  **Make Changes:** Edit your code locally on your computer.
2.  **Save & Commit:**
    ```bash
    git add .
    git commit -m "Descripción de tus cambios (ej: actualizar color del footer)"
    ```
3.  **Push to Cloud:**
    ```bash
    git push
    ```

**That's it!**
Vercel will detect the new commit on GitHub and automatically start building the new version. In 1-2 minutes, your changes will be live. You don't need to do anything inside Vercel.
