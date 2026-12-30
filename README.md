# Developer Portfolio (Static HTML5, CSS3, Vanilla JS)

A modern, minimalist, responsive developer portfolio built strictly with **HTML5**, **CSS3**, and **Vanilla JavaScript (ES6+)**. Zero frameworks, zero build steps, and zero backend dependencies—ready to deploy directly to **GitHub Pages**, **Netlify**, or **Vercel**.

## Folder Structure

```text
.
├── index.html                    # Semantic HTML5 structure & content
├── css/
│   └── style.css                 # Design tokens, glassmorphism, animations, responsive grid
├── js/
│   └── script.js                 # Theme toggle, mobile nav, typing effect, scroll spy, mailto form
├── assets/
│   ├── images/
│   │   ├── profile-placeholder.svg
│   │   ├── project-1.svg
│   │   ├── project-2.svg
│   │   ├── project-3.svg
│   │   └── project-4.svg
│   └── icons/
│       └── favicon.svg
└── README.md
```

## Customization Guide

### 1. Personal Information & Social Links
Open `index.html` and replace:
- **Name & Brand**: Search for `Joju Joseph Thumbi` and `&lt;JJT /&gt;` and replace with your name and initials.
- **Role / Typing Phrases**:
  - Update `.hero__role-static` in `index.html`.
  - Edit the `phrases` array inside `initTypingEffect()` in `js/script.js`.
- **Social Links**: Replace `https://github.com/yourusername`, `https://linkedin.com/in/yourusername`, `https://x.com/yourusername`, and `joju.thumbi@example.com` across the Hero, Contact, and Footer sections.

### 2. Profile & Project Images
- Replace `assets/images/profile-placeholder.svg` with your own photo (e.g., `assets/images/profile.jpg`) and update the `<img>` `src` and `alt` attributes in the `#about` section of `index.html`.
- Replace `assets/images/project-1.svg` through `project-4.svg` with screenshots of your projects, or add more `.project-card` blocks inside `.projects__grid`.

### 3. Technical Skills
In `index.html` under `#skills`:
- Edit any skill label or change its `data-level="92"` attribute (`0`–`100`) to adjust the animated progress bar width and percentage text.
- Add or remove `.skill-tag` pills under **Tools & Technologies** and **Other Technical Skills**.

### 4. Projects, Experience & Education
- **Projects (`#projects`)**: Update each `.project-card` title, description, tech list, `data-category` (`frontend`, `tooling`, `ui`), GitHub link, and Live Demo link.
- **Experience & Education (`#experience`)**: Edit or duplicate `.timeline-item` blocks to list your work history, internships, degree, and certifications.

### 5. Colors & Theme
Open `css/style.css` and edit the CSS custom properties in `:root` (dark theme, default) and `[data-theme="light"]` (light theme) to adjust background, text, and accent colors.

## Local Preview & Deployment

- **Local Preview**: Open `index.html` directly in any browser, or run any static file server (e.g. VS Code Live Server or `python -m http.server`).
- **GitHub Pages**: Push to a repository, go to **Settings → Pages**, and select the `main` branch root (`/`).
- **Netlify / Vercel**: Drag and drop the folder or connect the repository with no build command and `.` as the publish directory.
