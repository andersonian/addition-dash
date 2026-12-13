# Educational Game Shelf

Learning games for kids, each one a self-contained web page. Built for tablets: big buttons, no sign-up, progress saved in the browser.

> **About these games:** every game here was made with AI (Claude). Each one turns a kid's homework worksheet (addition facts, division, remainders, reading) into a game, so practice feels like play. The code and the art were AI-generated, then played, checked and edited by a parent before going up.

**Play:** https://andersonian.github.io/educational-game-shelf/

| Game | What it practices | Play |
|---|---|---|
| Addition Dash | Addition facts, 2-digit sums, ten frames and base-ten blocks | [/addition-dash/](https://andersonian.github.io/educational-game-shelf/addition-dash/) |
| Division Dash | Division facts 1–12 and word problems | [/division-dash/](https://andersonian.github.io/educational-game-shelf/division-dash/) |
| Remainder Rumble | Interpreting remainders in division word problems | [/remainder-rumble/](https://andersonian.github.io/educational-game-shelf/remainder-rumble/) |
| Kirby's Puppy Days | Reading, dog facts and 2nd-grade math | [/kirbys-puppy-days/](https://andersonian.github.io/educational-game-shelf/kirbys-puppy-days/) |
| Kirby: My Puppy | Reading, dog facts, dog care and 2nd-grade math, with a real-looking puppy | [/kirby-my-puppy/](https://andersonian.github.io/educational-game-shelf/kirby-my-puppy/) |
| Gario's Rainbow Run | Math word problems in a platformer | [/gario-rainbow-run/](https://andersonian.github.io/educational-game-shelf/gario-rainbow-run/) |
| Gario's Silly Super Run | Just for fun: a 10-level platformer | [/gario-silly-super-run/](https://andersonian.github.io/educational-game-shelf/gario-silly-super-run/) |
| Critter Quest | Just for fun: a critter-catching adventure | [/critter-quest/](https://andersonian.github.io/educational-game-shelf/critter-quest/) |

## Layout

```
index.html            the Game Shelf home page (cards for every game)
icons/<game>.svg      icon shown beside each game's Play button
<game>/index.html     one folder per game, served at /<game>/
<game>/art, video     a game's own pictures and clips, where it has them
.nojekyll             serve files as-is (no Jekyll build)
CLAUDE.md             rules for building and adding games
tools/check.py        safety and structure check
```

## Adding a game

1. Make a folder named after the game in lowercase-with-dashes, e.g. `times-table-tower/`, and put the game in it as `index.html` along with any files it loads by relative path.
2. Add a square icon as `icons/<folder>.svg` (64×64 viewBox, rounded coloured tile).
3. Add one line to the `GAMES` list in the root `index.html` and a row to the table above.
4. Give the game its own `localStorage` key (all games share one website, so two games using the same key would overwrite each other's saves).

5. Run `python3 tools/check.py` and fix anything it finds: it checks for keys, personal info, photo metadata, shared save keys and missing icons. For private words to watch for (family names, your town), list them in a `.private-words` file; it is git-ignored and never committed.

Full rules for building games, including for Claude, are in [CLAUDE.md](CLAUDE.md).

GitHub Pages publishes the `main` branch from the repository root; a push goes live in about a minute.
