# Connect GoDaddy Domain to Your Site (GitHub Pages)

Your project is built as a **static export** and deploys to **GitHub Pages** via GitHub Actions. Then you point your GoDaddy domain to GitHub Pages.

---

## Step 1: Enable GitHub Pages (Actions)

1. Go to your repo: **https://github.com/BarathCommits/TitanStreetTraders**
2. Click **Settings** → **Pages** (left sidebar under "Code and automation").
3. Under **"Build and deployment"**, set **Source** to **GitHub Actions**.

---

## Step 2: Push and let the workflow run

1. Push your code (including `.github/workflows/deploy-pages.yml`) to the **main** branch.
2. Open the **Actions** tab. The "Deploy to GitHub Pages" workflow will run, build the static site, and deploy it.
3. When it finishes (green check), the site is live at `https://BarathCommits.github.io/TitanStreetTraders/` (or your custom domain once set).

---

## Step 3: Add your GoDaddy domain in GitHub

1. In the repo: **Settings** → **Pages**.
2. In **"Custom domain"**, enter your GoDaddy domain (e.g. `yourdomain.com`).
3. Click **Save**. GitHub will show the DNS records to add at GoDaddy.

---

## Step 4: Point GoDaddy DNS to GitHub Pages

1. Log in at **[godaddy.com](https://www.godaddy.com)** → **My Products** → your domain → **DNS**.
2. Add the records GitHub shows. Typically:
   - **A** records for **@**: `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
   - **CNAME** for **www**: `BarathCommits.github.io` (or the value GitHub shows)
3. Save. DNS can take a few minutes up to 48 hours.

---

## Step 5: Enforce HTTPS

In **Settings** → **Pages**, enable **Enforce HTTPS** once DNS is working.

---

## Summary

| Where     | Action |
|----------|--------|
| **Repo** | Static export + GitHub Actions build and deploy to Pages. |
| **GitHub** | Settings → Pages → Source: **GitHub Actions**; add **Custom domain**. |
| **GoDaddy** | Add A and CNAME records as shown in GitHub. |

**Reference:** [GitHub Pages – Custom domain](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site)
