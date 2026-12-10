# My Study Room

### ELTE AI & Computer Science study hub

[Open the live site](https://chaninjung.github.io/my-study-room/) · [Architecture notes](docs/MyStudyRoom_ARCHITECTURE.md)

**My Study Room** is a student-built learning site for ELTE (Eötvös Loránd University) AI and Computer Science courses. It combines public visual concept lessons with sign-in-protected course tools, practice questions, mock exams, study records, and exam schedules.

![My Study Room home](docs/images/home.png)

> Built for studying, not for replacing official course material. Always use Moodle/Canvas and lecturer announcements as the final source for dates, rules, and grading.

## What is inside

### Public Theory Study

These pages are available without an account:

- **Artificial Intelligence / Basic AI**
  - Search Algorithms: BFS, DFS, backtracking, UCS, A*, hill climbing, and minimax
  - Transformers: decoder-only, encoder-only, and encoder-decoder variants
  - Unsupervised Learning: clustering, autoencoders, denoising, and sample generation
  - RLHF: pre-training, supervised fine-tuning, reward-model training, and RL fine-tuning
- **Data Science**
  - Bilingual Big Data Analysis notes
  - Part 1 and Part 2
  - Original document structure, indentation, red emphasis, and yellow/green highlights preserved
  - Natural page scrolling and a full-document “open in new tab” option
- English is the default; the language button switches Theory Study to Korean when a Korean version exists.

Below, Theory Study lessons are part of the same learning workflow as the course rooms, where students can move from reading and visual concepts into timed exam practice.

![Practice exam interface](docs/images/exam-practice.png)

Mathematics and Python Theory cards are present as upcoming public-study areas.

### Sign-in course rooms

Only users with an `@inf.elte.hu` email can create an account and enter course rooms.

| Course | Main study features |
|---|---|
| **Deep Network Development** | Theory 1 and Theory 2 question banks, mock exams, NumPy practice, DND semester summary, lecture-specific predicted questions, coding test |
| **Introduction to Data Science** | Course overview, modular-test structure, question/answer study material, calendar, glossary, wrong-answer review |
| **Principle of Artificial Intelligence** | Professor-question practice, 176-question mock, six topic tasks, AI-generated lecture review, calendar |
| **Methods and tools for AI application** | Midterm-retake and final-exam schedule, rooms, Neptun reminders, course notices |
| **Introduction to the use of AI in Higher Education** | Core vocabulary, flashcards, sentence review, distinctions, and a short vocabulary quiz |
| **Hungarian Language** | Alphabet and pronunciation, essential phrases, grammar chapters, quizzes, and exam-preparation material |

## Main features

- Semester-based course catalog with search and course cards
- Public/open-access conceptual lessons and bilingual documents
- Responsive course detail pages with About, Guide, Calendar, and Learners views
- Multiple-choice and select-all exam sessions
- Timed and untimed practice modes
- Full mocks, topic tasks, lecture-specific practice, and range selection
- Random-question generator
- Wrong-answer review and local study history
- Glossary and flashcard workflows
- English/Korean UI switching
- Supabase sign-in and cross-device progress sync
- Private exam assets delivered only after authentication
- Docker-backed Python/PyTorch coding-test runner
- Print/offline pages for selected legacy study material

## Architecture

The production site is primarily a static application:

```text
Browser
  -> GitHub Pages (web/site)
  -> Supabase Auth and synced progress
  -> Supabase private exam assets
  -> Render coding-test API
      -> isolated Docker runner
```

Important boundaries:

- Public Theory Study HTML, CSS, JavaScript, and image assets live under `web/site/`.
- Private course questions are uploaded to authenticated Supabase storage rather than embedded in the public page.
- The DND coding test communicates with the service under `services/coding-test-runner/`.
- Course source material and derived study data live under `courses/`.
- Root-level `index.html` redirects to the deployed site under `web/site/`.

## Repository layout

```text
.
├── courses/                 # Course notes, source data, notebooks, assignments
│   ├── deep-network-development/
│   ├── introduction-to-data-science/
│   ├── principle-of-artificial-intelligence/
│   ├── introduction-to-the-use-of-artificial-intelligence-in-higher-education/
│   ├── hungarian-language/
│   └── methods-and-tools-for-ai-application/
├── web/
│   ├── site/                # GitHub Pages deployment
│   ├── src/                 # App source and shared styling
│   ├── tests/               # JavaScript validation suites
│   ├── tools/               # Data synchronization utilities
│   └── offline/             # Standalone/legacy HTML exports
├── services/
│   ├── coding-test-runner/  # Render/Docker API and execution service
│   ├── private/             # Encrypted private source packs
│   ├── parse_*.js           # Course-data parsers
│   └── migrate_exam_assets.py
├── docs/
│   ├── MyStudyRoom_ARCHITECTURE.md
│   └── images/              # README screenshots
└── .github/workflows/       # Pages and private-asset automation
```

## Data and privacy

The site uses two deployment paths:

- `main` runs `.github/workflows/pages.yml` and publishes `web/site/` to GitHub Pages.
- `master` runs `.github/workflows/exam-assets.yml` and uploads encrypted/private exam packs to Supabase.

Sensitive material is never meant to be served directly from the public static bundle. Private source files are encrypted in `services/private/` and decrypted only inside the upload workflow.

## Local development

### Open the static site

```text
Open web/site/index.html
```

For a browser-like local URL and easier same-origin testing, serve the folder with any static HTTP server.

### Run focused checks

```bash
node web/tests/theory_study_tests.js
node web/tests/pai_course_tests.js
node web/tests/run_tests.js
```

Some legacy checks depend on generated offline assets. The Theory Study suite is the focused validation for the public AI/Data Science pages and UI integrations.

### Sync course data

```bash
python web/tools/sync_course_data.py
```

### Coding-test service

See [services/coding-test-runner/README.md](services/coding-test-runner/README.md) for local startup, isolation, authentication, and deployment instructions.

## Content policy

Course slides, PDFs, assignment files, and professor-provided private material are not meant to be redistributed as-is. The repository should contain student-authored summaries, derived questions, or encrypted/private packs with the intended access controls.

## Search terms

ELTE, Eötvös Loránd University, ELTE inf, Artificial Intelligence, Computer Science, Deep Network Development, Introduction to Data Science, Principle of Artificial Intelligence, MTAI, Hungarian Language, exam practice, mock exam, AI study notes, `inf.elte.hu`

---

**Built by a student, for ELTE AI & CS students. Good luck with your studies.**
