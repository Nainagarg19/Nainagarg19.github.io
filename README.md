# Portfolio Website

A modern, fully centralized portfolio site. Static, no build step.

## 🏗️ Structure

```
root/
├── index.html     # HTML template (no hardcoded content)
├── styles.css     # Styling (responsive + dark mode)
├── script.js      # Dynamic rendering and UI logic
├── config.js      # Single source of truth for all content
├── assets/        # Images, PDFs
└── favicons/      # Favicon set and webmanifest
```

### Highlights
- **Single-config content**: edit everything in `config.js`
- **Dynamic UI**: experience/projects rendered from config
- **Icons via SVG sprite**: defined once, reused everywhere
- **Responsive + dark mode**
- **SEO tags** filled from config at runtime

---

## 🚀 Local Preview

Use any static server (don’t open the file directly).

PowerShell (Windows):
```powershell
cd C:\Users\gulva\Desktop\CODE\Nainagarg19.github.io
python -m http.server 8000
```
Then open: `http://localhost:8000`

---

## 📝 Customize Content

Edit `config.js`. Key sections:
- `name`, `title`, `specialization`, `availableForWork`
- `navigation`: labels and ordering
- `aboutMe`: greeting, bio, `profileImage`
- `links`: `linkedin`, `github`, `leetcode`, `email`, `resume`
- `experience`: timeline entries; `highlights` is a list of bullet points (wrap text in `**` for bold)
- `projects`: list with `title`, `description`, `tags`, `image`, `githubUrl`, `liveUrl`
- `seo`: title, description, author, og image

Behavioral note: The "Preview" button in Projects shows only when `liveUrl` is provided. If empty/omitted, only the "Code" button is shown.

---

## 🔧 Tech Details
- Vanilla JS; no frameworks or bundlers
- IntersectionObserver for active nav
- Canvas animations (stars, grid)
- Meta/OG/Twitter tags populated from `config.js`

---

## 📝 License
MIT — free to use and adapt.

---

Built with vanilla JavaScript. No frameworks. No build tools. ✨
