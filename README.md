# respond.io onboarding · Product Designer assessment

**Chris Chan Yen Qi** · December 2026

| | Link |
|---|---|
| **Live prototype** (Task 2) | https://chanyenqi018-ui.github.io/respondio-onboarding/ |
| **Live Storybook** (5 components, all states) | https://chanyenqi018-ui.github.io/respondio-onboarding/storybook/ |
| **GitHub repo** | https://github.com/chanyenqi018-ui/respondio-onboarding |
| Second screen (Task 3) | https://chanyenqi018-ui.github.io/respondio-onboarding/screens/second-screen/ |
| Alternative design (Design 2, feature panel) | https://chanyenqi018-ui.github.io/respondio-onboarding/screens/design2-alternative/ |
| Brand system · Design 1 (dark onboarding) | https://chanyenqi018-ui.github.io/respondio-onboarding/brand-system/ |
| Brand system · Design 2 (white, 3 steps) | https://chanyenqi018-ui.github.io/respondio-onboarding/brand-system/design2/ |

**In one line:** I kept every one of respond.io's 9 real onboarding questions, but asked them one at a time, said why we ask, and let people skip anything that isn't needed. Then I made the 5 components reusable, wrote instructions an AI tool can follow, and used them to build a second screen.

---

## 🗺️ Where everything is

| Task | What | Where |
|---|---|---|
| Task 1 · Find the problem | Issues, ranking, chosen issue, measurement plan | [This README · Task 1](#task-1--find-the-problem) · screenshots in [`evidence/`](evidence/) |
| Task 2 · Build the improvement | Prototype (9 steps → tick → workspace) | [`screens/improved-step/`](screens/improved-step/index.html) |
| | Design tokens (colour, type, spacing) | [`tokens/tokens.css`](tokens/tokens.css) |
| | 5 reusable components | [`components/`](components/) |
| | Storybook stories (one entry per component, with states) | [`stories/`](stories/) → built into [`storybook/`](storybook/) |
| | Before/after, decisions, trade-offs, next steps | [This README · Task 2](#task-2--build-the-improvement) |
| Task 3 · Make it reusable | Component instructions + general rules | [`docs/components.md`](docs/components.md) |
| | Second screen built by an AI tool | [`screens/second-screen/`](screens/second-screen/index.html) |
| | The exact prompt + what I corrected | [`docs/prompt.md`](docs/prompt.md) |
| | How other teams adopt it | [This README · Task 3](#task-3--make-it-reusable) |
| Extra | Alternative design (Design 2): 3 screens + feature panel | [`screens/design2-alternative/`](screens/design2-alternative/index.html) |
| Extra | Brand system · Design 1 (dark onboarding) | [`brand-system/`](brand-system/index.html) |
| Extra | Brand system · Design 2 (white, 3 steps) | [`brand-system/design2/`](brand-system/design2/index.html) |
| Extra | Screenshots of every screen (desktop + phone) | [`docs/screenshots/`](docs/screenshots/) |

### Repo map

```text
README.md                  links, Task 1–3 answers
index.html                 redirects to the prototype (so the Pages root is the prototype)
tokens/tokens.css          colour, type, spacing, radius, motion
components/
  rio-components.css/.js   the 5 components (QuestionShell, StepProgress, OptionTile, TextField, ActionBar)
  layout.css               page frame shared by every screen (not a component)
  assets/                  respond.io logo + favicon
stories/                   one Storybook file per component
.storybook/                Storybook config
storybook/                 built Storybook (served at /storybook/)
screens/
  improved-step/           Task 2 prototype
  second-screen/           Task 3 screen made with an AI tool
  design2-alternative/     Design 2: 3 screens + feature panel
  design2-live-preview-old/  earlier Design 2 with live workspace preview
brand-system/              Brand system · Design 1 (dark onboarding)
  design2/                 Brand system · Design 2 (white, 3 steps)
docs/
  components.md            Task 3 instructions for AI tools and other teams
  prompt.md                Task 3 prompt + corrections
  screenshots/             PNGs of every screen
evidence/                  Task 1 screenshots of the current flow
```

### How to run it

- **Just look:** open `index.html` (or any `screens/*/index.html`) in a browser. No build step. Everything uses relative paths.
- **Local server:** `npm start` (runs `python3 -m http.server 8080`), then open http://localhost:8080.
- **Storybook (dev):** `npm install` then `npm run storybook`.
- **Storybook (build):** `npm run build-storybook` writes the static site to `storybook/`.
- **Deploy:** GitHub Pages → Deploy from branch → `main` / root. The prototype is the site root; Storybook is at `/storybook/`.

Plain HTML, CSS and JavaScript. No framework, so anyone (or any AI tool) can read a component in one file.

---

## 🔍 Task 1 · Find the problem

**How I worked.** I went through respond.io's new-user onboarding as a first-time user (3 screens, 9 questions) and then looked at the dashboard it drops you on. I looked for places where a new user could get confused, get stuck, or give up. Evidence for each issue goes in [`evidence/`](evidence/). No respond.io analytics were available to me, so I give **no baseline numbers**.

### Issue 1 · Step 2: a survey with no Skip and no reason given
| | |
|---|---|
| **Where it happens** | Onboarding step 2 of 3 (the qualification questions: industry, team size, main customers, why you chat with customers, role). |
| **What the user sees** | Several questions on one screen. No Skip. No line that says why respond.io asks. |
| **What goes wrong** | The user has to answer everything to move on, and does not know what they get back. Some pick random answers to get through. Some leave. |
| **Who is affected** | Every new user, before they have seen any value. |
| **Why it matters: for the user** | Effort and doubt at the very start. It feels like a form, not like setup. |
| **Why it matters: for respond.io** | Drop-off before the first channel is connected. Random answers also make the sales and product segmentation worse. |
| **Evidence** | [`evidence/step2-no-skip.png`](evidence/step2-no-skip.png) [ASK CHRIS: add file. Capture: step 2, full page, nothing selected] |

<!-- When the file is added, show it here:
![Step 2: no Skip, no reason given](evidence/step2-no-skip.png) -->

### Issue 2 · Step 3: "How did you hear about us?" is required and blocks Get started
| | |
|---|---|
| **Where it happens** | Onboarding step 3 of 3, the last screen before the product. |
| **What the user sees** | A required "How did you hear about us?" question and a long optional phone-number section on the same screen. |
| **What goes wrong** | "Get started" stays blocked until the user answers a question that does nothing for them. The optional phone section looks like more work. |
| **Who is affected** | Every new user, at the moment of highest intent (one click from the product). |
| **Why it matters: for the user** | The reward is held back by a question about respond.io, not about them. |
| **Why it matters: for respond.io** | Friction at the last step. A forced answer is also low-quality attribution data. |
| **Evidence** | [`evidence/step3-required-source.png`](evidence/step3-required-source.png) (Get started blocked) and [`evidence/step3-phone-section.png`](evidence/step3-phone-section.png) [ASK CHRIS: add files] |

<!-- ![Step 3: required attribution blocks Get started](evidence/step3-required-source.png) -->

### Issue 3 · Step 1 and the whole flow: layout problems (dense form, overlapping dropdown, and too much empty space)
| | |
|---|---|
| **Where it happens** | Onboarding step 1 of 3. |
| **What the user sees** | Many workspace and personal fields at once. When the dropdown opens, it covers the radio buttons under it. There is also a "Sign in" link, though the user has just signed up. |
| **What goes wrong** | The user can't see or reach the options under the open dropdown. The page feels like a long form before any value. "Sign in" offers a way out. |
| **Also found (my own observation, all 3 screens)** | There is a lot of empty white space around the forms. The screens feel bare, and nothing tells the user what respond.io can do for them while they fill in the forms. |
| **Who is affected** | Every new user, on the very first screen. |
| **Why it matters: for the user** | A visible bug at the start lowers trust, and a long form raises the effort before any value. |
| **Why it matters: for respond.io** | Drop-off at the first screen, before the workspace exists. Empty space is a missed chance to show the product's value (one inbox for every channel, team collaboration, AI Agents) at the moment a new user decides whether to continue. |
| **Evidence** | [`evidence/step1-dense-form.png`](evidence/step1-dense-form.png) and [`evidence/step1-dropdown-overlap.png`](evidence/step1-dropdown-overlap.png) [ASK CHRIS: add files] |

<!-- ![Step 1: dropdown covers the radio buttons](evidence/step1-dropdown-overlap.png) -->

### After onboarding: the same problem shows up on the dashboard
The brief says the goal is to reach "a first useful result, such as connecting a channel and replying to a customer". After onboarding, the dashboard shows a "Growth Plan trial ends in 7 days" banner and "You have no channels connected". So the user lands with a trial clock running and nothing set up. This is **supporting evidence** for why I measure "channel connected" in Task 1 and offer a next step after onboarding in Task 2. It is not a 4th issue, because the brief asks for 2–3.
Evidence: [`evidence/dashboard-no-channels.png`](evidence/dashboard-no-channels.png) [ASK CHRIS: re-add the dashboard screenshot you shared earlier. I could not find the file on my side.]

### Ranking (most to least important)
1. **Issue 1 · No Skip, no reason:** it covers the most questions and gives the user no control, so it hurts the most people at the most points.
2. **Issue 2 · Required attribution:** it blocks the last button at the highest-intent moment; very costly per user, but it is one question.
3. **Issue 3 · Layout problems (dense form, overlap, empty space):** a clear bug and real friction, but limited in scope and quick to fix. The empty-space part matters more for how the product feels than for whether users get stuck.

Proposed: keep this order. It ranks by how many users and questions each issue touches, then by cost per user (proposed, Chris to confirm).

### Where the empty-space finding is fixed
Design 1 (Task 2, one question per screen) fixes the dense form and overlap, but it does not add product value to the screen. **Design 2** fixes the empty-space finding: the right side becomes a feature panel that shows what respond.io does, step by step. The latest Design 2 is in [`screens/design2-alternative/`](screens/design2-alternative/index.html). The earlier version with a live workspace preview is kept in [`screens/design2-live-preview-old/`](screens/design2-live-preview-old/index.html).

### The issue I chose to fix in Task 2, and why I chose it over the others
**Issue 1.**
- **Over Issue 2:** Issue 2 is one question. Fixing only it leaves 5+ unexplained questions with no Skip.
- **Over Issue 3:** Issue 3 is one screen and a layout fix. It doesn't change how many questions people must answer.
- **It is also the root of the other two.** All three come from asking a lot at once, with no way out and no reason given. So the fix for Issue 1 (one question per screen, a "why we ask" line, Skip on everything except the name) also removes Issue 2 (attribution becomes optional) and Issue 3 (no crowded screen, no overlapping dropdown).
- **Trade-off I accept:** more screens (9 instead of 3). Skip and clear progress offset it. I test this in the plan below.

### How I would measure it (PostHog or Pendo)

**1. Events to track** (the funnel, in order)
| # | Event | Properties |
|---|---|---|
| 1 | `signup_completed` | `source` |
| 2 | `onboarding_started` | `variant` (`old` / `new`) |
| 3 | `onboarding_question_viewed` | `question_key`, `step_index` |
| 4 | `onboarding_question_answered` or `onboarding_question_skipped` | `question_key` |
| 5 | `onboarding_completed` | `answered_count`, `skipped_count`, `duration_s` |
| 6 | `channel_connect_started` | `channel` |
| 7 | `channel_connected` | `channel` |
| 8 | `first_reply_sent` | |

**2. The main number I expect to change**
- **Primary metric:** share of new users who reach `onboarding_completed` in their first session. Expected: **up**.
- **Secondary:** share who reach `channel_connected` in their first session (**up**), and median time from `onboarding_started` to `onboarding_completed` (**down**).
- **Baseline:** I have none. Proposed source: respond.io's own analytics, the last 4 weeks of new sign-ups on the current flow, split by sign-up source (proposed, Chris to confirm). I do not give a target percentage, because I would be inventing it.

**3. What result tells me the fix worked (success rule)**
All three must hold in an A/B test, same sign-up sources, run until the sample size set from the baseline is reached:
1. The primary metric is higher in the new flow, at the significance level the team uses (for example 95%).
2. `channel_connected` in the first session is **not lower** than the old flow.
3. No guardrail below is worse than the tolerance agreed with the team Proposed tolerance: a guardrail counts as worse only if it drops by more than 5 percentage points against the old flow (proposed, Chris to confirm).

**4. Guardrails (must not get worse)**
- Answer rate for industry, team size and goals (data quality). Some drop is expected because people can now skip; a collapse is not OK.
- `first_reply_sent` within 7 days (real activation).
- Setup-related support tickets.
- Attribution coverage. It will fall because the question is optional. That is an accepted cost. Mitigation: ask again in the product after the first reply.

**5. How to run it in PostHog**
1. Add the 8 events above (`posthog.capture('onboarding_started', {variant})` and so on).
2. **Funnels insight:** add steps 2, 5, 7, 8 in order. Conversion window: 1 day from sign-up (proposed, Chris to confirm). Break down by `variant`.
3. **Trends insight:** median of `duration_s` on `onboarding_completed`, by `variant`.
4. **Per-question drop-off:** a second funnel `question_viewed` → `answered` or `skipped`, broken down by `question_key`. It shows if one question loses people.
5. **Experiment:** create a feature flag (`onboarding_v2`, 50/50), then an Experiment with goal metric = funnel (`onboarding_started` → `onboarding_completed`). Add `channel_connected` and `first_reply_sent` as secondary metrics. PostHog shows significance and sample size.

**6. Extra idea: measuring the empty-space finding (Design 2)**
- **Fix to test:** Design 2 keeps the real 3-screen grouping and adds a right-hand feature panel that introduces respond.io (Omnichannel Inbox, team collaboration, AI Agents and Workflows) while the user fills in the forms.
- **Events:** the same funnel, plus `feature_panel_viewed` (property: `step_index`).
- **Compare:** old flow vs Design 1 (one question per screen) vs Design 2 (3 screens + feature panel), same sign-up sources.
- **Numbers:** `onboarding_completed` and `channel_connected` in the first session (up), and time to complete (down or similar).
- **Did users notice the value?** A one-question in-app survey after onboarding, e.g. "How clear is what respond.io can do for you?" (1–5). Optional; needs respond.io's agreement.
- No baseline or target is given. Baselines come from respond.io's data.

**If the team uses Pendo instead:** tag the onboarding pages, add the same track events, build a **Funnel** with the same steps, segment by the variant, and use a **Guide** to run the new flow for 50% of visitors.

---

## 🛠️ Task 2 · Build the improvement

**Prototype:** https://chanyenqi018-ui.github.io/respondio-onboarding/ · **Storybook:** https://chanyenqi018-ui.github.io/respondio-onboarding/storybook/

Flow: 9 questions, one per screen → animated tick ("[Organization] is ready") → workspace → optional next screen "Which channel do you want to connect first?" (Task 3).

### ↔️ Before and after

| | Before (current flow) | After (this prototype) |
|---|---|---|
| Structure | 3 dense screens, many fields each | 9 screens, one centred question each. All 9 real questions kept, in the same order |
| Why we ask | Not explained | One line under every question |
| Skip | None | Skip on every question except organization name |
| Attribution | Required, blocks Get started | Optional; "Get started →" works with nothing picked |
| Industry | Dropdown that covers other fields | Searchable list of tiles, no overlay |
| Progress | Not clear per question | Dots + "Step X of 9" in the bottom bar |
| Website, phone | Mixed into dense screens | Own screens, marked Optional; button reads Skip until filled. Phone keeps the country code (default +60) and "We won't share your phone number with anyone." |
| End | Straight into the product | Short animated tick, then the workspace |

### Main design decisions and trade-offs
- **One question per screen, centred.** Less to read at once, no overlap bugs, works the same on phone and desktop. Trade-off: more clicks (9 screens instead of 3). Mitigation: Skip, Enter-to-continue, clear progress, and each screen takes seconds.
- **Keep all 9 questions.** Sales and product use these answers, so I didn't cut any. I made the optional ones skippable instead. Trade-off: some missing answers; ask again later in the product.
- **Next turns into Skip when an optional question is empty.** One button, no dead ends, no disabled-button confusion.
- **Organization name stays required.** The workspace needs a name. Everything else can wait.
- **Restrained use of the respond.io brand.** The current onboarding is dark, so I used respond.io's dark palette (#06010E backdrop, slow purple/blue glow, #1B70FF buttons, Inter, 8px radius) and nothing extra: no illustrations, no new colours.
- **Calm completion moment.** A centred tick and the workspace name, then it moves on by itself (with Pause and "Open workspace now"). No summary table: it slowed people down and added nothing.
- **Built from 5 components only.** Every screen is QuestionShell + StepProgress + OptionTile + TextField + ActionBar, styled only by tokens.

### Our direction: a refreshed layer, not a new design system
This is not meant to replace respond.io's design system or anything the team has built. It is a refreshed onboarding layer that reuses respond.io's brand and tokens. It gives the flow a fresh look that helps avoid design fatigue, so the design can be updated over time without throwing away existing work.

### What I would do next with more time
1. Run the A/B test from Task 1.
2. Test the **alternative design** ([`screens/design2-alternative/`](screens/design2-alternative/index.html)): the same 9 questions in 3 steps, with a right-hand feature panel that introduces respond.io (Omnichannel Inbox, team collaboration, AI Agents and Workflows). It keeps the familiar 3-screen grouping and shows product value, but it is busier than one question per screen. I would test it against the main design with 5 users before choosing.
3. Pre-fill industry and team size from the sign-up email domain, to remove questions.
4. Ask "How did you hear about us?" again after the first reply is sent.
5. Screen-reader pass and a real-device check on small Android phones.

---

## 🧩 Task 3 · Make it reusable

- **Instructions:** [`docs/components.md`](docs/components.md): for each component, what it is for and when not to use it, its props and states, and a short example. General rules (tokens only, existing components only) are in the same file.
- **Second screen:** [`screens/second-screen/`](screens/second-screen/index.html), "Which channel do you want to connect first?", built by an AI coding tool from the instructions. It uses only the components and tokens; the page has no `<style>` block.
- **Prompt and corrections:** [`docs/prompt.md`](docs/prompt.md).

### How another team would use the components

**Start using them**
1. Copy `tokens/` and `components/` into your project (or link them from this repo's Pages URL).
2. Add the 3 stylesheets and 1 script shown at the top of [`docs/components.md`](docs/components.md).
3. Open Storybook to see every component and state. Build your screen only from those.
4. Using an AI tool? Give it `docs/components.md` first and copy the prompt style in `docs/prompt.md`.

**Get updates when a component changes**
- Each change is a pull request that updates the component, its Storybook story and `docs/components.md` together.
- Releases are tagged with a version number (`v1.1.0`). A short changelog in the release notes says what changed. Breaking changes get a major version and a "how to update" line.
- Teams "Watch → Releases" on the GitHub repo, and the change is posted in the design system Slack channel. Proposed name: `#design-system` (proposed, Chris to confirm).

**Ask for a change or a new component**
1. Open a GitHub issue: which screen, what is missing, a screenshot, and why the existing components can't do it.
2. The Design Engineering team replies within 3 working days (proposed, Chris to confirm).
3. Small change: a pull request with the story and doc update. New component: a short proposal first, then a pull request.
4. Rule of thumb: if two teams build the same one-off, it becomes a component.

---

## 📝 Assumptions
- I worked from the sign-up onboarding as a new user and the dashboard after it. I have no respond.io analytics, so **no baseline numbers or targets are given**; the success rule is relative (higher / not lower), not a made-up percentage.
- Task 1 evidence screenshots are still to be added (see evidence/README.md). The issue text follows what I saw; check it against the pictures.
- The funnel conversion window (1 day) and guardrail tolerance (5 percentage points) are proposals, not respond.io settings (proposed, Chris to confirm).
- The industry options are common categories: E-commerce & Retail, SaaS & Technology, Healthcare, Education, Financial Services, Travel & Hospitality, Real Estate, Agency / Consulting, Other. Proposed: keep this list unless respond.io's real list differs (proposed, Chris to confirm).
- The channel setup times on the second screen (Website Live Chat ~2 min; Telegram ~5 min; WhatsApp Business connect ~5 min, Meta verification 10 min–14 working days) come from my own research. Proposed: keep them, shown as estimates (proposed, Chris to confirm).
- In the alternative design, the suggested channels, workflows and checklist items are illustrative, not respond.io data.
- Prototype only: nothing is saved, no backend.

## 🤖 How I used AI tools
Proposed: "I used AI coding tools (including Cursor, Claude and Grok) to build the prototypes, the components and Storybook from my briefs. I reviewed every screen on desktop and phone, checked it against the brief, and fixed what was wrong." (proposed, Chris to confirm). Please make sure this matches what you actually used.
