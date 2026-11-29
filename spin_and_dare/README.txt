Spin & Dare — Flask project
===========================

Run:
  python -m pip install flask
  python app.py
Open:
  http://127.0.0.1:5000

Folder structure:
  app.py
  templates/index.html
  static/style.css
  static/script.js

IMPORTANT — QUESTION BANKS:
The JavaScript includes the two required flat arrays, truthList and dareList,
with sample items only. The exact original Hebrew lists were not available in
the source material used to assemble this project. Replace the sample entries
with your original entries, preserving the array names and flat-array format.

The game code implements:
- 2–10 players, editable names, unique colors
- Chill/Hot selection per player, freely switchable at any time
- switching level cancels the current card and returns to Truth/Dare choice
- 10 consecutive completed Chill dares show an optional Hot suggestion
- per-player, per-level, per-type no-repeat tracking; skipped cards remain eligible
- Truth disabled after six consecutive completed Truth cards; forced Dare card
- penalty after three skips
- turn order and roulette, swipe switching, roulette anti-three-repeat rule
- two-player duel when the second player reaches four completed dares; remaining eligible players retain progress
- duel winner celebration
