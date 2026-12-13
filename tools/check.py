#!/usr/bin/env python3
"""Safety and structure check for the Educational Game Shelf.

Run before every commit:   python3 tools/check.py
Exits non-zero if anything needs fixing.

Checks
  1. No secrets: API keys, tokens, private keys, .env files.
  2. No personal info: email addresses, phone numbers, street addresses,
     plus any words listed in a local, git-ignored file named .private-words
     (one per line: family names, your address, school names...).
     That file is never committed, so the words stay private.
  3. No hidden photo metadata (EXIF, GPS) in images.
  4. Every game folder has index.html and an icons/<game>.svg, and is listed
     in the home page's GAMES list.
  5. No two games share a localStorage key (they share one website).
  6. Pages only load from allowed outside hosts (fonts).
"""
import os, re, sys, glob

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
os.chdir(ROOT)

TEXT = re.compile(r"\.(html|js|css|json|md|txt|svg|py|yml|yaml)$")
SKIP_DIRS = {".git", "node_modules"}
ALLOWED_HOSTS = {"fonts.googleapis.com", "fonts.gstatic.com", "www.w3.org", "github.com",
                 "andersonian.github.io", "cdnjs.cloudflare.com", "cdn.jsdelivr.net"}

SECRETS = [
    (r"[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}:[0-9a-f]{32}", "fal.ai key"),
    (r"\bsk-[A-Za-z0-9_-]{16,}", "API secret key"),
    (r"\bgh[pousr]_[A-Za-z0-9]{30,}", "GitHub token"),
    (r"\bAKIA[0-9A-Z]{16}\b", "AWS key"),
    (r"\bAIza[0-9A-Za-z_-]{35}\b", "Google API key"),
    (r"-----BEGIN [A-Z ]*PRIVATE KEY", "private key"),
    (r"(?i)\b(api[_-]?key|secret[_-]?key|access[_-]?token|auth[_-]?token|fal[_-]?key)\b\s*[:=]\s*[\"'][^\"']{8,}", "hard-coded credential"),
    (r"(?i)authorization['\"]?\s*:\s*['\"]?(key|bearer)\s+\S{8,}", "auth header with a value"),
]
PERSONAL = [
    (r"[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}", "email address"),
    (r"(?<![\d.])\(?\d{3}\)?[-. ]\d{3}[-. ]\d{4}(?![\d.])", "phone number"),
    (r"\b\d{2,5} [A-Z][a-z]+ (St|Street|Ave|Avenue|Rd|Road|Ln|Lane|Dr|Drive|Way|Ct|Court|Blvd)\b", "street address"),
]
OK_EMAIL = re.compile(r"noreply|example\.(com|org)|@users\.noreply\.github\.com")

problems = []
def bad(path, msg):
    problems.append(f"{path}: {msg}")

def files():
    for d, dirs, fs in os.walk("."):
        dirs[:] = [x for x in dirs if x not in SKIP_DIRS]
        for f in fs:
            yield os.path.join(d, f)[2:]

private = []
if os.path.exists(".private-words"):
    private = [w.strip() for w in open(".private-words", encoding="utf8") if w.strip() and not w.startswith("#")]

for path in files():
    name = os.path.basename(path)
    if name.startswith(".env") or name.endswith((".pem", ".key")):
        bad(path, "secret file must not be in the repo")
    if path in ("tools/check.py", ".gitignore"):
        continue
    if not TEXT.search(path):
        continue
    s = open(path, encoding="utf8", errors="replace").read()
    for pat, what in SECRETS:
        if re.search(pat, s):
            bad(path, f"looks like a {what}")
    for pat, what in PERSONAL:
        for m in re.finditer(pat, s):
            ctx = s[max(0, m.start() - 30):m.end() + 30]
            if what == "email address" and OK_EMAIL.search(m.group(0)):
                continue
            if what == "email address" and re.search(r"@\d|\.(png|jpg|webp|svg|css|js)\b", m.group(0)):
                continue
            bad(path, f"possible {what}: {m.group(0)!r}")
    for w in private:
        if re.search(r"\b" + re.escape(w) + r"\b", s, re.I):
            bad(path, "contains a word from .private-words (hidden here)")
    if path.endswith(".html"):
        for host in set(re.findall(r"(?:src|href)=[\"']https?://([^/\"']+)", s)) | set(re.findall(r"@import url\([\"']?https?://([^/\"')]+)", s)):
            if host not in ALLOWED_HOSTS:
                bad(path, f"loads from outside host {host} (games must work on their own)")
        if re.search(r"window\.claude|sendPrompt\(", s):
            bad(path, "uses a Claude-only feature that will not work on GitHub Pages")

# 2b. words kids can read: only check text shown on screen (HTML text and quoted strings with spaces)
UNSAFE = r"\b(blood\w*|bleed\w*|gore|gory|guts|kill(?:s|ed|ing)?|murder\w*|dead|death|die|died|dying|corpse\w*|skull\w*|skeleton\w*|zombie\w*|demon\w*|devil\w*|reaper\w*|scythe|hell|damn|stupid|idiot|shut up|guns?|rifle|pistol|grenade\w*|god mode)\b"
for path in glob.glob("*/index.html") + ["index.html"]:
    s = open(path, encoding="utf8", errors="replace").read()
    s = re.sub(r"<style[\s\S]*?</style>", "", s)
    shown = re.findall(r">([^<>{}]{3,})<", s) + re.findall(r"'([^'\n]{3,160})'", s) + re.findall(r'"([^"\n]{3,160})"', s) + re.findall(r"`([^`\n]{3,200})`", s)
    for t in shown:
        if not re.search(r"[A-Za-z]{2,} [A-Za-z]", t) and not re.match(r"^[A-Z][a-z]+[!.]?$", t):
            continue
        if re.search(r"[;{}=]|=>|\(\)", t):
            continue
        m = re.search(UNSAFE, t, re.I)
        if m:
            bad(path, f"not kid-safe wording {m.group(0)!r} in: {t.strip()[:70]!r}")

# 3. image metadata
try:
    from PIL import Image
    for f in glob.glob("**/*.jpg", recursive=True) + glob.glob("**/*.jpeg", recursive=True) + glob.glob("**/*.png", recursive=True) + glob.glob("**/*.webp", recursive=True):
        try:
            ex = Image.open(f).getexif()
            if len(ex):
                bad(f, "has EXIF metadata (may include camera, date or GPS); strip it")
        except Exception:
            pass
except ImportError:
    print("note: Pillow not installed, skipped image metadata check (pip install pillow)")

# 4-5. structure and storage keys
home = open("index.html", encoding="utf8").read()
listed = set(re.findall(r"^\s*\['([a-z0-9-]+)','", home, re.M))
keys = {}
for d in sorted(p for p in os.listdir(".") if os.path.isdir(p) and p not in SKIP_DIRS | {"icons", "tools", ".github"} and not p.startswith(".")):
    if not os.path.exists(f"{d}/index.html"):
        bad(d, "game folder has no index.html")
        continue
    if not re.fullmatch(r"[a-z0-9]+(-[a-z0-9]+)*", d):
        bad(d, "folder name must be lowercase-with-dashes")
    if not os.path.exists(f"icons/{d}.svg"):
        bad(d, f"missing icons/{d}.svg")
    if d not in listed:
        bad(d, "not listed in the GAMES list in the home page index.html")
    s = open(f"{d}/index.html", encoding="utf8", errors="replace").read()
    found = set(re.findall(r"localStorage\.(?:get|set|remove)Item\(\s*['\"`]([^'\"`$]+)", s))
    found |= set(re.findall(r"\b(?:KEY|STORE_KEY|SAVE_KEY|storageKey)\s*=\s*['\"`]([^'\"`]+)", s))
    for k in found:
        keys.setdefault(k, []).append(d)
for k, ds in keys.items():
    if len(ds) > 1:
        bad("storage", f"games {', '.join(ds)} share the localStorage key {k!r}; give each game its own")
for g in listed:
    if not os.path.isdir(g):
        bad("index.html", f"GAMES lists {g} but there is no {g}/ folder")

if problems:
    print("Problems found:")
    for p in problems:
        print("  -", p)
    sys.exit(1)
print(f"All clear: {len(listed)} games, no secrets or personal info found.")
