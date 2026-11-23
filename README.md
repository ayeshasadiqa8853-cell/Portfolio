# Ayesha Sadiqa: Portfolio
Static site: HTML, CSS, vanilla JS, Three.js, GSAP (all from CDNs, no build step).

## 1. Add your CV (required)
Place your PDF at `assets/Ayesha-Sadiqa-CV.pdf`. The Download/View buttons point there and will 404 until it exists.

## 2. Run locally
`cd portfolio && python -m http.server 8000`, then open http://localhost:8000 (or use the VS Code "Live Server" extension).

## 3. EmailJS setup
1. Create a free account at emailjs.com and add an Email Service (Gmail) → copy the **Service ID**.
2. Create an Email Template using these variables: `{{from_name}}`, `{{reply_to}}`, `{{subject}}`, `{{message}}`. Set "To email" to your address → copy the **Template ID**.
3. Account → General → copy your **Public Key**.
4. Paste all three into the `EMAILJS` object at the top of `js/main.js`.
Until configured, the form shows an honest "not configured" error and never fakes success.

## 4. GitHub upload
```
git init && git add . && git commit -m "Initial portfolio"
git branch -M main
git remote add origin https://github.com/<your-username>/<repo>.git
git push -u origin main
```

## 5. Netlify deploy
Option A: app.netlify.com → Add new site → Deploy manually → drag the `portfolio` folder.
Option B: Import from GitHub; build command empty, publish directory `.`.

## Notes
Verify the GitHub URL in `index.html` (search `github.com`). Projects 4-8 are labelled concept projects with no links.
