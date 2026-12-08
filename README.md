# RJN4India Official Website

Static HTML/CSS/JS website for **RJN4India**, structured for GitHub Pages deployment now and seamless migration to PHP later.

## Official Links
- **Website:** https://www.rjn4india.org
- **Facebook:** https://www.facebook.com/rjn4india
- **Instagram:** https://www.instagram.com/rjn4india/
- **YouTube:** https://www.youtube.com/@RJN4India

## Folder Structure
```text
RJN4india/
├── index.html              # Home page (GitHub Pages entry)
├── about.html              # About Party, Vision & Mission
├── leadership.html         # Party Leadership / Team
├── manifesto.html          # Manifesto / Policies / Agenda
├── news.html               # News, Press Releases & Events
├── gallery.html            # Photo Gallery & YouTube Videos
├── join.html               # Join Party / Membership / Volunteer
├── contact.html            # Contact Us & Party Offices
├── partials/               # Shared header & footer (later PHP includes/)
│   ├── header.html
│   └── footer.html
├── data/
│   └── config.json         # Social links & site config
└── assets/
    ├── css/                # Modular stylesheets (style, layout, components, responsive)
    ├── js/                 # Vanilla JS (main, forms)
    ├── images/             # logo, banners, leadership, gallery, icons
    ├── fonts/              # Custom/Hindi fonts
    └── docs/               # Downloadable PDFs (Manifesto, Constitution)
```

## Future PHP Migration Notes
1. Rename root `*.html` files to `*.php` and `partials/*.html` to `partials/*.php` (or `includes/*.php`).
2. Replace static header/footer blocks with `<?php include 'partials/header.php'; ?>` and `<?php include 'partials/footer.php'; ?>`.
3. Keep all asset paths relative (`assets/css/...`, `assets/images/...`) so nothing breaks between GitHub Pages and PHP hosting.
4. Connect `join.html` and `contact.html` forms to PHP handlers (e.g., `handlers/join-submit.php`, `handlers/contact-submit.php`).
