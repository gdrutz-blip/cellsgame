# Micro Mission

A review game for Grade 8 Science, Unit 1: Cells (2022 Ontario curriculum, Strand B).
Students shrink down in a tiny craft and explore cells, from cell theory and the microscope to organelles,
tissues and organs, and diffusion and osmosis. Each lesson has a stop. A wrong answer sends the craft off course, with a hint.

Live site (once GitHub Pages is on): **https://gdrutz-blip.github.io/cellsgame/**
Teacher page: **https://gdrutz-blip.github.io/cellsgame/teacher/**

## Works at any point in the unit

- **We’ve learned up to** on the home screen opens only the stops taught so far.
- A lesson link sets it for the student’s device, for example `?upto=6` after Lesson 6.
  The teacher page lists the link for every lesson.
- Each stop can be played on its own (5 questions), or students take **the full trip** through every open stop.
  After Lesson 23 the full trip is a whole-unit review.
- **Classroom board** gives big text. **Two teams take turns** plays Team A against Team B.

| Lesson | Stop |
|---|---|
| 1 | Is It Alive? (cell theory) |
| 2 | Inside the Cell |
| 3 | Microscope Licence |
| 4 | Real Cells |
| 5 | Plant or Animal? |
| 6 | Cell City |
| 7 | Quiz Checkpoint (one question from each of Stops 1 to 6) |
| 8 | The Organelle Menu |
| 9 | Shape Fits the Job |
| 13 | One Cell or Many? |
| 14 | Cells, Cells and More Cells |
| 15 | Climb the Ladder |
| 16 | Diffusion and Osmosis |
| 17 | The Candy Lab |
| 18 | The Potato Lab |
| 19 | The News Desk |
| 22 | Second Checkpoint (one question from each of Lessons 13 to 19) |
| 23 | Home Base (read the data, review stations and the whole unit) |

Lessons 10 to 12 (Build-an-Organelle build days and the museum) and Lessons 20 and 21 have no stop: the News Desk is one period now. Lesson 24 is the unit test and Lesson 25 is a buffer day.
Questions from the Cells Quiz and the unit test are not copied into the game.

## Turn on GitHub Pages (one time)

1. In this repository, open **Settings → Pages**.
2. Under **Build and deployment**, set **Source** to **Deploy from a branch**.
3. Pick **main** and **/ (root)**, then **Save**.
4. After a minute or two the site is at https://gdrutz-blip.github.io/cellsgame/

## Changing questions

All questions are in `assets/js/questions.js`, grouped by stop. Each one names the lesson file it came from (`src`).
The stops, their lessons and the off-course messages are in `assets/js/stops.js`.

Check the questions after an edit:

```
node tests/check-questions.js
```

To try the site on your own computer, run `python3 -m http.server` in this folder and open http://localhost:8000.

## Privacy

Plain HTML, CSS and JavaScript. No accounts, no tracking, nothing sent anywhere: stars and settings stay in the browser on that device.
