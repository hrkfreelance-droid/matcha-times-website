#!/usr/bin/env python3
"""
MATCHA TIMES static site builder (V2).
Stitches shared head/header/footer around each page's body content and
writes plain, dependency-free static HTML into /en/. One-time local
build step — the output requires no server-side runtime to host.
"""
import os

ROOT = os.path.dirname(os.path.abspath(__file__))
OUT_DIR = os.path.join(ROOT, "en")

NAV = [
    ("index.html", "Home"),
    ("menu.html", "Menu"),
    ("story.html", "Story"),
    ("locations.html", "Locations"),
    ("fc.html", "Franchise"),
    ("contacts.html", "Contact"),
]

SITE_NAME = "MATCHA TIMES"
SITE_TAGLINE = "Thank you so matcha."


def head(title, description, canonical):
    return f"""<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{title} · {SITE_NAME}</title>
<meta name="description" content="{description}">
<link rel="canonical" href="https://www.matchatimes.example/en/{canonical}">
<link rel="icon" type="image/png" href="../assets/img/brand/emblem-dark.png">
<link rel="apple-touch-icon" href="../assets/img/brand/emblem-dark.png">
<meta name="theme-color" content="#042615">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,400;0,9..144,500;0,9..144,600;1,9..144,500&family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="../css/tokens.css">
<link rel="stylesheet" href="../css/base.css">
<link rel="stylesheet" href="../css/components.css">
<link rel="stylesheet" href="../css/motion.css">
<link rel="stylesheet" href="../css/pages.css">
<meta property="og:title" content="{title} · {SITE_NAME}">
<meta property="og:description" content="{description}">
<meta property="og:type" content="website">
<meta property="og:locale" content="en_US">
</head>
"""


def header(active):
    links = []
    for href, label in NAV:
        current = ' aria-current="page"' if href == active else ""
        links.append(f'<li><a href="{href}"{current}>{label}</a></li>')
    links_html = "\n        ".join(links)
    return f"""<div class="scroll-progress" aria-hidden="true"></div>
<a class="skip-link" href="#main">Skip to content</a>
<header class="site-header" data-scrolled="false">
  <div class="container">
    <a href="index.html" class="brand-mark">
      <img src="../assets/img/brand/emblem-dark.png" alt="" width="34" height="34">
      <span>{SITE_NAME}</span>
    </a>
    <nav class="nav-primary" id="primary-nav" data-open="false" aria-label="Primary">
      <ul>
        {links_html}
      </ul>
      <div class="nav-cta">
        <span class="lang-indicator" aria-label="Site language: English">EN</span>
        <a class="btn btn-primary" href="contacts.html">Contact</a>
      </div>
    </nav>
    <button class="nav-toggle" aria-label="Open menu" aria-expanded="false" aria-controls="primary-nav">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M3 6h18M3 12h18M3 18h18"/></svg>
    </button>
  </div>
</header>
<div class="nav-scrim" data-open="false"></div>
"""


def footer():
    return f"""<footer class="site-footer">
  <div class="container">
    <div class="footer-grid">
      <div class="footer-brand">
        <img src="../assets/img/brand/wordmark-white.png" alt="{SITE_NAME}" height="40">
        <p>Authentic Japanese matcha, poured for everyday life.</p>
      </div>
      <div class="footer-col">
        <h4>Explore</h4>
        <ul>
          <li><a href="menu.html">Menu</a></li>
          <li><a href="story.html">Story</a></li>
          <li><a href="locations.html">Locations</a></li>
        </ul>
      </div>
      <div class="footer-col">
        <h4>Business</h4>
        <ul>
          <li><a href="fc.html">Franchise</a></li>
          <li><a href="contacts.html">Media &amp; Press</a></li>
          <li><a href="contacts.html">Collaborations</a></li>
        </ul>
      </div>
      <div class="footer-col">
        <h4>Say hello</h4>
        <ul>
          <li><a href="contacts.html">Contact form</a></li>
          <li><a href="locations.html">Find a store</a></li>
          <li><a href="https://www.instagram.com/matchatimes.jp/" target="_blank" rel="noopener">Instagram</a></li>
        </ul>
      </div>
    </div>
    <div class="footer-bottom">
      <span>© {SITE_NAME} Co., Ltd. · 2-4-11 Honcho, Nakano-ku, Tokyo 164-0012, Japan</span>
      <span>{SITE_TAGLINE}</span>
    </div>
  </div>
</footer>
<script src="../js/main.js"></script>
<script src="../js/motion.js"></script>
</body>
</html>
"""


def page(active, title, description, body):
    return head(title, description, active) + "<body>\n" + header(active) + f'<main id="main">\n{body}\n</main>\n' + footer()


REDIRECT_TMPL = """<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta http-equiv="refresh" content="0; url={target}">
<link rel="canonical" href="{target}">
<title>{title} · MATCHA TIMES</title>
</head>
<body>
<p>This page has moved. <a href="{target}">Continue to {label}</a>.</p>
</body>
</html>
"""


def write(filename, content):
    path = os.path.join(OUT_DIR, filename)
    with open(path, "w", encoding="utf-8") as f:
        f.write(content)
    print("wrote", path)


from pages_content import PAGES  # noqa: E402

# Legacy URLs preserved as redirects into the new information architecture.
REDIRECTS = {
    "about.html": ("story.html", "the Story page"),
    "gallery.html": ("story.html#photo-story", "the Story page"),
}

if __name__ == "__main__":
    os.makedirs(OUT_DIR, exist_ok=True)
    for slug, (title, description, body) in PAGES.items():
        write(slug, page(slug, title, description, body))
    for old, (target, label) in REDIRECTS.items():
        write(old, REDIRECT_TMPL.format(target=target, title="Moved", label=label))
    print("Build complete.")
