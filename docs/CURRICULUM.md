# Curriculum: what to teach, where it comes from, and how it fits

Agreed with the owner step by step from 2026-12-29. Topic status is in section 3.0.

## Our goal

A small, open set of coding lessons that anyone can start straight away in the browser. Lessons are short and easy to
improve one at a time. Learners move at their own pace, get more explanation and examples when they want them, and are
tested on new and earlier topics together, so that "completed" means understood.

Every topic is vetted twice:

1. **Against college material:** MIT courses and the AP exam, so learners are prepared for real classes and tests.
2. **By the owner,** an experienced professional programmer, so topics reflect how software is really written.

**The owner has the final say on every topic.** Nothing is built or shown to learners until its topic is approved (section 3.0).

## 1. Principles (from the owner)

- **The course is for anyone.** Learners can type, know files and tabs, and can do simple sums. First steps teaches the rest, and
  who knows it already can skip it. (Changed 2026-12-29; it was 13 and up, with some programming.)
- **Teach the language, not a game.** Examples are plain JavaScript and TypeScript. A lesson adds as little as possible
  of our own: usually nothing, at most one or two helpers that one sentence explains.
- **A game is fine when everyone already knows its rules**, such as tic-tac-toe. No health, enemies, abilities or story.
- **No gamifying:** no points, badges, grades, streaks, rewards or leaderboards.
- **One core concept at a time:** explain it, show examples, use it, then a final test that mixes it with earlier topics.
- **An example shows only its own concept.** No example or game needs to cover everything.
- **Simple games may be added** when a topic suits one. Tic-tac-toe can grow too.
- **No extra accounts.** Everything, version control included, works inside the studio.
- **Lessons are optional; milestones open the next part** (changed 2026-12-29). Lessons, examples, exercises and final tests can
  be done in any order or skipped: "cleared" and "completed" only show what was covered. Completing the milestone after a
  group opens the groups that follow. This is for now, and easy to switch off (`lessons/unlock.ts` in the studio). A
  milestone locks what follows even before its game exists. What is locked still shows its title and what opens it.
- **No AI** in the lessons, and not as a topic in 101 and 201. Later, 203 covers reviewing code written by AI, and 407 building with language models (2026-12-31).
- **Key reference:** MIT's [Software Construction](https://web.mit.edu/6.102/www/sp25/) course. We check our topics against
  its readings (section 3.5), and adapt or rewrite them as shorter, simpler lessons.
- Cover core coding completely, coding design deeply, algorithms and the web lightly. List the rest.
- **Write like a person explaining it to someone sitting next to them** (2026-12-29). Read each paragraph aloud. Full, connected sentences
  with "because", "so" and "but", contractions, "you" and "we". No question followed by a fragment, no clipped commands ("Follow it line
  by line."), no "must hold" or "is there already". Say "string", not "a text"; "create a variable", "store", "fix". American spelling.
- **Work like a professional:** driven by a spec, validated by tests (2026-12-30). Plain sentences lead; the technical spec comes after them, with
  what each part means. Specs get more technical slowly, over the whole first book.
- **Engineering is organizing problems into the right spaces** (the owner, 2026-12-31). That means choosing the outside that should exist, by its size, the complexity
  inside it, its relationship with other spaces, and how well it can be tested. When those are right, testing from the outside is simple, documents itself, and is
  easy to extend and confirm, which is also what makes coding with AI work. It grows over three classes: 101 says what testing from the outside is and how to do
  it; 201 how to choose the outside and which objects should exist at all; 301 how all the tests of a system fit together.
- **The deeper the concept, the earlier and simpler it's introduced, and then it grows through the whole series** (the owner, 2026-12-31). Meeting a huge concept for the first time in an
  advanced class is a miss; explaining its depth in an introduction is wrong too. Separating problems is the deepest one, and others, such as concurrency, need the same slow start.
  - An early lesson gives it a sentence or two, or one small example, and says "we'll discuss this in more detail later".
  - An advanced lesson starts from what they know: "as you recall from ...", with the name of that lesson and a link to it.
  - `docs/TOPICS.md` has the table of these concepts, from first mention to full depth. Check it when planning a lesson: does it owe a first mention, or a look back?
- **Concepts first, in any language, then the work in TypeScript** (2026-12-30). We use JavaScript and TypeScript because everything runs in the browser.
- **A red line always means that the program won't compile, so it doesn't run** (2026-12-30). No other lines and no warnings. Linting comes in a later book.
- **Say "array", not "list"** (2026-12-30), explained the first time as "a list of values". Older texts still have to follow.
- **Say what a function gives back** wherever a learner needs it: name every possible value, with quotes when it is a string. Show it in the
  program too, and work out one case in the text before asking for the rest.

## 2. The four steps of a topic

| Step | What the learner does | How it works in the studio |
|---|---|---|
| 1 Explain | Reads what it is and which problem it solves | About a screen of text, one runnable snippet |
| 2 Examples | Predicts what 2-4 short programs do, runs them, changes them | Editor and console; the debugger steps through |
| 3 Use it | Writes 2-4 small functions with this concept | Checks, green tick and Tests tab, as today |
| 4 Final test | Solves a few problems that need this topic, earlier ones, or both | The problem says what to make, its **name and type**, and **when a loop is needed**. The first problem starts with the loop in place; later ones give less (changed 2026-12-29: spotting the need for a loop is too much to ask of beginners) |

**Extra help, whenever the learner asks:** *More examples*, *More practice* and *Learn more* (the matching MIT lecture).
A missed test problem points back to the topic it came from and offers these. Nothing is forced.

**Checking understanding**

| When | What | Covers |
|---|---|---|
| Use it | Small functions with checks | The new topic |
| Final test, per topic | Mixed problems | The new topic and earlier ones |
| Group test, at the end of 1.1, 1.2 and so on | A longer mix: write code, predict output, find the bug | The whole group and earlier groups |

A topic is *completed* when its final test is passed. Tests can be repeated, with different values or problems where we
have them, so that an answer can't simply be remembered. Predicting output and finding bugs are also AP question types.

Steps 1-3 stay on the one concept. Only step 4 combines, and only with topics that come earlier. It includes a problem
where the new concept is the *wrong* choice, so learners don't just use the newest thing.

In a study of 54 maths classes, mixed practice [clearly beat](https://ies.ed.gov/ncee/wwc/Study/89950) practising one
type at a time. We found no such study for programming, and
[another study](https://nber.org/system/files/working_papers/w31853/w31853.pdf) found no gain a year later. Predicting
before writing [also has support](https://www.raspberrypi.org/blog/primm-talk-in-programming-lessons-research-seminar/),
in a study of 493 pupils by the method's authors. We read summaries of these, not the full papers.

A check can tell whether code works, not whether it was the best choice. So the final test uses problems where the wrong
choice fails a check (changing a list that should be copied, for example), and short questions with an explained answer.

## 3. The topics

**In game** means tic-tac-toe already uses it. "Choose between" is what the final test asks learners to recognise. Names in `code` in the last
column are MIT-licensed exercises or texts to adapt, from Exercism unless marked. "Ours" means we write it.

### 3.0 The map: 1.0, 2.0 and later

| | Contains | Where |
|---|---|---|
| **1.0 Core concepts** | **Foundation:** 1.1 Intro to data, 1.2 Intro to types, 1.3 Intro to functions, 1.4 Reading and debugging. **Then:** 1.5 Basic design, 1.6 Advanced functions, 1.7 Memory and pointers, 1.8 Advanced data, 1.9 optional extras | 3.1, first part of 3.2 |
| **2.0 Building well** | The rest of design, programs, several things at once, version control | 3.1-3.3 |
| **Later, not divided yet** | Algorithms, web, system design, graphics and motion, and anything else we collect | 5 |

**New division, decided by the owner 2026-12-30** (`programming101` in `course.ts`; only in the preview until it is released). It replaces the books
below. Books are named like college courses: the hundreds are the level, the last digit the topic. The first is **101 Software Development Fundamentals** (its name since 2026-12-31; it was Programming 101), and its chapters are:

| Chapter | Contains | Milestone |
|---|---|---|
| 1 First steps | E1, E2, Q1 to Q4 | Rock, paper, scissors |
| 2 Strings and arrays (was Data) | D1 Strings, D2 Arrays, D3 Arrays of arrays, D4 Objects (data only), D5 | Guess the word |
| 3 Types and functions | T1 Types, T3, T4, T6; F1, F2, F4, F5 Writing test cases (was F5 and F6) | Guess the number |
| 4 Interfaces and objects | O1 Maps, T2 Interfaces, F3 The shape of your data, T5; O2 Functions inside objects, B4 Many objects of one kind, O3 Keeping the inside private, O4 Testing from the outside | Battleship |
| 5 Reading and debugging | R1 to R4 | A broken game to repair |
| 6 Two larger games | D6 Making a copy (added 2026-12-31, because tic-tac-toe needs it; only how to copy, as references are taught in 201); Tic-tac-toe | Snake |

- The steps of a lesson are called **Spec, Test cases, Development, Verify** (were Explain, Examples, Use it, Final test). A lesson opens with a short spec.
- A milestone gives the spec as numbered requirements, then the steps, then a check of every requirement. The finished game isn't shown before that.
- Primitive types are named in Q1 and explained in T1. D5 becomes "null, undefined and NaN". T1 gives three questions for choosing a type: what does it
  mean, what would others expect, how much space does it take.
- **O4 Testing from the outside** is the most important lesson of chapter 4. It teaches only what it is and how to do it: call the public functions, check what they
  give back, and never look inside. The test must still pass after the inside is rewritten, and the learner sees that happen. It says in a sentence or two, no more, that this is a
  critical part of strong engineering, also when working with AI, and that choosing the outside comes in a later class.
- **`const`, to add to Q1** (the owner, 2026-12-31): why use it, when a `let` could just be left unchanged? It's a promise that the editor checks, and it tells the reader what
  they can stop watching. It's like choosing a boolean when a number would work, or a small integer type when a 64-bit one would: any of them can work, and the right
  tool for the job helps the next reader, makes a promise, and keeps things organized. Then the conventions: `const` first, `let` only when it must change; fixed settings together at the top, with names that explain the number
  (`MAX_GUESSES`); every other `const` next to where it's used. Chapter 4 compares `const` with `readonly`. Conventions in a team come in 203.
- **R2 teaches print debugging as the method that you can always fall back on** (the owner, 2026-12-31): print the value here, then there, until you see where it goes wrong.
  - Exercise: a value goes through a row of black box functions, whose insides can't be opened, and comes out as `null`. The learner adds `console.log` between them, finds the one
    function that causes it, and comments out only that call. The check: exactly one call is commented out, it's the right one, and the value is no longer `null`. Another
    function is broken each time, so guessing doesn't work.
  - Then a longer row, where printing in the middle first halves the search. Last, the function opens and the learner fixes it: commenting out finds the place, but isn't the repair.
  - Label every print (`after addBonus`), and take them out afterwards. That printing can hide a bug between threads is for 405.
  - The lesson quotes Kernighan, *UNIX for Beginners*: "The most effective debugging tool is still careful thought, coupled with judiciously placed print statements." MIT's reading 13 covers it too, and may be adapted.
  - To build: a check for which calls are commented out, and functions that can be called but not opened.
- **Breaking big problems down is for the advanced classes, not for 101** (the owner, 2026-12-31): as philosophy, it would only confuse beginners. In 101 it's at most a sentence or two in
  Testing from the outside, and a short passage on the About page. 201 practices it on one small program (Choosing the outside); 301 opens with it and goes into detail. The owner's version, from
  school: a problem that can't be stated on two sheets of paper must be broken down until each part fits on two sheets, and all the parts together solve the whole. Sources, checked:
  - Ralph Peck, civil engineer: "If you can't reduce a difficult engineering problem to just one 8-1/2 x 11-inch sheet of paper, you will probably never understand it." (Quoted in
    Dunnicliff and Young, *Ralph B. Peck, Educator and Engineer*, 2007, p. 114.) The closest to the owner's rule. The two-sheet wording wasn't found, so call it a saying.
  - Descartes, 1637: "divide each of the difficulties under examination into as many parts as possible", then go from the simplest to the more complex.
  - Harlan Mills at IBM: grow a program one page of code at a time; each page has a name and a job. Toyota's A3 report: the whole problem and its plan on one large sheet.
  - Parnas, 1972 (*On the Criteria To Be Used in Decomposing Systems into Modules*): where you cut matters as much as how small the pieces are. That leads to choosing the outside.
- **Programming 201** and up: advanced objects (abstract functions, inheritance, seams, stand-ins, table-driven tests, golden data sets lightly), design.
  Later: data analysis and data science, linting and coding with others (such as 202 or 203), compiled and interpreted languages in detail.
- **Note for later: data analysis and machine learning design, probably a 300-level course** (the owner, 2026-12-30; since 2026-12-31 two classes, 307 and 407). Taught in a notebook in the style of Jupyter, as its own view next to the
  code editor and the visual editor. Projects: balance the stats of a game (change a number, simulate many fights, read the chart) and analyse recordings of automatic playthroughs.
  Our lesson pages are already a notebook. Missing: charts and tables as results, reading a project's data and saving a value back, and running the game's own rules
  without pictures and with chance from a seed (`docs/engine/AI.md`, section 4). The notebook must use the game's own rules and its one file of stats, never a copy.
- **Chapter 3 is written** (2026-12-30), in the preview: T1, T3, T4, T6, F1, F2, F4, F5 and Guess the number. T3 also teaches `type` for giving a union a name, so T2
  in chapter 4 only needs `interface`, and `type` for objects. Guess the number has five numbered requirements and four steps: read the guess, compare it, write
  test cases for that function, and decide the end. A guess is a number and not an object, unlike in the older plan below, because one value is enough.
- The inventory of all topics, next to MIT's courses and others, is in **`docs/TOPICS.md`** (2026-12-31): every class we could teach, and its key topics. The topics are proposed; decided are the
  places of AI, Java (211), data analysis (307) and machine learning (407).

**Topics for approval: 1.0.** Status is *proposed*, *approved*, *changed* or *rejected*, and only the owner changes it.

| Group | Topics | Status |
|---|---|---|
| **First steps** (group 0) | E1 the editor: IDEs, notebooks, running, hints and the guide, what we expect learners to know; E2 mistakes and errors: the red line, errors while running, wrong answers (asked for by the owner; R1 goes deeper later); Q1 values and variables, Q2 comparing and logic, Q3 `if` / `switch` / `? :`, Q4 loops | approved 2026-12-29 |
| **1.1 Intro to data** | D1 text, D2 lists, D3 lists of lists, D4 objects, D5 `null` and `undefined` | approved 2026-12-29 |
| **1.2 Intro to types** | T1 types of values, lists and objects, T2 `type` and `interface`, T3 unions and enumerations, T4 optional values and narrowing, T5 read-only data, T6 what types can't check | approved 2026-12-29; since then "inputs and results" moved from T1 to F2 |
| **1.3 Intro to functions** | F1 inputs and results, F2 types for inputs and results, F3 schema design, F4 scope, F5 what a test is, F6 test coverage | approved 2026-12-29 |
| **1.4 Reading and debugging** | R1 error messages, R2 finding a bug step by step, R3 the debugger, R4 unfamiliar code | approved 2026-12-29 |
| 1.5 Basic design | B1 names and small functions, B2 breaking a problem down, B3 pure functions, B4 simple classes | proposed |
| 1.6 Advanced functions | F7 functions as values, F8 closures, F9 recursion | proposed |
| 1.7 Memory and pointers | M1 memory and addresses, M2 pointers, shown in C, M3 references in JavaScript, M4 what copying costs, and why some operations are fast | proposed |
| 1.8 Advanced data | D6 copying and shared data, D7 equality, D8 taking values apart (destructuring), D9 `map` / `filter` / `reduce`, D10 Set, Map and Record | proposed |
| 1.9 Optional extras | 1.9.1 Java, 1.9.2 AP preparation | proposed |

The order of the groups is the owner's.

**Books and chapters,** decided by the owner 2026-12-29. The editor shows one book at a time. Its folders are chapters, its files
lessons, and its last chapter is the milestone: a small game that uses what came before it and opens the next book. Numbers
are like versions: Book 1.0, Chapter 1.1, lesson 1.1.3. This document still uses the older group numbers (`packages/lessons/src/course.ts` has the new ones).
Tic-tac-toe comes after 1.8, in a later book.

| Book | Chapters | Last chapter: the milestone |
|---|---|---|
| 1.0 First steps | E1, E2, Q1 to Q4 | Rock, paper, scissors |
| 2.0 Intro to data | group 1.1 | Guess the word |
| 3.0 Types and functions | group 1.2, group 1.3 | Guess the number |
| 4.0 Reading and debugging | group 1.4 | Battleship |

**Guess the word,** built (`lessons/src/texts/guess-the-word.ts`), plan agreed with the owner 2026-12-29. The word list, the random pick and the letter
buttons are given. Three steps: show the word with `_`, count the wrong guesses (8 lose the game), and decide `"won"`, `"lost"` or `null`. Every
step and the starting program say exactly what each value is, which the owner asked for after the first game.

**No functions before chapter 3** (the owner, 2026-12-30): a milestone's program is one turn of the game. It starts with plain values, with comments that say what they are, and the game
fills them in and runs it again for each turn. A test checks that no program in chapters 1 and 2 makes or calls a function of its own.
The one exception is `console.log`: the first lesson says right after the first program that it is an object and a function, taught in chapters 2 and 3, and to read it as "print this" until then.

**Rock, paper, scissors,** built (`lessons/src/texts/rock-paper-scissors.ts`), starting point agreed with the owner 2026-12-29. The buttons, the pictures and the computer's random choice
are given. The learner writes the rules in four steps, each with its own check: the same choice is a draw; who wins when they
differ; a point for the winner; play on until someone has 3 points. Then they play it. In the new version (`rock-paper-scissors-new.ts`, preview only) the last step draws a star for each point, with a loop, because the game itself repeats the rounds. It uses only what First steps teaches, so
they fill in ordinary lines, not functions. The checks give the program both choices, so they never depend on chance.

#### The foundation: 1.1 to 1.4

These four come first because **the rest of the course is taught with them**. Every later lesson shows data, states its
types, asks for a function, checks it with tests, and expects the learner to read an error or use the debugger. Someone
unsure of these will struggle with the lessons themselves, not only the topic. So they get special care:

- more examples and more practice than later topics, and the most careful wording
- each one also introduces the part of the studio it explains: types and the red underline, tests and the Tests tab,
  bugs and the debugger
- the foundation check after 1.4 (below) covers all four. "Suggested next" stays there until it is passed, and it opens what follows
- tried with learners first, before 1.5 is written

**F3 schema design:** deciding the shape of data before writing code: which fields, which types, what may be missing, and
what a function should receive and return. Example: design a library book, then notice that "borrowed by" may be empty.

**F5 and F6, tests:** a test is just a function that calls another function with chosen inputs and compares the result with
the expected one. Learners write one by hand before using the Tests tab. *Coverage* then asks which cases are still
untested: ordinary values, edges, empty, and every branch of an `if`. A line that ran is not yet a line that was checked.

#### The foundation check: two small projects

Both projects approved by the owner, 2026-12-29. Changed the same day: Guess the number now comes after 1.3, and Battleship
replaces Cinema seats after 1.4. It practises the same things, so the plan below for Cinema seats is the starting point for it.

After 1.4 the learner builds two things that work. Everything later depends on this, so its aim is to be *confident* that
the foundation is understood. Both use only topics from 1.1 to 1.4.

| | Project 1: Guess the number | Project 2: Cinema seats |
|---|---|---|
| What it is | The computer picks a number; you guess; it says too low, too high or correct | A small seating plan: see what is free, ask for a seat, read a summary |
| Help | Guided: one task at a time, in order | Little: a description and the finished screen. The learner decides the steps |
| Data | A list of past guesses, each an object | Rows of seats (lists of lists); a free seat is `null` |
| Types | `"low"`, `"high"` or `"correct"` | A seat, a booking, the possible answers to a request |
| Functions | `parseGuess`, `compareGuess`, `guessesLeft`, `summary` | `isFree`, `freeSeatsInRow`, `checkRequest`, `describeRow`: the learner designs most of them |
| Provided | The screen, the random number, keeping track between turns | The screen, and changing the plan (needs 1.8) |

**Kinds of task.** Each appears in both projects, with different content.

| Task | Example | How it is checked |
|---|---|---|
| Build a function from a spec | "`compareGuess(secret, guess)` returns `"low"` when the guess is below the secret..." | Hidden cases run against it |
| Write a spec from a description | "People should be told whether they can have a seat" becomes inputs, result and special cases | The parts are checked: name, inputs, result type, and what it returns for awkward cases. The sentences are compared by the learner with a model answer |
| Choose the right tests | Pick from ten the smallest set that covers the spec | It must catch every prepared wrong version, with none that repeat |
| Write tests | Add the missing ones | Pass on the correct function, fail on each wrong version |
| Pick a type | "A seat that may be empty" | One answer, with the reason |
| Pick the **best** of several valid types | See below | One best answer *for that situation*, with a reason for every option |
| Find and fix a bug | A finished function with one mistake | Name the line, then fix it |

**How specific should a type be?** All of these work, so the question is which fits. For the result of `compareGuess`:

| Type | Good | Bad |
|---|---|---|
| `any` | Never complains | Never helps |
| `string` | Simple | Allows `"hgih"`; the reader can't see the possible answers |
| `"low" \| "high" \| "correct"` | Lists every answer, catches typing mistakes | Must be changed when an answer is added |

Here the last is best. The next question turns it round: for a player's name, a list of allowed names would be wrong and
`string` is best. Learners should learn the trade-off, not "more specific always wins".

**When is it passed?** Not by a total score, which can hide a gap. The studio keeps a plain list of the foundation topics.
A topic counts as *understood* when it was used correctly in **both** projects, at least once without help. For any other
topic it says which one, and offers more examples and a fresh problem on it. Then the learner tries that part again, with
different content.

**What this can't show:** whether a written spec is well put, or whether someone else helped. For those, a parent or
teacher can read the written specs and ask the learner to explain one function aloud. The page has short questions for it.

#### Memory and pointers: 1.7

JavaScript hides this, but it explains why two names can change the same list, why copying can be slow, and why some
operations are almost free. JavaScript can't show it directly, so this group borrows **a few lines of C, to read only**:

```c
int score = 5;
int *p = &score;   // p holds the address of score
*p = 10;           // go to that address and change what is there: score is now 10
```

| Topic | Idea | How it is shown |
|---|---|---|
| M1 | Memory is a long row of numbered boxes | A picture of the boxes, filled step by step |
| M2 | A pointer is a box that holds another box's number | The C lines above, one step at a time, with an arrow in the picture |
| M3 | In JavaScript, a variable for a list or object holds a reference | The same picture for `b = a`, and for passing a list to a function |
| M4 | Copying a reference is one step; copying a million items is a million steps. Finding item 500 is a small sum, not a search | Learners time it on their own computer |

**A stepped picture instead of a video:** Next and Back buttons, one line of code at a time, like our debugger. The learner
sets the pace, it is easy to correct, and it can be reused in every later lesson about references. The owner could still
record a short video to go with it. No C compiler is needed: the steps are prepared.

**Say it exactly:** JavaScript passes a *copy of the reference*. Changing the list inside a function is seen outside;
giving the parameter a new list is not. People often call this "pass by reference", so the lesson explains both.
Left out: pointer arithmetic, allocating and freeing memory, and how engines really store lists (mentioned in a sentence).

#### Why the later groups hold together

- D9 comes after F7, because `map` and `filter` are given a function.
- D6 and D7 come after M3: two equal-looking lists are not `===` because each variable refers to its own list.
- B3 uses numbers and text only. "Don't change the list you were given" waits for M3.
- Tic-tac-toe fits at the end of 1.8: `placeMark` needs D6.

**1.9.1 Java:** from TypeScript to Java, with syntax, fixed types, `ArrayList` and classes. Running Java in the browser is an
open question: it needs a Java compiler there, or lessons that compare and translate code without running it.
**1.9.2 AP preparation:** searching and sorting, reading text files, exam-style questions. Needs 1.9.1.

In 2.0: throwing and catching errors, iterators and generators, data inside data, writing generic types.

We work on 1.0 now. 2.0 stays one group until 1.0 has been tried by learners. "Suggested next" finishes 1.0 first.

**Graphics and motion (later):** blending between two values (`lerp`) and two colours, gradients, easing, Bezier curves and
paths, sprites, particles, collisions. MIT's match is 6.4400 Computer Graphics, which expects linear algebra. `lerp` alone is
one line of arithmetic, so it can appear earlier as an ordinary function exercise.

### 3.1 Core coding: complete

The tables below give the detail per subject. The teaching order is in section 3.0.

**Quick check.** Learners have met these, so each is one short review they can skip.

| Topic | In game | Try it yourself | Choose between | Material |
|---|---|---|---|---|
| Values, variables, `const`/`let` | yes | Swap two values | `const` or `let` | `basics`, `numbers` |
| Comparing, and / or / not | yes | Is a year a leap year? | `===` or `==`; order of conditions | `annalyns-infiltration`, `leap` |
| `if`, `switch`, `? :` | yes | Ticket price by age | Which of the three | `vehicle-purchase`, `conditionals-switch` |
| Loops | yes | Total, largest, count | `for`, `for...of` or `while` | `bird-watcher`, `mixed-juices` |

**Functions**

| Topic | In game | Try it yourself | Choose between | Material |
|---|---|---|---|---|
| Inputs and results | yes | Convert temperatures | Return a value or print it | `lasagna`, `functions` |
| Scope | - | Fix a counter that resets | Local or shared variable | javascripting `scope` |
| Functions as values, arrow functions | - | Run a given function twice | Named or arrow | `fruit-picker`, `arrow-functions` |
| Closures | - | Make a counter | Closure, parameter or object | `coordinate-transformation` |
| Recursion | - | Flatten a nested list | Recursion or loop | `pizza-order`, `flatten-array` |

**Data**

| Topic | In game | Try it yourself | Choose between | Material |
|---|---|---|---|---|
| Text, and values inside text | yes | Initials from a name | `+` or a template | `custom-signs`, `two-fer`, `acronym` |
| Lists | yes | Remove every match | List or separate variables | `elyses-enchantments` |
| Lists of lists | yes | Read a row and a column | Nested or one flat list | `saddle-points`, `spiral-matrix` |
| Objects | yes | Update a score table | Object or list | `high-score-board` |
| Copying and shared references | yes | Add without changing the original | Change it or copy it | `rest-and-spread` |
| Equality | yes, a little | Are two boards the same? | Same thing or same contents; `===` or compare parts | Ours |
| `null` and `undefined` | yes | Find an item that may be missing | Which means "nothing here" | `amusement-park` |
| Taking values apart | yes | Swap and pick fields | When it helps reading | `elyses-destructured-enchantments` |
| `map`, `filter`, `reduce` | - | Names of adults, sorted | These or a loop | `elyses-transformative-enchantments`, `strain` |
| Going through any collection: iterators, generators | - | Produce numbers one at a time | Make a whole list or one at a time | Ours |
| Data inside data: folders, nested menus | - | Count files in nested folders | Flat list or nested data | `flatten-array` |
| Set, Map, Record | - | Remove repeats; count words | List, object, Set or Map | `ozans-playlist`, `word-count` |

**Types**

| Topic | In game | Try it yourself | Choose between | Material |
|---|---|---|---|---|
| Types for inputs, results, lists | yes | Add types to a function | Write it or let it be worked out | Ours |
| `type` and `interface` | yes | Describe a song | One or the other | Ours |
| What types check, and what they can't | yes | Find the mistakes types miss | Type, check while running, or test | Ours |
| Read-only data | - | Stop a function changing its input | `readonly` or a copy | Ours |
| Unions and enumerations | yes | Traffic light: next colour | Union, `enum` or plain text | Ours |
| Optional values and narrowing | yes | Full name, with or without a middle name | Optional, `null` or a default | Ours |
| Generic types | yes, a little | First item of any list | Generic or exact type | Ours |

**Programs**

| Topic | In game | Try it yourself | Choose between | Material |
|---|---|---|---|---|
| Files, import and export | yes | Move a function to its own file | One file or several | Ours |
| Errors: throw and catch | - | Reject a negative amount | Throw, return `null` or check first | `factory-sensors` |
| Randomness, dates, text patterns | - | Roll dice; days until a date | Pattern or plain text search | `captains-log`, `appointment-time`, `regular-chatbot` |

**Several things at once**

| Topic | In game | Try it yourself | Choose between | Material |
|---|---|---|---|---|
| Callbacks and the event loop | yes, hidden | Predict the order of printed lines | Do it now or when something happens | `fruit-picker`; ours |
| Promises and `await` | - | Load a score, then show it | Wait or carry on | `translation-service` |
| Running tasks together | - | Load three things, then combine | One after another or together | Ours |
| Race conditions | - | Fix two withdrawals that both see the old balance | Check again, take turns, or redesign | Ours |
| Taking turns (mutual exclusion) and deadlock | - | Queue tasks so only one runs | Whether it is needed at all | Ours |

JavaScript runs one piece of code at a time, so many programs need no lock. Mistakes still happen around `await`, when
other code runs in the gap. The lessons show exactly that, and mention threads in other languages in a sentence.

**Reading and debugging** runs through all of it, with four topics of its own: reading an error message; finding a bug
step by step (make it happen again, guess, test the guess, change one thing); using the debugger; and working out what
unfamiliar code does.

### 3.2 Coding design: deep

Each topic starts from working code that is hard to change, then improves it. The programs are small and everyday
(tic-tac-toe, a shopping list, shapes with an area), so nothing else must be learnt first.

| Topic | The program and the task | Choose between |
|---|---|---|
| Good names, one job per function, code smells | Split one long function into four | Split or leave together |
| Breaking a problem down | Plan a shopping list before writing it | Start from the data or the actions |
| Repetition | Merge three near-copies | Merge or accept the repeat |
| Pure functions and side effects | Separate working out a total from showing it | Where side effects belong |
| Specifications | Write what a function promises, then find code that breaks the promise | How much to promise |
| Abstraction | Use a `Timer` without reading it, then rewrite its inside | What to show, what to hide |
| Choosing test cases | Split the possible inputs into groups, and test each group and its edges | Enough tests or too many |
| Tests first; black box and white box | Write the tests, then the function; then catch five hidden bugs | Which kind finds which bug |
| Failing early | Add checks that stop a wrong value at its source | Assert, throw or allow |
| Refactoring | Tidy code while the checks stay green | Now, later or never |
| Classes and hidden details | A bank account whose balance can't be set directly | Class, closure or plain object |
| Invariants: what must always be true | A deck of cards that can never hold the same card twice | Where to check it |
| Changing the inside, keeping the outside | Store the tic-tac-toe board another way; nothing else changes | Which way to store it |
| Interfaces | Describe what any tic-tac-toe player must do | Interface or exact type |
| **Polymorphism** | See below | `if` chain or many classes |
| Inheritance and extension | Shapes that share a name and a description | Inherit or not |
| Composition | The same shapes, built from parts | Inheritance or composition |
| Testing seams | Test a dice game by passing in the dice | Pass it in or create it inside |
| Coupling and cohesion | Move code so one change touches one file | Where a function belongs |
| SOLID | Name ideas already used above | When a rule is not worth it |
| Functional style | Turn a loop with changing variables into small pure steps | Loop, `map`/`filter`, or a class |
| Patterns: strategy, state, observer, command, factory | Spot them in earlier programs, then use one | Pattern or plain code |

**Polymorphism, worked through.** Tic-tac-toe asks a player for a move with `player.chooseMove(board)`.

1. *Explain:* one call, many kinds of player. The game does not know which one it has.
2. *Examples:* `FirstEmptyPlayer` and `RandomPlayer`. Predict each move, run it, swap them.
3. *Use it:* write `BlockingPlayer`, which stops the other side's win. **The game's code does not change.**
4. *Final test:* unlabelled problems using classes, interfaces, lists and copying. One is a long `if` chain that needs a
   fourth case, where polymorphism helps. One has two fixed options, where a plain `if` is better.

### 3.3 Version control: a track of its own

Learners finish a simple game by handling **prepared pull requests**. Someone else has written most of the code; the
learner reads, tests, corrects, accepts or undoes it. This is also practice at reading code and debugging.

| Topic | Examples and practice |
|---|---|
| Commits and history | Save versions of your own work; find the version where something was still right |
| Reading a diff | Say what a change does before running it |
| Reviewing a pull request | Mark the faulty line, then accept, fix or send it back |
| Finding when a bug arrived | Step through old versions, halving the search each time |
| Undoing a change | Revert one bad commit and keep the good ones after it |
| Branches and merging | Try an idea apart from the main code, then merge or drop it |
| Conflicts | Two changes touch the same line: decide what the result should be |

**Final test:** a nearly finished game with a queue of about six changes, in mixed order and without hints:

- a good change, which should simply be accepted
- one that fails its tests
- one that **passes its tests but is wrong**, because a test is missing
- one that does its job, but also changes something unrelated
- two that each work alone, but break together after merging
- an already merged change that turns out to be faulty: revert it, or fix it?

**How it can be checked:** each prepared change has a known answer. The studio can compare the decision and the marked
line, and run tests on the resulting game. The reason for a decision gets an explained answer, not a mark.

**Keeping it simple:** one repository, one main branch, no invented team or story, and buttons that use git's own words.
Each prepared history is a list of small file sets kept with the lesson, so no server or git installation is needed.

It comes after 1.0, so that learners know the code well enough to see mistakes. The bugs come from topics
already learnt, such as a list changed instead of copied.

### 3.4 Simple games

A game is used where it makes a concept clearer, not in every topic. Its rules must fit in a sentence or two.

| Game | Good for | Why it suits |
|---|---|---|
| Tic-tac-toe (built) | Functions, lists, copying, polymorphism | Everyone knows it. Can grow: computer player, undo, bigger board |
| Guess the number | Loops, comparing, halving search | One rule |
| Rock paper scissors | Unions, Record, replacing an `if` chain | Three values, clear results |
| Memory pairs | Objects, shuffling, state, timers | Needs waiting before cards turn back |
| Hangman | Text, Set, `map` and `filter` | Letters are a natural Set |
| Connect four | Lists of lists, reuse | Shows which tic-tac-toe code carries over |
| Snake | Game loop, queue, coordinates | The body is a queue; moves on a grid |
| Pong | Speed and time, distance, collisions | The smallest moving game |

### 3.5 Checked against MIT Software Construction

Compared with the goals and headings of all 19 readings, spring 2025. The 2026 edition has the same 19, with equality
moved before functional programming. Look here first when adding or changing a topic.

| MIT reading | Where we teach it | Depth |
|---|---|---|
| 1 Static checking | Types; what types can't check | Full |
| 2 Testing | Choosing test cases; tests first | Full |
| 3 Code review | Names and code smells; version control track | Full |
| 4 Specifications | Specifications; errors; failing early | Full |
| 5 Designing specifications | Specifications; copying; read-only data | Simplified |
| 6 Abstract data types | Abstraction; classes; changing the inside | Full |
| 7 Abstraction functions, rep invariants | Invariants | Simplified: the idea, not the formal notation |
| 8 Interfaces, generics, enums | Interfaces; polymorphism; inheritance; generic types; enumerations | Full |
| 9 Functional programming | Functions as values; `map`/`filter`/`reduce`; iterators; functional style | Full |
| 10 Equality | Equality | Full, except hash functions |
| 11 Recursive data types | Recursion; data inside data | Simplified |
| 12 Grammars and parsing | Text patterns; optional project below | Light |
| 13 Debugging | Reading and debugging; failing early | Full |
| 14 Concurrency | Several things at once | Light |
| 15 Promises | Promises; running tasks together | Full |
| 16 Mutual exclusion | Race conditions; taking turns and deadlock | Simplified |
| 17 Callbacks and user interfaces | Callbacks and the event loop; web | Full for callbacks, light for web |
| 18 Message passing, networking | Web: browser and server | Light |
| 19 Little languages | Optional project below | Optional |

**Optional project:** a tiny drawing language, such as `forward 10, right 90`. It joins text patterns, recursion and unions
in one small program, and covers the main idea of readings 12 and 19 without a formal course on grammars.

MIT's older free edition, [6.005 from 2016](https://ocw.mit.edu/courses/6-005-software-construction-spring-2016/) (in Java),
also has two readings on version control, and longer ones on recursion and changing data. Check it as well.

**What we add beyond MIT's readings:** practice at reviewing and reverting changes, composition, testing seams, coupling, more patterns, and a
start for people who know only variables, `if` and loops.

**Using MIT's text.** The readings are CC BY-SA 4.0 (checked on readings 1, 2, 4 and 13). We may adapt them if we give
credit, say what we changed, and publish the adapted text under the same licence. So lesson *texts* would live in their own
folder under CC BY-SA 4.0, while the code stays MIT. Approved by the owner, 2026-12-29.
MIT's OpenCourseWare site, including 6.100L and 6.005, is CC BY-**NC**-SA: non-commercial, so link to it only.

The readings are written for university students and are long (about 5,000 to 12,000 words, exercises included). We would
lift ideas, definitions and some examples, and rewrite them shorter and simpler:

| For | From |
|---|---|
| What types catch, and when (1.2) | Reading 1: static, dynamic and no checking; documenting assumptions |
| Choosing tests (1.3) | Reading 2: splitting inputs into groups, including the boundaries |
| Specs and schema design (1.3) | Reading 4: what a spec contains; avoiding `null` |
| Finding a bug (1.4) | Reading 13: reproduce, guess, experiment, one bug at a time |
| Data and basics (1.1) | Exercism texts (MIT licence), as this MIT course assumes them |

### 3.6 From our topics to MIT courses and to credit

MIT's Software Construction (6.102) is *not* where the basics are taught: it is the third course in a row. For 1.0 the
reference is MIT's beginner course, **[6.100L](https://ocw.mit.edu/courses/6-100l-introduction-to-cs-and-programming-using-python-fall-2022/)**
(free, videos and exercises, in Python, no experience needed).

| MIT course | Level | Free material |
|---|---|---|
| 6.100L / 6.100A Introduction to CS and Programming | First | Yes, complete (2022) |
| 6.101 Fundamentals of Programming | Second | Past terms are closed to the public |
| 6.102 Software Construction | Third | Readings are public; 6.005 (2016) is complete |
| 6.006 / 6.1210 Introduction to Algorithms | Later | [Yes (2020)](https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/) |

| Our topic group | 6.100L lectures | 6.102 readings | AP Computer Science A unit |
|---|---|---|---|
| Quick check | 1-4 | - | 2 Selection and iteration |
| 1.1 Intro to data | 2, 4, 9-10, 14 | - | 4 Data collections |
| 1.2 Intro to types | not covered (Python) | 1, 8 | partly: Java has fixed types |
| 1.3 Intro to functions | 7, tests in 12 | 2, 4 | 1 Using objects and methods |
| 1.4 Reading and debugging | 12-13 | 13 | "Analyze code" skill |
| 1.5 Basic design | 7, 17-18 | 3 | 3 Class creation |
| 1.6 Advanced functions | 8-9, recursion 15-16 | 9 | 4, recursion only |
| 1.7 Memory and pointers | 10-11, lists in memory in 26 | 5 | Object references, in 1 and 3 |
| 1.8 Advanced data | 10-12, 14 | 5, 9, 10 | 4, partly |
| 2.0 Classes, inheritance, invariants | 17-20 | 6, 7, 8 | 3, but inheritance is excluded |
| 2.0 Several things at once | - | 14-17 | - |
| 2.0 Version control | - | 6.005 readings 5 and 27 | - |
| Later: algorithms | 6, 21-24, 26 | - | 4 needs searching and sorting |

The AP column is from the [official description](https://apcentral.collegeboard.org/media/pdf/ap-computer-science-a-course-and-exam-description.pdf) (fall 2025); the rest from outlines and titles. Before telling a learner "you are ready for X", check it against that
course's own exercises or past exam.

**Ways to earn credit** (checked 2026-12-29; prices change, and **each college decides what it accepts**)

| Option | Cost | Credit | Language | Age and notes |
|---|---|---|---|---|
| MIT OpenCourseWare | Free | [None, and no certificate](https://support.learn.mit.edu/hc/en-us/articles/42906448964891-Can-I-get-credit-or-certification-for-learning-with-MIT-OpenCourseWare) | Python, Java | Study only |
| [AP Computer Science A](https://apcentral.collegeboard.org/courses/ap-computer-science-a) | [$99 in the US](https://apcentral.collegeboard.org/media/pdf/ap-coordinators-manual-part-1.pdf), plus any school fee | By score, set by each college | Java | Made for high school. No class needed, but a school must host the exam |
| [ASU CSE 110](https://courses.ulc.asu.edu/principles-of-programming-cse-110/) | $25 to start, $400 only if you pass and want the credit | 3, on a normal ASU transcript | Java | No fixed minimum age, says ASU; written for as young as 14. College algebra advised |
| [Sophia: Python](https://app.sophia.org/online-courses/introduction-to-python-programming) or [Java](https://app.sophia.org/online-courses/introduction-to-java-programming) | About $99 a month | 3 each, as an ACE recommendation | Python, Java | Minimum age not confirmed. Fewer colleges accept it |
| MITx 6.00.1x on edX | About $149, plus $300 for credit | 3, from Charter Oak State College | Python | From an undated page: confirm that it is still offered |
| Harvard CS50 | Free to study; [about $2,260](https://extension.harvard.edu/academics/programs/take-a-course/) for credit | 4 | C, Python, others | Not low-cost for credit |
| Local community college | Varies, sometimes free for high school students | Real college credit | Varies | Not researched: depends on the state |

**What this means**

- Our course gives no credit itself. It prepares for courses and exams that do.
- We found **no low-cost credit in JavaScript or TypeScript**. The ideas carry over, but the learner must also learn Java or
  Python syntax. A short "from TypeScript to Java" unit would be the bridge, since AP and ASU both use Java.
- **Aim 1.0 at AP Computer Science A.** Its four units match our groups closely, it is the cheapest, and it suits the age.
- **1.0 alone is not enough for that exam.** Still needed: Java itself, searching and sorting, reading text files, and
  written answers by hand-coding whole methods and classes. These are the optional 1.9.1 and 1.9.2.
- AP does not test types like unions, inheritance, several things at once, or version control. We teach those anyway.

### 3.7 How we add the next chunk

Repeat for each group of about 5-10 topics:

1. **Choose** the group, and write one sentence on what a learner can do afterwards. Topics start as *proposed*.
2. **Reference:** find the matching MIT lectures or readings. List what they cover and what we leave out, and why.
3. **Map to credit:** find the exam or course it leads to. Recheck price, age rule and content, and write the date.
4. **Fit the platform:** what can the studio already check, and what is missing? Which simple program or game suits it?
5. **Source:** what can be imported (MIT, Apache or similar licences only), and what do we write?
6. **Owner approves the topics**, with the findings from steps 2-5 in front of them. Nothing is written before this.
7. **Write** each topic in the four steps, with a final test that mixes in earlier topics.
8. **Owner reviews** the finished lesson for accuracy and professional practice.
9. **Try it** with a learner, fix what confuses them, and only then choose the next group.

Each topic keeps its references in its own file, so the overview can show "Learn more" links to the MIT lecture and the
matching exam unit.

## 4. The projects: fork, import, or only link

Our code is MIT, so "non-commercial" material stays out even though the first host site is private. "Share-alike" text may
only go in the separate folder for lesson texts (section 3.5), never in the code. Licences were read in each repo on 2026-12-29. This is our reading, not legal advice.

### The listed projects

| Project | Licence | What it is | Decision |
|---|---|---|---|
| [WarriorJS](https://github.com/olistic/warriorjs) (the listed `oliver-giersch/warriorjs` does not exist) | MIT | TypeScript puzzle game: code guides a warrior through 2 towers | **Not used.** It fits technically, but learners would have to learn its rules, units and scoring first |
| [CodeCombat](https://github.com/codecombat/codecombat) | Code MIT, art and music CC BY 4.0, **levels all rights reserved** | Large website with its own server | **Not used** |
| [Untrusted](https://github.com/AlexNisnevich/untrusted) | CC BY-NC-SA 3.0, or a commercial licence by agreement | Escape each level by editing part of its code | **Not used** |
| [Bitburner](https://github.com/bitburner-official/bitburner-src) | Apache 2.0 **with Commons Clause** (may not be sold) | Hacking game with many rules of its own | **Not used** |
| [freeCodeCamp](https://github.com/freeCodeCamp/freeCodeCamp) | Platform BSD-3, **lessons are copyright freeCodeCamp** | Full web curriculum | **Link**, mainly for web topics |
| [LearnToCodeRPG](https://github.com/freeCodeCamp/LearnToCodeRPG) | `LICENSE` says BSD-3, the readme says "All rights reserved" | Story game with quizzes, made in Ren'Py | **Ideas only** unless they confirm. Its quiz shape (answer, wrong answers, why) is good |
| [JavaScript30](https://github.com/wesbos/JavaScript30) | **None**, so no right to copy | 30 small web page projects | **Link**, for web topics |
| [Beginner's TypeScript](https://github.com/total-typescript/beginners-typescript-tutorial) | GPL-3.0 | 18 type exercises for people who know JavaScript | **Link.** Topics used as a checklist |

### Found while researching

| Project | Licence | Use |
|---|---|---|
| [Exercism JavaScript](https://github.com/exercism/javascript) | MIT | **Import**: 37 concept texts, and concept exercises that cover almost all of core coding |
| [Exercism problem specifications](https://github.com/exercism/problem-specifications) | MIT | **Import**: test data as plain JSON, for 143 exercises and 2,332 cases |
| [Exercism TypeScript](https://github.com/exercism/typescript) | MIT | **Import**: typed starting code for many of the same exercises |
| [Odin Project exercises](https://github.com/TheOdinProject/javascript-exercises) | MIT (the exercises, not the course) | **Import** a few: small, early, function-shaped |
| [javascripting](https://github.com/workshopper/javascripting) | MIT | **Borrow** texts: very short first explanations |
| [JavaScript Algorithms](https://github.com/trekhleb/javascript-algorithms) | MIT | **Borrow** for algorithms |
| [Design Patterns in TypeScript](https://github.com/torokmark/design_patterns_in_typescript) | MIT | **Borrow** examples; needs rewriting around simple programs |
| [Type Challenges](https://github.com/type-challenges/type-challenges) | MIT | Later, advanced types |
| [Blockly Games](https://github.com/blockly-games/blockly-games) | Apache 2.0 | Not needed: for younger beginners |
| [Web Dev for Beginners](https://github.com/microsoft/Web-Dev-For-Beginners) | MIT | **Borrow** for the light web track |
| [TypeScript handbook](https://github.com/microsoft/TypeScript-Website) | CC BY 4.0 | Link; short quotes with credit |
| [MDN](https://github.com/mdn/content) | Text CC BY-SA 2.5 | Link from the glossary |
| javascript.info, Eloquent JavaScript, Odin course, You Don't Know JS | Non-commercial | Link only |

Every import keeps its licence and credit in a `THIRD_PARTY.md`.

### Does this curriculum already exist?

Not as a whole, as far as we found. Most parts do. This is from a search, not a full survey, and from descriptions rather
than taking the courses.

| Existing course | Same as ours | Different from ours | Learn from it |
|---|---|---|---|
| [Execute Program](https://www.executeprogram.com/) (paid) | Short text with runnable examples; JavaScript and TypeScript | Locks lessons; brings back old examples on a schedule; small set of topics | [Its reviews](https://www.executeprogram.com/spaced-repetition): a missed item returns sooner |
| [MIT Software Construction](https://web.mit.edu/6.102/www/sp25/) (CC BY-SA 4.0) | Closest to our design track, and in TypeScript: testing, code review, specifications, abstract data types, interfaces, debugging | University level, long readings | **Best guide for design:** its order, and its focus on specifications |
| [Exercism](https://exercism.org/tracks/javascript) (MIT) | A concept lesson, then practice | Practice doesn't mix topics on purpose; little on design | Exercises to import |
| [freeCodeCamp](https://www.freecodecamp.org/news/freecodecamps-new-javascript-certification-is-now-live) | Lessons, workshops, labs, quizzes | Built around certificates and web pages | Going from guided to unguided work |
| [Beginner's TypeScript](https://github.com/total-typescript/beginners-typescript-tutorial) (GPL-3.0) | One idea per exercise | Types only | Broken code that shows why a type is needed |

**What we did not find together anywhere:** final tests that hide which concept to use, design taught to teenagers in small
steps, and version control practised on a game in the same editor.

**What the comparison suggests we add:**

- *Topics from MIT*: specifications, equality, invariants, choosing test cases and race conditions (section 3.5).
- *Review over time*: "Suggested next" can sometimes offer an old final-test problem. Optional, no streaks.

**For version control:**

| Project | Licence | Use |
|---|---|---|
| [Git Katas](https://github.com/eficode-academy/git-katas) | MIT | **Adapt** the situations: `basic-revert`, `bad-commit`, `bisect`, `merge-conflict`, `reverted-merge`. They need a command line, so we rebuild them |
| [Learn Git Branching](https://github.com/pcottle/learnGitBranching) | MIT | **Borrow** its way of drawing branches. It teaches the graph, not the code in it |
| [Oh My Git!](https://github.com/git-learning-game/oh-my-git) | Blue Oak 1.0.0 (permissive) | Ideas. A separate desktop game with real git |
| [GitHub Skills: review pull requests](https://github.com/skills/review-pull-requests) | MIT | Ideas. Needs a GitHub account |
| [Gilded Rose](https://github.com/emilybache/GildedRose-Refactoring-Kata) | MIT | Refactoring practice for the design track |

Studies of students reviewing code are mostly small. They
[suggest checklists help](https://ar5iv.labs.arxiv.org/html/2101.04837) beginners find faults, so reviews start with a
short one: Does it do what it says? What about empty or extreme values? Does it change anything else? Is it tested?

### How well Exercism fits

Our `Check` holds a name, arguments and an expected result. Of the 143 exercises with test data, **75 have that
shape**: one function, no expected errors, no sequence of commands. This was measured from the data. We have not run
their solutions through our checker, so expect some to need fixes. Function signatures would be written by us: many of
their typed files leave them out on purpose.

## 5. The other categories

Now: **P** = practised in tic-tac-toe. **-** = not covered. Goal: **Light** or **List** (named here, not planned).

### 5.1 Algorithms and performance (goal: Light)

| Concept | Now | Material |
|---|---|---|
| Counting steps, Big O by feel | - | Ours: the same task on 10 and 10,000 items |
| Searching: one by one, halving | P (one by one) | `binary-search` |
| Sorting | - | JavaScript Algorithms |
| Time or space: remembering answers | - | JavaScript Algorithms |
| Stack, queue | - | `matching-brackets` |
| Grids and shortest paths | - | JavaScript Algorithms |
| Looking ahead in a game (minimax) | - | Ours: `chooseMove` for tic-tac-toe, already planned |
| Linked lists, trees, graphs, hashing, dynamic programming | - | List |

### 5.2 Web (goal: Light)

| Concept | Now | Material |
|---|---|---|
| HTML, CSS, the page as a tree, events | - | Web Dev for Beginners; link JavaScript30 |
| The event loop, and why a game must not block | - | Ours, using the debugger |
| Browser and server, requests, JSON | - | Web Dev for Beginners |
| Saving in the browser | - | Ours: save a game |
| Single-page apps, React or Vue, edge nodes, caching, accessibility | - | List |

### 5.3 System design, with security basics (goal: List)

Persistence and databases, caching, networking, APIs, messaging and queues, scaling, failure and retries, consistency,
deployment, CI/CD, configuration, containers, cost.
Security basics: never trusting input, secrets, browser code being public, login and permission, personal data.
Best single source to link: [System Design Primer](https://github.com/donnemartin/system-design-primer) (CC BY 4.0).

### 5.4 Observability (goal: List)

Logging, metrics, tracing, alerts, health checks, error reporting, data provenance, audit trails.
One light touch: useful `console.log` messages, next to the debugger.

### 5.5 Maths and tools (goal: Light)

**Maths for games.** Taught inside the lesson that first needs it, not as a separate course.

| Topic | Used for |
|---|---|
| Rounding and remainder | A click to a board cell; whose turn it is; wrapping round a list |
| Coordinates and grids | Where things are on a screen, where y grows downward |
| Distance | Is the pointer inside a circle? |
| Range and scaling | Keep a value between limits; fit a picture to a box |
| Chance | A fair dice, shuffling a list |
| Speed and time | Moving evenly on fast and slow computers |

Left out: angles, vectors and matrices, until a project needs them.

**Tools.** Learnt by using them in the studio, with no account anywhere else.

| Topic | In the studio |
|---|---|
| Version control | Its own track (3.3), using the tool below |
| Automatic checks | Already there: syntax and tests while typing. Later the type checker |
| Documentation | Comments that say why; writing a short readme for your own game |
| Reading and reviewing code | Compare two versions and say what changed and why |
| Packages | Short reading only |

**Version control in the editor.** It uses git's words, so the ideas carry over to real git later.

| Part | What it does |
|---|---|
| Commit | "Save this version" with a short message. Always the learner's own action |
| History | A list of versions with message and time, and how many tests passed |
| Compare (diff) | Two versions side by side, or now against any version |
| Go back | Restores an older version as a new one, so nothing is lost |
| Branch (later) | Try an idea apart from the main code, then keep it or drop it |

Pull requests and conflicts appear only as prepared exercises (3.3). Left out: remotes, pushing and command-line git.
Versions are kept in the browser like today's drafts, so clearing its data removes them, and they do not follow the
learner to another computer. A host site can save them through the planned `ProjectStore`. An export to a file is the
simple backup.

## 6. How it fits our platform

**Kept:** the game format, fixed signatures, quiet checks and green ticks (they show state, not reward), Explain this,
Guide, Tests tab, debugger, sandbox.

**New: a lesson view.** Text on one side, a short program and its console on the other. No file tree and no game.

**New: the overview**, a plain list of topics by group:

- Each topic is *not started*, *in progress* or *completed*, with its four steps as small marks that open that step.
- One line at the top says **Suggested next**: finish what is in progress; otherwise the first topic whose earlier topics
  are completed.

| Part | What changes |
|---|---|
| `packages/lessons` (new) | Topics, their four steps, and which topics each one builds on |
| Studio | Every entry must be a full game today; lessons need a smaller shape |
| Checks | Today: arguments in, result out. To add: expected errors, functions as inputs, several calls on one object, waiting |
| Exercises | Write (works today), predict the output, choose and explain, write the tests |
| Version control | New panel, stored beside the drafts. `@codemirror/merge` shows differences, `node-diff3` merges (both MIT). `isomorphic-git` (MIT) is real git in a browser, if we ever need it |
| Import script | Turns Exercism's JSON into our checks once, for us to edit |
| Type checking | Built 2026-12-30 for lessons (`studio/src/types/`): TypeScript 5 in a worker, only loaded by lessons about types. Not in the game studio yet |

Group 1.1 uses plain JavaScript, which is also valid TypeScript. Types follow from 1.2.

**What the new order asks of the platform**

- **Checks without functions.** 1.1 and 1.2 come before functions, but every check today calls a function. We need a second
  kind: run a short program, then check a variable's value or what was printed.
- **Type checking early.** It is now needed for 1.2, not later. A lesson about types is weak if wrong types aren't caught.
  The size of the download and the right TypeScript version for a browser still have to be researched.
- **Checking the learner's own tests.** For F5 and F6: run them against one correct function and several with a hidden bug.
  Good tests pass the first and catch the others.
- **The stepped memory picture**, for 1.7.

## 7. Plan

1. **One complete topic, all four steps:** *D2 lists*, once approved, with the lesson view and the new kind of check
   (a variable's value or printed text). Then the rest of 1.1 and the overview.
2. **Type checking** in the editor, then 1.2.
3. **1.3 and 1.4**, with checking of the learner's own tests. Then the **foundation check**: two projects and the new kinds
   of task (choices with reasons, writing a spec). **Try the whole foundation with learners** and fix it.
4. **1.5 to 1.8** in order, with the stepped memory picture for 1.7. Links from tic-tac-toe's functions to their topics.
5. **Optional extras (1.9)**, when a learner wants them.
6. **2.0**, once its topics are approved: version control in the editor and its track, more design (starting with
   polymorphism as worked through above), programs, several things at once. This needs the new kinds of check.
7. **Later:** algorithms and web, with a simple game where one fits.
