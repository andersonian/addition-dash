# Game Shelf

Learning games for kids, each one a self-contained web page. Built for tablets: big buttons, no sign-up, progress saved in the browser.

**Play:** https://andersonian.github.io/addition-dash/

| Game | What it practices | Play |
|---|---|---|
| Addition Dash | Addition facts, 2-digit sums, ten frames and base-ten blocks | [/addition-dash/](https://andersonian.github.io/addition-dash/addition-dash/) |
| Division Dash | Division facts 1–12 and word problems | [/division-dash/](https://andersonian.github.io/addition-dash/division-dash/) |
| Remainder Rumble | Interpreting remainders in division word problems | [/remainder-rumble/](https://andersonian.github.io/addition-dash/remainder-rumble/) |
| Kirby's Puppy Days | Reading, dog facts and 2nd-grade math | [/kirbys-puppy-days/](https://andersonian.github.io/addition-dash/kirbys-puppy-days/) |
| Gario's Rainbow Run | Math word problems in a platformer | [/gario-rainbow-run/](https://andersonian.github.io/addition-dash/gario-rainbow-run/) |
| Gario's Silly Super Run | Just for fun: a 10-level platformer | [/gario-silly-super-run/](https://andersonian.github.io/addition-dash/gario-silly-super-run/) |
| Critter Quest | Just for fun: a critter-catching adventure | [/critter-quest/](https://andersonian.github.io/addition-dash/critter-quest/) |

## Layout

```
index.html            the Game Shelf home page (cards for every game)
thumbs/<game>.webp    title-screen thumbnail for each card
<game>/index.html     one folder per game, served at /<game>/
<game>/art, video     a game's own pictures and clips, where it has them
.nojekyll             serve files as-is (no Jekyll build)
```

## Adding a game

1. Make a folder named after the game in lowercase-with-dashes, e.g. `times-table-tower/`, and put the game in it as `index.html` along with any files it loads by relative path.
2. Add a 640×400 title-screen image as `thumbs/<folder>.webp`.
3. Add one line to the `GAMES` list in the root `index.html` and a row to the table above.
4. Give the game its own `localStorage` key (all games share one website, so two games using the same key would overwrite each other's saves).

GitHub Pages publishes the `main` branch from the repository root; a push goes live in about a minute.
