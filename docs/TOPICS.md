# Topics: every class we could teach, and what goes in it

Written 2026-12-31, to plan the books after Programming 101. **The topics are proposed.** The owner approves them per class before any are
written (`CURRICULUM.md`, 3.7). What is decided already is at the end. Programming 101 itself is decided and lives in `CURRICULUM.md`, 3.0.

- **List 1** has the large categories, as classes.
- **List 2** has the key topics of each class.
- After that: ideas that run through every class, what we compared with, what our plan was missing, and what to build first.

## How classes are numbered

The hundreds are the level and the last digit is the subject, as decided on 2026-12-30. So 202, 302 and 402 are the same subject, each time harder.

| Level | Meaning | Expects |
|---|---|---|
| 100 | A start, from nothing | Typing and simple sums |
| 200 | The foundations of a subject | Programming 101 |
| 300 | Building real, larger things | One or more 200 classes, named per class |
| 400 | How it works underneath, or a specialty | One or more 300 classes |

| Last digit | Subject |
|---|---|
| 0 | Math |
| 1 | Programming and design |
| 2 | Data structures and algorithms |
| 3 | Working together, and shipping software |
| 4 | The web and interfaces |
| 5 | Computers and operating systems |
| 6 | Databases and networks |
| 7 | Data analysis and machine learning |
| 8 | Games and graphics |
| 9 | Security |

## List 1: the classes

| Class | Name | What someone can do afterwards | Needs | Similar classes |
|---|---|---|---|---|
| **101** | Programming | Write small programs from a spec, test them, and fix them | - | MIT 6.100A, Harvard CS50 (first weeks) |
| **201** | Objects and Design | Build a program from parts that are easy to test and change | 101 | MIT 6.1010, 6.1020 |
| **211** | A Second Language: Java | Carry what they know to another language, and prepare for the AP exam | 101; 201 helps | AP Computer Science A, MIT 6.9560 |
| **301** | Software Architecture | Design a large system in parts, and explain the choices | 201, 203 | MIT 6.1040, Berkeley CS 169A |
| **311** | How Languages Work | Build a small language, and see most differences between languages as choices in its parser, compiler and runtime | 201; trees from 202 help | MIT 6.1100, 6.1120, Berkeley CS 164 |
| **202** | Data Structures and Algorithms | Pick the right structure, and say how a program slows down as data grows | 201 | MIT 6.1210, Berkeley CS 61B |
| **302** | Algorithm Design | Solve new problems with known methods, and argue that the answer is right | 202, 210 | MIT 6.1220, Berkeley CS 170 |
| **402** | Theory of Computation | Know what computers can't do, and what they can't do quickly | 302 | MIT 6.1400, Berkeley CS 172 |
| **203** | Coding with Others | Work in a shared repository: branches, reviews, conventions, automatic checks | 101 | MIT's Missing Semester, 6.102's Git lessons |
| **303** | Shipping and Running Software | Release software, watch it run, and repair it when it fails | 203, 204 | Missing Semester (shipping code), CS50 Web (CI/CD) |
| **204** | Web Development | Build a web app with pages, a server and saved data | 201 | MIT 6.4500, 6.9620, CS50 Web |
| **304** | Interface Design | Design for real people, and test it with them | 204 | MIT 6.4500, Berkeley CS 160 |
| **205** | How Computers Work | Follow a program down to memory and the processor | 101 | MIT 6.1903, 6.1910, Berkeley CS 61C |
| **305** | Operating Systems and Performance | Do several things at once safely, and make slow code fast | 205, 202 | MIT 6.1810, 6.1060, Berkeley CS 162 |
| **206** | Databases | Design tables, ask questions of them, and keep data correct | 201 | Harvard CS50 SQL, MIT 6.5830, Berkeley CS 186 |
| **306** | Networks and Distributed Systems | Build systems on several computers that survive failures | 204, 206 | MIT 6.1800, 6.5840, Berkeley CS 168 |
| **307** | Data Analysis | Answer questions with data, test the answer, and show it honestly | 201, 210 | MIT 6.100B, 6.C35, Berkeley CS C100 |
| **407** | Machine Learning | Train, judge and use models, and know their limits | 307 | MIT 6.3900, Berkeley CS 189 |
| **208** | Game Development | Build a 2D game: loop, input, scenes, collisions, animation | 201 | MIT 6.4570, Harvard CS50 2D |
| **308** | Graphics and Simulation | Draw and move things with math, and make worlds that act on their own | 208, 210 | MIT 6.4400, Berkeley CS 184 |
| **309** | Security | Find weaknesses in software, and build it so that they aren't there | 204, 205 | MIT 6.1600, Berkeley CS 161 |
| **210** | Math for Programmers | Use logic, counting, chance and vectors in programs | 101 | MIT 6.1200, 6.3700, Berkeley CS 70 |

211 and 311 end in 1 because they are about programming. "Needs" is our own choice, and often lighter than what the college asks for.

## List 2: the key topics

**Key** topics are what the class is for. **Then** topics go deeper, and can wait or be left out. Codes such as `D6` are topics that `CURRICULUM.md`
already describes. Each chapter would end with a milestone, as in 101; a class gets a larger one at the end.

### 101 Programming (decided)

| Chapter | Key topics |
|---|---|
| 1 First steps | Editor; errors; variables; comparing and logic; `if` and `switch`; loops |
| 2 Data | Strings; arrays; arrays of arrays; objects; null, undefined and NaN |
| 3 Types and functions | Types; unions; optional values; what types can't check; inputs and results; types for functions; scope; writing test cases |
| 4 Interfaces and objects | Maps; interfaces; the shape of your data; read-only data; functions inside objects; many objects of one kind; private insides; testing from the outside |
| 5 Reading and debugging | Error messages; finding a bug step by step; the debugger; unfamiliar code |
| 6 Two larger games | Making a copy (`D6`); tic-tac-toe; Snake |

### 201 Objects and Design

| Chapter | Key | Then |
|---|---|---|
| Small, clear functions | Good names, one job per function (`B1`); breaking a problem down (`B2`); pure functions and side effects (`B3`); repetition; code smells; refactoring | Comments that say why |
| Data that is shared | References (`M3`); pass by value or reference; shared data, and copying data inside data; equality (`D7`); taking values apart (`D8`); Set, Map and Record (`D10`) | What copying costs (`M4`); immutable data |
| Functions as values | Functions as values (`F7`); closures (`F8`); `map`, `filter`, `reduce` (`D9`); recursion (`F9`); data inside data | Iterators and generators; functional style; composing functions |
| Promises between parts | Specifications: requires and gives back; throwing and catching errors; failing early; files, import and export | Designing a spec: how much to promise; assertions |
| Objects in depth | Abstraction; invariants; changing the inside and keeping the outside; interfaces; polymorphism; composition; inheritance and its best practices; generic types | Abstract classes; static members; type guards; substitution (any subtype works in place of its parent) |
| Testing and design | Tests first; black box and white box; table-driven tests; testing seams and stand-ins; coupling and cohesion; first patterns: strategy, state, observer, command, factory | Golden data sets; SOLID; property tests; coverage; more patterns: adapter, decorator, composite, iterator |

### 211 A Second Language: Java

| Chapter | Key | Then |
|---|---|---|
| From TypeScript to Java | Fixed types; `int` and `double`; classes everywhere; `String` methods; `ArrayList`; reading documentation | Compiling and running; packages |
| For the AP exam | Creating classes; 2D arrays; searching and sorting; reading text files; tracing recursion; writing code by hand | Past exam questions |
| Languages compared | What is the same everywhere; what Java's compiler checks that TypeScript's doesn't | Reading a little Python and C (why they differ is in 311) |

### 301 Software Architecture

| Chapter | Key | Then |
|---|---|---|
| From a goal to a spec | Requirements from users; functional and quality requirements; use cases and user stories; what is not included; decision records; splitting a goal into specs | Estimating; risks; product discovery |
| Dividing a system | Layers; modules and their borders; dependencies and their direction; client and server; events; model, view and controller; plugins | Pipes and filters; hexagonal architecture; domain-driven design; monolith or services |
| Interfaces for other programmers | API design; consistent names and errors; contracts; versions and compatibility | Hyrum's law: people depend on everything they can see; deprecating |
| Living with a large codebase | Reading a large system; technical debt; large refactorings in small steps; legacy code; diagrams that help; several repositories or one | Build systems; feature flags; migrating data |
| Quality in the large | Integration and end-to-end tests; test plans; reliability; what to log | Formal specifications; model checking |

### 311 How Languages Work

Parsers, transpilers and compilers (the owner's direction, 2026-12-31). There is no tour of languages: each chapter builds one stage, and shows how languages
chose differently there. One small language grows through the class, such as a drawing language with `forward 10` and `right 90`.
Our own tools are the real examples: TypeScript becomes JavaScript on every Run, and the engine's core is compiled to WebAssembly.

| Chapter | Key | How languages differ here | Then |
|---|---|---|---|
| From text to a tree | Splitting into tokens; grammars; parsing; syntax trees; error messages that help | Braces or indentation; whether `;` is needed; `&&` or `and` | Parser generators; macros |
| Running the tree | Interpreters; variables and scope from the inside; functions and closures | Passing values or references; what counts as true | Lazy evaluation |
| From one language to another | Transpilers; changing a tree; writing code from a tree; source maps | TypeScript to JavaScript; new syntax for old browsers | Formatters and linters, which use the same tree |
| Checking before running | How a type checker works; working out types | Static or dynamic types; null allowed or not | Generics from the inside; ownership |
| Down to the machine | Bytecode and virtual machines; compilers; just in time; WebAssembly | Interpreted, compiled or in between: Python, C, Java, JavaScript | Optimization |
| While it runs | Stack and heap; garbage collection | Collected (JavaScript, Java), by hand (C), or by ownership (Rust) | Reference counting |

### 202 Data Structures and Algorithms

| Chapter | Key | Then |
|---|---|---|
| How fast is it? | Counting steps; Big O; best, worst and average; time or space; measuring | Amortized cost; Omega and Theta |
| Searching and sorting | Linear and binary search; insertion and selection sort; merge sort; quicksort; comparing with your own rule; stable sorting | Counting and radix sort; the limit for sorting by comparing |
| Lines of data | How arrays grow; linked lists; stacks; queues and deques | Ring buffers; sentinels |
| Hashing | Hash functions; hash tables; collisions; sets and maps from the inside | Rehashing; Bloom filters |
| Trees | Binary trees; search trees; walking a tree; heaps and priority queues; tries | Balanced trees; B-trees; disjoint sets |
| Graphs | Storing a graph; breadth-first and depth-first search; shortest path (Dijkstra); ordering by dependency | A*; minimum spanning trees |

### 302 Algorithm Design

| Chapter | Key | Then |
|---|---|---|
| Ways to solve a problem | Brute force; divide and conquer; greedy; backtracking; dynamic programming; remembering answers | Branch and bound; reducing one problem to another |
| Showing that it's right | Loop invariants; proof by induction; recurrences | Lower bounds |
| Games and search | Minimax; pruning; heuristics; A* | Monte Carlo tree search |
| Harder graphs and strings | Shortest paths with negative costs; network flow; matching text | Suffix arrays; geometry; number algorithms |
| When exact is too slow | Randomized algorithms; approximation; sampling | Streaming; parallel algorithms |

### 402 Theory of Computation

| Chapter | Key | Then |
|---|---|---|
| Simple machines | Finite state machines; regular expressions; what they can't do | Pushdown machines; context-free languages |
| What can be computed | Turing machines; the halting problem; reductions | Lambda calculus; the Church-Turing thesis |
| What can be computed quickly | P and NP; NP-complete problems; what to do with one | Space; randomness; quantum computing |

### 203 Coding with Others

| Chapter | Key | Then |
|---|---|---|
| Version control | Commits and history; reading a diff; undoing a change; branches and merging; conflicts; finding when a bug arrived | Rebasing; tags; how git stores data |
| Reviewing | Reviewing a pull request; giving and taking comments; small changes; issues | Reviewing code written by AI |
| Conventions | Formatting; linting, and why it warns about code that runs; naming rules; a style guide; documentation and a readme | Writing a lint rule |
| Tools | The command line; files and paths; packages and dependencies; semantic versions; build scripts; environment variables | Shell scripts; regular expressions; remote computers |
| Automatic checks | Continuous integration; checks before a commit; test coverage | Flaky tests; fast builds |
| Being on a team | Asking good questions; planning work; writing for others; pair programming; open source and licenses | Conflict; roles; estimates |

### 303 Shipping and Running Software

| Chapter | Key | Then |
|---|---|---|
| Releasing | Builds that can be repeated; environments; configuration and secrets; continuous deployment; rolling back; feature flags | Packaging and publishing; gradual releases |
| Where it runs | Servers and hosting; containers; the cloud; content delivery networks; cost | Orchestration; infrastructure as code; serverless |
| Knowing what it does | Logs; metrics; traces; health checks; alerts; error reports | Audit trails; where data came from; service goals and error budgets |
| When it fails | Finding the cause; incidents and reports without blame; backups and restoring; retries and timeouts | Load tests; breaking things on purpose |

### 204 Web Development

| Chapter | Key | Then |
|---|---|---|
| Waiting | Callbacks and the event loop; promises and `await`; running tasks together; errors while waiting; race conditions | Canceling; workers; streams |
| Pages | HTML; CSS and layout; the page as a tree; events; forms; different screen sizes; accessibility basics | Web components; animation; performance |
| Interfaces with state | One source of truth; drawing from state; components; routes | A framework such as React; server rendering |
| Browser and server | Requests and responses; HTTP; JSON; checking data from outside; building an API; saving in the browser | GraphQL; WebSockets; caching |
| People and safety | Logins and sessions; permissions; cookies; never trusting input; personal data; putting it online | Signing in with another account; offline apps |

### 304 Interface Design

| Chapter | Key | Then |
|---|---|---|
| Understanding people | You are not the user; interviews and watching; user stories; what people notice and remember | Surveys; personas |
| Designing | Sketches and prototypes; layout, type and color; feedback and errors; consistency; undo | Design systems; motion; sound |
| For everyone | Contrast; keyboard and screen readers; captions; languages and formats | Assistive technology; standards (WCAG) |
| Checking a design | Usability tests; reviewing with rules of thumb; measuring | Comparing two versions; dark patterns and why to avoid them |

### 205 How Computers Work

| Chapter | Key | Then |
|---|---|---|
| Everything is a number | Bits and bytes; binary and hexadecimal; negative numbers; decimals and why 0.1 + 0.2 isn't 0.3; text and Unicode; pictures and sound as numbers | Bit operations; compression |
| Memory | Memory and addresses (`M1`); pointers, shown in C (`M2`); stack and heap; what copying costs (`M4`) | Allocating and freeing; memory layout of objects |
| The processor | Logic gates; adding with gates; registers; instructions; assembly, to read; from source code to machine code | Building a small processor; pipelines |
| Fast and slow memory | Caches; why order matters; disk and network next to memory | Cache coherence; graphics processors |

### 305 Operating Systems and Performance

| Chapter | Key | Then |
|---|---|---|
| What an operating system does | Processes; files; system calls; permissions; virtual memory | Device drivers; file systems from the inside; virtual machines |
| Several things at once | Threads; race conditions; locks; deadlock; passing messages; atomic changes | Scheduling; lock-free structures; memory order |
| Measuring | Profiling; benchmarks; finding the slow part; latency and throughput | Amdahl's law; flame graphs |
| Making it fast | Better algorithm first; fewer allocations; data laid out for the cache; batches; parallel work; WebAssembly | Vector instructions; graphics processors for computing |

### 206 Databases

| Chapter | Key | Then |
|---|---|---|
| Tables | Why not a file; tables, rows and keys; relations; designing a schema; removing repeats (normalization) | Entity diagrams; when to repeat data on purpose |
| Asking questions | SQL: select, filter, sort, join, group; changing data; views | Window functions; relational algebra |
| Keeping it right | Constraints; transactions; two changes at once; migrations; SQL injection; backups | Isolation levels; recovery logs |
| Keeping it fast | Indexes; reading a query plan; caching | B-trees; join methods |
| Other kinds | Documents; key and value; when to use which | Graph, time series and vector databases; search |

### 306 Networks and Distributed Systems

| Chapter | Key | Then |
|---|---|---|
| How the internet works | Packets and layers; addresses and names (DNS); TCP and UDP; HTTP; encryption on the way (TLS) | Routing; wireless; congestion |
| Many computers | Client and server; remote calls; queues; load balancing; caching; copies of data; splitting data | Peer to peer; edge computing; streaming |
| When parts fail | Timeouts and retries; doing it twice safely; consistency; the CAP trade-off | Agreement (Raft); clocks and order; transactions across computers |
| Playing together | Turn-based and real-time; who decides; hiding delay; cheating | Rollback; predicting movement |

### 307 Data Analysis

Taught in a notebook, as noted in `CURRICULUM.md`, 3.0. Projects: balance a game's numbers, and analyze recordings of automatic play.

| Chapter | Key | Then |
|---|---|---|
| Getting data ready | Reading files: CSV and JSON; missing and wrong values; tables of data; joining and grouping; where data came from; golden data sets | Pipelines; very large data |
| Describing it | Average, median and spread; distributions; outliers; comparing groups | Time series; places on a map |
| Showing it | Choosing a chart; scales; honest charts; explaining a result | Interactive charts; perception |
| Drawing conclusions | Samples; uncertainty; testing an idea; correlation isn't cause; fitting a line | Experiments; many tests at once |
| Simulating | Chance from a seed; running it many times; changing one thing | Optimizing; Monte Carlo methods |

### 407 Machine Learning

| Chapter | Key | Then |
|---|---|---|
| Learning from examples | Features and labels; training and test data; regression; classification; overfitting; nearest neighbors; decision trees | Regularizing; combining models |
| Judging a model | Accuracy and its traps; false positives and negatives; bias in data; a simple baseline | Explaining a model; drift |
| Neural networks | Neurons and layers; gradient descent; training a small network | Images (convolution); sequences; transformers |
| Other ways to learn | Grouping without labels; learning from rewards | Recommendations; playing games |
| Language models | How they work, simply; what they get wrong; building with one: prompts, tools, tests | Searching your own documents; agents; tuning |

### 208 Game Development

The Academy uses Jacquard Engine here, so every chapter is also something that the engine must support (`docs/engine/`).

| Chapter | Key | Then |
|---|---|---|
| The loop | The game loop; time between frames; input; drawing order; states of a game | Fixed time step; pausing; replays |
| Things in a scene | Nodes, parents and children; scripts; scenes; events and triggers; a camera | Components; reusing scenes; object pools |
| Moving and touching | Coordinates; speed; collision shapes; walls; areas; tile maps | Slopes; jumping that feels right; swept collisions |
| Look and sound | Sprite sheets and animation; easing and `lerp`; particles; music and effects; game screens | Shaders; adaptive music |
| Characters that act | State machines; following a path; simple choices; dialogue as data | Behavior trees; steering |
| Finishing a game | Rules and balance; levels; saving; playtesting; speed on slow computers | Making levels by program; translations; publishing |

### 308 Graphics and Simulation

| Chapter | Key | Then |
|---|---|---|
| Drawing | Pixels and color; lines and shapes; transparency; textures; how a graphics processor draws; shaders | Smooth edges; image filters |
| Moving with math | Vectors; matrices for moving, turning and scaling; curves and paths; blending animations | Moving a chain of joints |
| Physics | Forces; steps in time; bouncing; springs; many collisions at once | Rigid bodies; fluids |
| Worlds that grow | Noise; random maps; cellular automata; flocks | Growth rules; generating by constraints |

3D stays out, as in the engine.

### 309 Security

Taught as defense. Exercises only attack small programs that come with the lesson.

| Chapter | Key | Then |
|---|---|---|
| Thinking about security | What to protect, and from whom; least privilege; defense in layers; trust; mistakes people make | Risk; policies |
| Weak spots in software | Injection; cross-site scripting; forged requests; broken permissions; unsafe packages; leaked secrets | Memory errors in C; timing; race conditions |
| Cryptography, used well | Hashing; storing passwords; shared and public keys; signatures; certificates; why not to write your own | The math behind it; zero-knowledge proofs |
| Systems that hold | Sandboxes; the browser's rules; logins and tokens; updates; finding bugs with random input (fuzzing); what to do after a break-in | Hardware security; forensics |

### 210 Math for Programmers

A topic is taught inside the class that first needs it. This class collects them for those who want the whole.

| Chapter | Key | Then |
|---|---|---|
| Logic and sets | Truth tables; simplifying conditions; sets; relations; functions in math and in code | Predicate logic |
| Numbers | Remainders; rounding; number bases; primes; logarithms | Modular arithmetic for cryptography |
| Proof and counting | Proof by example and by contradiction; induction; permutations and combinations; graphs | Recurrences |
| Chance | Probability; expected value; conditional probability; distributions | Bayes' rule; Markov chains |
| Space | Coordinates; distance; angles; vectors; matrices | Rates of change (calculus), for 407 |

## Ideas that run through every class

These get no class of their own. Each class teaches its part, so nobody can miss them by skipping one.

| Idea | Where it is strongest |
|---|---|
| Specs and test cases | Every lesson; deepest in 201 and 301 |
| Reading code by others | 101 chapter 5, 203, 301 |
| Security | 204, 206, 303; whole in 309 |
| Speed | 202, 208; whole in 305 |
| Accessibility | 204, 208; whole in 304 |
| Privacy, fairness, law and licenses, and effects on people | 203, 204, 307, 407 |
| Explaining your work in writing | 203, 301, 307 |
| Working with AI | 203 and 407 only |
| History: why it is this way | One paragraph in a lesson, where it helps |

## What we compared with

| Source | What it gave | May we adapt its text? |
|---|---|---|
| MIT's course catalog (course 6), and [6.102](https://web.mit.edu/6.102/www/sp25/)'s 19 readings | The classes, and the topics of 201 | 6.102: yes, CC BY-SA with credit |
| [MIT OpenCourseWare](https://ocw.mit.edu/) | Free course material for many of our 300 and 400 classes | No, non-commercial: link only |
| [MIT's Missing Semester, 2026](https://missing.csail.mit.edu/) | 203 and 303; it now also covers coding with AI agents | No, non-commercial: link only |
| [CS2023](https://csed.acm.org/knowledge-areas/), the recommendations of ACM, IEEE and AAAI for a computer science degree | The check that nothing large is missing (below) | Used as a checklist only |
| [Berkeley's courses](https://www2.eecs.berkeley.edu/Courses/CS/) and [CS 61B](https://sp25.datastructur.es/) | The second opinion on classes; the order of 202 | Checklist only |
| Harvard's [CS50](https://cs50.harvard.edu/x/) and [CS50 Web](https://cs50.harvard.edu/web/) | The order for beginners; 204 | Checklist only |
| [OSSU](https://github.com/ossu/computer-science) and [Teach Yourself CS](https://teachyourselfcs.com/) | What people who teach themselves are told to study | Checklist only |
| [SWEBOK 4](https://www.computer.org/education/bodies-of-knowledge/software-engineering), the IEEE's guide to software engineering | 301 and 303 | Checklist only |
| [The Odin Project](https://www.theodinproject.com/paths/full-stack-javascript) and [roadmap.sh](https://roadmap.sh/roadmaps) | What jobs ask for, mostly 204 and 303 | Checklist only |
| [Game Programming Patterns](https://gameprogrammingpatterns.com/contents.html) | 208: loop, state, component, object pool | Code yes (MIT), text no |

These were read as outlines, catalogs and topic lists, not followed as courses. SWEBOK's own page couldn't be opened, so that one is from its list of
18 areas. Stanford's and Carnegie Mellon's pages couldn't be opened, so they aren't included.

**Check against the 17 areas of CS2023:**

| Area | Our classes | Area | Our classes |
|---|---|---|---|
| Algorithmic foundations | 202, 302, 402 | Networking | 306 |
| Architecture and organization | 205 | Operating systems | 305 |
| Artificial intelligence | 407, search in 302 | Parallel and distributed computing | 305, 306 |
| Data management | 206, 307 | Software development fundamentals | 101, 201 |
| Programming languages | 201, 311 | Software engineering | 203, 301, 303 |
| Graphics | 208, 308 | Security | 309 |
| Human-computer interaction | 304 | Society, ethics and the profession | Through every class |
| Math and statistics | 210, 307 | Systems fundamentals | 205, 305, 306 |
| | | Specialized platforms | 204, 208 |

**Left out on purpose:** electronics and chip design, robotics, embedded devices, phone apps, 3D and virtual reality, computer vision and speech beyond a
mention, quantum computing beyond a mention, blockchains, and courses on one product or framework.

## What our plan was missing

1. **Topics that lost their place.** The older plan had sixteen topics in 1.5 to 1.8. When 101 got its six chapters, only one of them came along: many
   objects of one kind (`B4`). One more is now back in 101 (`D6`), and the other fourteen are in 201 and 205 above.
2. **Tic-tac-toe needs one of them.** Chapter 6 of 101 has tic-tac-toe, and placing a mark without changing the old board needs copying (`D6`), so it
   comes first now. Good names and breaking a problem down (`B1`, `B2`) would help there too, but stay in 201.
3. **New compared with our notes:** requirements, designing for people, operating systems, databases and networks as real subjects, languages and compilers,
   statistics, theory, and running software after its release.
4. **The front page promises** large systems, several repositories and teams. That is 203, 301 and 303 together.

## What to build first

| Order | Class | Why |
|---|---|---|
| 1 | Finish 101 | Chapters 4 to 6 are still to write |
| 2 | **201** Objects and Design | Nearly everything else needs it, and MIT's readings can be adapted for most of it |
| 3 | **203** Coding with Others | Only needs 101, was already planned as its own track, and is what working with others or with AI depends on |
| 4 | **208** Game Development | Runs next to the engine: each engine step gives a chapter, and each chapter tests the engine |
| 5 | **202** Data Structures and Algorithms | The class that colleges and job interviews expect most |
| 6 | **204** Web Development, then **206** Databases | Opens 303, 304, 306 and 309 |
| Later | 205, 210, then the 300s; 307 when the notebook has charts | 400s last |

203 and 208 can be written at the same time as 201's later chapters. 205 and 210 can lend single lessons earlier.

## Decided by the owner, 2026-12-31

1. **AI as a topic:** none in 101 and 201. 203 covers reviewing code written by AI, and 407 covers building with language models.
2. **Copying before tic-tac-toe:** 101 gets one practical lesson, Making a copy (`D6`), at the start of chapter 6: `=` doesn't make a new array, `[...board]` does.
   References (`M3`) and pass by value or reference are for 201, and pointers for 205.
3. **Data analysis and machine learning** are two classes, 307 and 407.
4. **Java** is a class of its own, 211.
5. **No class about programming languages as such.** 311 teaches parsers, transpilers and compilers, and compares languages on the way. It replaces 401.

The key topics of each class are still proposed. The owner approves them per class, before its first lesson is written.
