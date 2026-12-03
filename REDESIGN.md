# Seeing Through Noise: redesign plan

Working document. All six questions are settled; nothing here is built yet.
Proposals are marked **keep**, **merge**, **cut** or **reframe**; open questions are marked **Q**.

## What we are aiming for

The Patient Guess works because:

1. **One scene that evolves.** It's the same dark field, the same hidden mover and the same warm guess. Each room changes one thing about it.
2. **One new idea per room**, and each idea needs the one before it.
3. **The epilogue gathers them up.** Every line of the five equations points back to the rooms where you saw it happen.

Every wing should meet this standard. The whole building should also meet it at the next level up: **each wing ends with the question the next wing answers.** The rule for rooms is that a room only stays if it adds a new idea to the same scene. Six rooms is not a target.

Constraint: no new kinds of interaction. Merged rooms reuse interactions that already exist.

---

## 1. Structure: the order of the wings and the thread between them

### Proposed order (changes the order committed earlier)

| Wing | Exhibition | Question it answers | Leaves you asking |
|---|---|---|---|
| 1 | Between the Glimpses | What can a glimpse tell you, and what can't it? | Glimpses taken often enough hold everything, *if each one is exact.* Real ones aren't. What does noise do? |
| 2 | Coincidences | What does pure noise look like? | Chance makes patterns, and if you look in enough places something always looks real. So how do you tell when something *is* there? |
| 3 | The Faint Signal | Is something there? | Looking again helps. But how far should each new look move what you believe? |
| 4 | Grains of Belief | How much should a clue change your mind? | The cloud of grains followed a moving lantern. Is there a shortcut? |
| 5 | The Patient Guess | How do you keep guessing as things move? | Nothing. It's the finale: everything before it is inside the five equations. |

Why Glimpses goes first: the landing page opens with *"You only ever get glimpses."* That's exactly wing 1's subject, and standing water and the backwards wheel make a magical, friendly way in. Its handoff ("each glimpse is noisy") leads straight into Coincidences, and Coincidences ends on false alarms, which is where The Faint Signal begins.

**Q1 — decided:** Glimpses first, in the order above.

### Landing page

- Read it as one path, not a menu. The cards appear in wing order, and between each pair of cards a short line in the muted text colour carries the handoff question from the table above. Scrolling down the page then reads like the argument of the whole exhibition.
- Each card leads with **the question the wing answers**, and the topic name goes in the small kicker line (for example "Wing 3 · five rooms · signal detection").
- A single "Begin" button at the top. Once someone has started, it becomes "Continue with wing N". Wings you've finished get a quiet mark. (This needs `localStorage` and nothing more: each wing records that its epilogue was reached.)
- The animated background stays exactly as it is. It already shows the whole idea: chalk glimpses, a warm guess.

### Inside each wing

- The intro screen shows "Seeing Through Noise · Wing N of 5" above the title, plus one line recapping what the previous wing left you with.
- The door at the end of each epilogue becomes a proper button ("Wing 3: The Faint Signal →") in the same style as the "Enter" button, instead of a paragraph.
- Wing 5's epilogue gets a **coda that ties all five wings together** (see Wing 5).

---

## 2. Content, wing by wing

Room counts: 6+6+6+6+6 = 30 now, 5+4+5+5+6 = **25** planned. (The pages still have six rooms each: so far only the structure step is built.)

### Wing 1 · Between the Glimpses (6 → 5 rooms) — built

**What the visitor should leave with (one sentence):** *A sampler can only see frequencies below half its sample rate (the Nyquist frequency). Anything faster doesn't vanish; it shows up disguised as something slower. So remove it before you sample, and then the samples hold the whole signal.*

The current wing teaches only the first half of that sentence, and teaches it three times.

**Critique of the current wing**

- **Takeaway.** Rooms I–II give a delightful effect (water climbs, a wheel turns backwards). Rooms III–V then give the same scene three times (dots on a sine), each a little more abstract. The wing never says the two things a signal-processing person would call the point: the Nyquist frequency is a property of the *sampler* (a ceiling at fs/2, not "glimpses per wiggle" of one wave), and the cure for aliasing is a filter *before* sampling. Real signals are mixtures of frequencies; the wing only ever shows one sine at a time.
- **Nice to look at?** The intro backdrop (moiré plus a sampled wave) is the most beautiful thing in the wing. The rooms after it are thin line plots on black: correct, but they read as textbook figures, not as an exhibition. Room I is one column of dots in a large empty stage. The Patient Guess, by comparison, draws glowing traces that build a figure as you watch.
- **Interesting to look at?** Surprise falls off after room II. Rooms III and IV ask you to move a slider on a static chart; the folding zigzag in room V is the most insightful picture in the wing, but it arrives as an ordinary graph.
- **Depth for the curious?** Every room has the same depth: two caption lines, one guess, then formulas only in the epilogue. Someone who wants more (the numbers in Hz, the formula working live) has nowhere to go; someone who wants less still gets the full text.

**The continuous scene: one instrument that grows.** It starts as taps under a strobe. In room II the drips become a trace in time with warm sample sparks on it. Room III adds a frequency strip under the trace, with a warm vertical line at the Nyquist frequency where the strip folds. Room IV adds a filter curve to that strip. Room V uses the same filter to draw the curve back between the dots. Each room adds one part to the same picture, like The Patient Guess adds one ingredient per room.

| # | Room | Signal-processing concept | The one new idea | Built from |
|---|---|---|---|---|
| I | Standing water | **sampling**, sample rate | You only see moments. How often you look changes what you see: water falls, stands, climbs. | today's room I, with a **row of taps** dripping at different rates instead of one, so one strobe freezes some, lifts others: a first glimpse of "a mixture of frequencies" and a fuller stage |
| II | Impostors | **aliasing** | A fast drip, sampled too slowly, is indistinguishable from a slow one. The dots fit many waves; the sampler always tells the slowest story. | today's Impostors + the wheel's lesson (wheel itself cut) |
| III | The Nyquist frequency | **Nyquist frequency** fs/2, **folding** | The sampler has a ceiling at half its rate. Sweep a frequency up past it and the seen frequency folds back down; the frequency strip literally folds like paper at the warm line. | today's The line (its guess: "how many samples per wiggle?") + Folding (its reveal: the sweep) |
| IV | The filter | **anti-aliasing (low-pass) filter** | A signal is a mix. The part above the line comes back as a false slow tone. Slide a filter's cutoff down to the line before sampling, and the false tone disappears. | **new content**, existing slider interaction |
| V | Between the dots | **reconstruction** (sinc interpolation) | Below the line, the samples hold everything. Draw your curve, then watch the same low-pass filter from room IV rebuild it: one ripple per dot. One filter, used twice. | today's room VI |

- **Cut: The wheel** (as decided), **merge: The line + Folding.**
- **Words.** The surface stays plain (moments, rate, wiggles), but each room names its term once, the way Grains names "prior": *sample rate, alias, Nyquist frequency, filter, reconstruction*. The room kicker can carry it ("Room III · the Nyquist frequency").
- **Visual upgrade, within the palette:** signals drawn as chalk traces with a slow phosphor fade (like an oscilloscope), samples as warm sparks that pop and fade, the Nyquist line always warm. The frequency strip from room III onward is the wing's signature image.
- **Q7 — decided:** five rooms, the filter room is in.
- **Q8 — decided: sound is in.** Rooms III and IV play the signal itself: in III a tone that rises and then audibly slides back down past the Nyquist frequency; in IV the false low tone, which vanishes as the filter's cutoff reaches the line. It follows the ♪ toggle (silent when the music is off), and plays briefly, only on a deliberate action (starting the sweep, moving the filter), never as a constant drone.
- **Q9 — decided: "Look closer" is in, for every wing.** One button (and key, `L`) in the nav, the same in every wing, modelled on The Patient Guess's "Show the truth (T)". It reveals the engineering view on the stage: here the frequencies in Hz, fs and f_N marked on the strip, and the alias formula with live values. The plain surface is unchanged when it's off.
- New epilogue lines: `samples = x(n / fs)` · `alias = |f − k·fs|` · `f_N = fs / 2` · `low-pass at f_N before sampling` · `x(t) = Σ xₙ · sinc(fs·t − n)`.

### Wing 2 · Coincidences (6 → 4 rooms)

**Problem:** six unrelated puzzles in six scenes (sky, coin strip, tiles, barn, birthday circle, coin grid). Underneath them are only three ideas: chance clumps; a clump you find after looking proves nothing; look in enough places and something will look rigged. The rooms don't build on each other. You could take them in any order.

**The continuous scene:** one field of scattered points. You meet it as a sky (I), rain falls on it as a grid of tiles (II), you hunt for a cluster in it (III), and finally the points gather onto the year's circle as people arriving on their birthdays (IV).

| # | Room | Status | The one new idea | Builds on |
|---|---|---|---|---|
| I | Two skies | **keep** | Chance clumps. Evenness is the fingerprint of a person. | |
| II | Rain | **reframe** onto the same field | How uneven: about a third of the tiles stay dry, and a few get soaked. | I: it's the same chance sky, measured |
| III | The sharpshooter | **keep**, on the same field | Clumps look like causes. A target drawn after looking proves nothing. | II: you know clumps happen, and now you're tempted by one |
| IV | Shared days | **keep**, reframed as the sharpshooter's lesson at scale | Nobody named a day in advance, so *any* pair counts: 23 people make 253 chances. A match feels like a sign, but it's a false alarm. | III: a target nobody drew beforehand |

- **Cut: Streaks.** It's clumping in time, the same idea as Rain. It survives as one epilogue line (`longest run ≈ log₂ n`).
- **Cut: Many tests.** Same idea as Shared days (enough chances guarantee a match). It survives as an epilogue line (`P(a false alarm) = 1 − (1 − α)ᵐ`): test sixty fair coins and one looks rigged.
- **Q3 — decided:** keep Shared days, cut Many tests. Since Shared days is a weaker bridge to wing 3, its result has to say the word itself: *"Take a match as a sign and you've raised a false alarm."* The Faint Signal starts there.

### Wing 3 · The Faint Signal (6 → 5 rooms)

**Problem:** the chain of ideas is good, but the story keeps jumping: star → smoke alarm and toast → birdwatching. What a mistake costs and Rare birds use the same interaction to make the same move (shift the line). Rare birds also repeats Grains' base-rate room, so base rates end up taught twice.

**The continuous scene:** the telescope and the dim star, all the way through. The hills are *your* hills from room I.

| # | Room | Status | The one new idea | Builds on |
|---|---|---|---|---|
| I | A dim star | **keep** | You'll be wrong in two ways: misses and false alarms. You produce them yourself now. | wing 2's false alarm: the shared birthday |
| II | Two hills | **keep** | Each look is one number. Two overlapping hills, and a line you have to draw somewhere. | I |
| III | What a mistake costs | **reframe** on the star | When a miss hurts more, move the line. | II |
| IV | The curve | **keep** | Every line is one point on a curve that belongs to the hills, not to you. | II–III: all lines at once |
| V | Look again | **keep** | Averaging looks narrows the hills. The only real way up the curve. | IV |

- **Cut: Rare birds.** Base rates belong to Grains, where they're the headline. One line in room III's result points ahead: *"How rare the star is moves the line too. That's the next wing."*
- **Q4 — decided:** stay with the star. Missing a new star costs a discovery (10); a false alarm costs one night of telescope time (1). The numbers and the interaction stay as they are; only the story and labels change.
- Handoff: room V ends with *"each look is a clue,"* which leads into wing 4.

### Wing 4 · Grains of Belief (6 → 5 rooms)

**Problem:** there are two metaphors. Rooms I, II and VI hunt for a lantern on a map; rooms III to V are a medical-test-style population of ringed grains. Room I, "Before", is barely a room on its own: you place a guess with no clue yet.

**The continuous scene:** lanterns in the dark. Rooms I and V follow one lantern. Rooms II to IV pull back to a field of a thousand lanterns, only a few of them lit, and a bell rings near some of them (the "test").

| # | Room | Status | The one new idea | Builds on |
|---|---|---|---|---|
| I | A clue | **merge** Before + A clue | Prior (the river band) × clue (the ring) = where belief gathers. | wing 3: a look is a clue |
| II | Rare things | **reframe**: a field of lanterns, few lit | The bell rings near a lantern. How likely is it lit? Rare stays rare, even when a good clue points at it. | I |
| III | Again | **keep**, same field | Ring the bell again near the ones it rang for. Yesterday's conclusion is today's prior. | II |
| IV | Weight | **keep**, same field | Counted as odds (lit against dark), clues multiply. They don't add. | III: the same thing, faster |
| V | Many bells | **keep** | Do it endlessly with a moving lantern: the cloud follows on its own (a particle filter). | IV |

- **Q5 — decided:** many lanterns, wording only. The grain grid, the interactions and the maths stay as they are; prompts, labels and captions change ("grain" → "lantern", "glows" → "is lit", "ring" → "the bell rings near it"). Warm stays lit, cool stays dark.

### Wing 5 · The Patient Guess (stays at 6, small fixes)

This is the model wing. Changes stay small.

| # | Room | Change |
|---|---|---|
| intro | | Replace "Nothing to study. Just watch" with wording that fits the rest of the building, while keeping the watch-only character: *"You've guessed for four wings. Now watch a guess that never stops."* |
| I | Drift | none |
| II | Trust | none (**Q6 — decided:** Trust and Many stay separate. Trust finds a good trust by feel; Many shows a best one exists and can be measured, which is what `K` computes.) |
| III | Doubt | Caption links back: the ellipse is wing 4's grain cloud, smoothed into a hill. |
| IV | Shadow | Caption links back: like the flashes in wing 1, it sees only part of the motion and fills in the rest from the rhythm. |
| V | Many | none |
| VI | Rhythm | none |
| epilogue | | Keep the five equations, then add a **coda: one line per wing showing where it lives in the filter**. `H` = what a glimpse can show (wing 1) · `R` = how noisy glimpses are (wing 2) · `K` = where you draw the line on trust (wing 3) · the update = Bayes (wing 4) · all of it, repeated forever (wing 5). |

---

## 3. Design touch-ups (looks stay as they are)

- **Room counter:** "Room II of VI" is hard-coded (for example `the-faint-signal/index.html:595`). It needs to come from the room count once the counts differ.
- **Intro and door:** the same intro layout and the same epilogue door button in every wing (see Structure).
- **The same meaning for each colour everywhere:** warm = signal / your guess / belief, cool = noise / the alternative, chalk = a raw glimpse. Places that break this today: Coincidences' coin sides (warm and blue for heads and tails) and The Patient Guess's extra `--teal`. Fix each only where the room is being reworked anyway.
- **Epilogue scorecards:** keep them where the wing has guesses. Use the same heading in every wing ("Your guesses"); today each wing uses its own (Your guesses / Your glimpses / Your lines).
- **"Look closer" (`L`):** one optional layer in every wing, built into each wing during its own rework. Per wing: Glimpses (Hz, fs, f_N, alias formula live) · Coincidences (expected vs. observed counts) · Faint Signal (d′, the line's value, β) · Grains (odds and likelihood ratios) · Patient Guess (K and P live).
- **Audio, fonts, palette, ambient:** no changes, except the optional signal sound in Glimpses rooms III and IV, which follows the ♪ toggle.

Optional, implementation only: since all five files get edited anyway, the shared shell (layout, navigation, intro, epilogue door, counter) could move into one `exhibit.css` and `exhibit.js`. Visitors see no difference, but it stops future drift.

---

## 4. Order of work

1. ~~Settle Q1–Q6 together.~~ Done.
2. ~~Structure: landing page, intro kicker, epilogue doors, room counter (one change across all files).~~ Done. Still stale until each wing's own rework: the "Six rooms" in intro texts and epilogue openings.
3. One wing at a time, each a separate commit, in this order: Coincidences and Glimpses (the biggest cuts), then Faint Signal, then Grains, then Patient Guess last, because its coda depends on what the others end up saying.
4. A final walk-through of all five wings in order, reading only the captions, to check the thread holds.
