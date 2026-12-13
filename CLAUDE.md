# Educational Game Shelf: rules for building games

This repo is a public website (GitHub Pages) of learning games for kids in
kindergarten to grade 5, played mostly on tablets. Anything committed here is
visible to the whole internet, forever (git history keeps deleted files).
Follow every rule below when adding or changing a game.

## 1. Privacy and safety (never break these)

- **No secrets.** Never put API keys, tokens, passwords or `.env` contents in any
  file, commit message or code comment. Keys (for example the fal.ai key) live
  outside the repo and are only used on the build machine to make art.
- **Games never call paid or private APIs from the page.** No `fetch` to fal.ai,
  OpenAI, Anthropic or any service that needs a key. Generate art ahead of time,
  save the files into the game's folder, and load them by relative path.
- **No personal information.** No real names of children or family members, no
  school, teacher, town, address, phone, email, birthday, IEP or health details,
  and no photos of real people. Use made-up names in stories and word problems.
  A pet's first name is fine only if the owner asked for it.
- **Commit as `andersonian <andersonian@users.noreply.github.com>`.** Never use a
  personal email or full name in commits.
- **No tracking, ads, accounts, chat or sign-up.** No analytics scripts, cookies,
  third-party embeds, or ways for players to message anyone.
- **No outside links in gameplay** a child can tap by accident.
- **Kid-appropriate content only (ages 5–11).** Silly is fine (socks, burps,
  boogers); no violence beyond cartoon bopping, nothing scary or mean, no
  real-world brands. Specifically:
  - **No blood or gore.** Hits and defeats make a white or gold sparkle "poof",
    never red splatter or red particles flying off a character.
  - **No scary or dark enemies:** no skeletons, zombies, demons, devils,
    reapers, scythes, skulls, glowing red eyes or fangs. Use slimes, bats with
    friendly faces, robots, ghosts that look silly, dragonlings, grumpy clouds.
  - **Gentle words:** "bop", "KO", "pop", "zap", "out of hearts"; never "kill",
    "die", "dead", "blood" or "murder" in anything a player can read. No
    weapons-of-war words ("bombs that blow up crowds", guns); cartoon items like
    pencil darts, confetti poppers, water balloons or magic bolts are fine.
  - **No religious or edgy phrases** ("god mode", swear words, even mild ones).
- **Original characters only.** Don't use or closely imitate characters or names
  from existing games, shows or movies.
- **Keep AI-provenance labels** that image or video tools embed in files. Strip
  camera EXIF and GPS metadata from any image.

## 2. Repo layout

```
index.html               home page: icon, description and Play button per game (GAMES list)
icons/<game>.svg         square icon shown on the home page beside the Play button
<game>/index.html        the game, self-contained (one folder per game)
<game>/art, video, ...   the game's own assets, loaded by relative path
tools/check.py           safety and structure check, run before every commit
```

- Folder names are `lowercase-with-dashes` and become the URL:
  `https://andersonian.github.io/educational-game-shelf/<game>/`.
- Use relative paths only (`art/bg.jpg`, never `/art/bg.jpg` or a full URL),
  because the site lives under `/educational-game-shelf/`.
- Outside hosts allowed: Google Fonts, and cdnjs or jsDelivr for a pinned
  library. Anything else must be copied into the game folder.

## 3. Adding a new game: checklist

1. Create `<game>/index.html` (plus any assets in that folder).
2. **Saving:** use your own localStorage key named after the folder, e.g.
   `'<game>-save'`. All games share one website, so a shared key would let one
   game erase another's progress. Wrap every storage call in try/catch.
3. Draw a simple square icon as `icons/<game>.svg`: `viewBox="0 0 64 64"`, a
   rounded coloured tile (`rx="16"`) with one bold, recognisable shape from the
   game. Plain shapes only: no text longer than 3 characters, no outside images.
4. Add one line to `GAMES` in the root `index.html`:
   `['<game>','Title','One or two plain sentences.',[['math','Skill'],['','Grade 2']]]`.
   Tag kinds: `math`, `reading`, `play`, or `''` for a plain grey tag.
5. Add a row to the table in `README.md`.
6. Run `python3 tools/check.py` and fix everything it reports.
7. Load the game in a headless browser: no console errors, it starts, and a
   right and a wrong answer both work.
8. Commit, push to `main`; GitHub Pages rebuilds in about a minute.

## 4. How games should feel

- **Tablet first:** tap targets at least 56px (answer buttons bigger), no hover-
  only controls, no pinch-zoom needed, works in portrait and landscape. Support
  arrow keys and Enter too.
- **Readable:** body text 18px+, high contrast, short sentences for early readers.
- **Kind feedback:** a wrong answer shows the right one and how to get it; the
  question comes back later. Never take away earned rewards for a wrong answer.
- **Accurate math:** match the stated grade level (US Common Core). Check every
  generated problem and every answer choice; the right answer must appear
  exactly once and wrong choices should be believable mistakes.
- **Sound** only starts after the player taps; give a mute option for long games.
- **Motion:** respect `prefers-reduced-motion`.
- **Works offline** once loaded: no network calls during play.
- **No `alert`, `confirm` or `prompt`:** build dialogs into the page.
- **Grown-ups panel** (optional): a passcode keypad keeps kids out of test tools.
  The passcode is visible in the source, so it is a kid-lock, not security; never
  put anything private behind it.

## 5. When updating a game that also exists as a Claude artifact

The repo copy is the published one. After changing the artifact, copy its files
into the game's folder, re-apply repo-only changes (such as a renamed storage
key), run `tools/check.py`, then commit.
