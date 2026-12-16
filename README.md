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

**How I worked.** I signed up for a respond.io trial and went through the onboarding as a new user, from the first setup screen until the empty Inbox. I took a screenshot at each step (8 in total, saved in [`evidence/`](evidence/)). Then I looked for places where a new user could get confused, get stuck, or give up. Every claim below is something you can see in one of those screenshots.

The flow has two parts:
- **The survey (3 steps, 9 questions).** Step 1 "Tell us more about your business", step 2 "Help us get to know your organization", step 3 "Last step, let's set up your profile".
- **After the survey.** A welcome video modal, the "Let's get started" checklist, the Channel Catalog, and the empty Inbox.

I had no respond.io analytics, so I give **no baseline numbers**.

### The 3 steps of the current onboarding

| Step 1 of 3 (light mode) | Step 2 of 3 | Step 3 of 3 |
|---|---|---|
| ![Step 1 of 3](evidence/01-create-organization-step1of3.jpg) | ![Step 2 of 3](evidence/02-about-your-organization-step2of3.jpg) | ![Step 3 of 3](evidence/03-profile-step3of3.jpg) |
| *Step 1: Organization name (required, with the error "This field is required"), Website, Industry dropdown, and team size (required). No Skip, only a greyed-out Next. "Have an account? Sign In" at the bottom.* | *Step 2: "Who are your main customers?" (required dropdown) and "Why do you chat with customers?" (required, 8 radio options). No Skip. Back and a greyed-out Next.* | *Step 3: Role (required dropdown), phone number (optional), and "How did you hear about us?" (required dropdown). No Skip. Back and a greyed-out "Get started".* |

### Issue 1 · The survey: required questions, no Skip, and no reason given

| | |
|---|---|
| **Where it happens** | The 3-step onboarding survey, before the user sees the product. Most clearly on step 2 ("Help us get to know your organization") and step 3 ("Last step, let's set up your profile"). |
| **What the user sees** | Questions marked with a red \* are required: Organization name and team size (step 1), "Who are your main customers?" and "Why do you chat with customers?" (step 2), Role and "How did you hear about us?" (step 3). In all 3 screenshots the required fields are empty and the main button (Next / Get started) is greyed out. The only buttons are Back and Next / Get started. There is **no Skip** on any step. No line on any step explains why respond.io asks these questions. |
| **What goes wrong** | The greyed-out buttons and the red \* marks show that the user must answer every required question before moving on, even questions that do nothing for them, such as "How did you hear about us?". They are not told what they get back for answering. The risk: some users pick any answer just to get through, and some leave. On step 1, the empty Organization name field shows a red error, "This field is required". |
| **Who is affected** | Every new user, before they have connected a channel or seen any value. |
| **Why it matters: for the user** | They have to do work for respond.io before they get anything back. The flow feels like a form they must fill, not a setup that helps them. |
| **Why it matters: for respond.io** | Drop-off here happens before the first channel is connected, so the user never reaches the first useful result. Guessed answers are also weak data for sales and marketing. For example, a forced "How did you hear about us?" is not reliable attribution. |
| **Evidence** | Screenshots 01, 02 and 03 above. |

![Step 2: required questions, no Skip](evidence/02-about-your-organization-step2of3.jpg)
*Screenshot 02 · Step 2 of 3. Both questions are marked required (\*). There is no Skip and no line saying why respond.io asks. Next is greyed out while nothing is selected.*

![Step 3: "How did you hear about us?" is required](evidence/03-profile-step3of3.jpg)
*Screenshot 03 · Step 3 of 3. "How did you hear about us?" is marked required (\*), the same as Role. "Get started" is greyed out. There is no Skip.*

### Issue 2 · After the survey: a welcome video and a trial warning come before any setup

| | |
|---|---|
| **Where it happens** | The first screen after the survey (the welcome modal), and the top banner on every screen after it. |
| **What the user sees** | A modal, "Welcome to respond.io! 🎉", with confetti. It says "Enjoy 7 days of full access to the Growth plan!" and "See how respond.io helps your team grow." It shows a video from the founder and a list of features (AI Agent, Broadcasts, Integrations, Workflows, Team Inbox, Reports). Its only button is "Explore now". At the top of the screen, a banner says: "Your Growth Plan trial ends in 7 days on Dec 18, 2026. Upgrade now to avoid service disruption!", next to an "Upgrade now" button. A toast says "Your organization have activated trial subscription successfully." |
| **What goes wrong** | The user has just finished a 3-step survey. The next thing they see is not a setup step. It is a video and a trial message. The banner warns about "service disruption" and pushes "Upgrade now" before the user has set anything up. The modal covers the rest of the workspace. |
| **Who is affected** | Every new trial user, at the moment they first enter the product. |
| **Why it matters: for the user** | Their attention goes to a video and a countdown, not to the first useful step. An "Upgrade now" warning this early can feel like pressure before they have seen any value. |
| **Why it matters: for respond.io** | The brief says onboarding should help users "reach their first useful result, such as connecting a channel". This first moment after the survey points to the plan and the upgrade instead. Users who don't connect a channel are less likely to see value before the 7-day trial ends. |
| **Evidence** | Screenshot 04 below. The banner is also visible in screenshots 05–08. |

![Welcome modal and trial banner](evidence/04-welcome-modal-trial-banner.jpg)
*Screenshot 04 · Right after the survey. The welcome modal offers a video and "Explore now". The top banner says the trial ends in 7 days and "Upgrade now to avoid service disruption!".*

### Issue 3 · Getting to a connected channel takes several screens, and the empty Inbox adds a pop-up

| | |
|---|---|
| **Where it happens** | The "Let's get started" checklist, the Channel Catalog, and the Inbox. |
| **What the user sees** | **Checklist:** "👋 Hello, Chan! Let's get started." with progress "0 of 4". The first item, "Connect Channels to unify messaging and calls", is open and has a "Connect Channel" button. **Channel Catalog:** this page sits inside "Workspace settings" (with a settings menu on the left: General settings, User settings, Team settings, Channels, Integrations…). It shows tabs (All, Business Messaging, Calls, RCS, SMS, Email, Live Chat) and 10 channel cards, each with its own "Connect" button: WhatsApp Business Platform (API), TikTok, Facebook Messenger, Instagram, Telegram, Viber, LINE, WeChat, WhatsApp Cloud API, Custom Channel. **Inbox:** the Inbox says "Looks Like Your Inbox Is Empty" with a "Connect Channel" button. On top of it, a modal appears: "Let's power up your inbox 🚀 … To start chatting with customers, just connect a channel…", with the buttons "Close" and "How?". |
| **What goes wrong** | The Channel Catalog is inside Workspace settings, and the user has to choose from 10 channels. The checklist shows a direct "Connect Channel" button, but the catalog itself puts the user in a settings area with many choices, before any channel is connected. In the Inbox, the same message appears twice: the empty state asks the user to connect a channel, and a modal on top says the same thing again. The modal's main button is "How?", not "Connect", so it adds a step instead of starting the connection. The checklist is still at "0 of 4". |
| **Who is affected** | Every new user who has not connected a channel yet, which is the main goal of onboarding. |
| **Why it matters: for the user** | More screens and choices before the first useful result. A repeated message can feel like nagging. "How?" does not say what happens next. |
| **Why it matters: for respond.io** | Connecting a channel is the first useful result named in the brief. Every extra screen or choice on the way is a place where a trial user can stop. A user who stops here never sees the Inbox working. |
| **Evidence** | Screenshots 05, 06, 07 and 08 below. |

![Checklist 0 of 4](evidence/05-onboarding-checklist-0of4.jpg)
*Screenshot 05 · "Let's get started" checklist at "0 of 4". The first item is "Connect Channels", with a "Connect Channel" button.*

![Channel Catalog in Workspace settings](evidence/06-channel-catalog-opens-in-new-tab.jpg)
*Screenshot 06 · The Channel Catalog, inside Workspace settings. 10 channel cards, each with its own "Connect" button. (Assumption: from the file name, this page opened in a new tab. The screenshot does not show the browser tabs, so I don't rely on that.)*

![Inbox with a modal on top](evidence/07-inbox-empty-with-modal.jpg)
*Screenshot 07 · The Inbox. The empty state "Looks Like Your Inbox Is Empty" is behind a modal, "Let's power up your inbox", with "Close" and "How?". Both ask the user to connect a channel.*

![Empty Inbox](evidence/08-inbox-empty-state.jpg)
*Screenshot 08 · The same Inbox after the modal is closed. "Looks Like Your Inbox Is Empty" and "Connect Channel". No conversations yet.*

### Ranking (most to least important)

1. **Issue 1 · Required questions, no Skip, no reason given.** It reaches every new user, and it comes first. If users leave here, they never see the product, so it blocks everything that comes after. The screenshots show it on all 3 survey steps.
2. **Issue 3 · Long path to a connected channel, plus a repeated pop-up.** It also reaches every new user, and it sits directly on the first useful result (connecting a channel). But respond.io already offers a "Connect Channel" button in several places, so users are guided, just not directly.
3. **Issue 2 · Welcome video and trial warning first.** Every new user sees it, but it can be closed with one click ("Explore now" or the ✕), and the checklist on the next screen points to "Connect Channel". So it is distracting, not blocking.

This ranking uses two things: **reach** (how many new users meet the issue) and **severity** (does it block the user, or only slow or distract them).

### The issue I chose to fix in Task 2, and why I chose it over the others

**Issue 1.**

- **Over Issue 2:** Issue 2 is one modal and one banner. They can be closed in one click. Issue 1 cannot be skipped, and it stands before the user has seen anything.
- **Over Issue 3:** Issue 3 is about the path after the survey. Fixing the survey first means more users arrive at that path. I still deal with Issue 3 in a smaller way: after the 9 questions, the prototype shows a tick, then the workspace, with a "Connect your first channel →" link to the second screen, "Which channel do you want to connect first?" (Task 3). That screen asks one simple question instead of showing 10 channel cards in settings.
- **It is the one my prototype fixes directly.** Task 2 keeps all 9 real questions, but:
  - asks them **one per screen**,
  - adds a **"why we ask" line** under each question,
  - adds **Skip** on every question except the organization name (the workspace needs a name),
  - makes "How did you hear about us?" optional, so "Get started" works with nothing picked.
- **Trade-off I accept:** more screens (9 instead of 3). Skip and a clear "Step X of 9" progress bar offset this. The measurement plan below tests it.
- **The empty-space observation.** The 3 survey screenshots also show a lot of empty space around the forms, and nothing about what respond.io does while the user answers. I did not count this as a separate issue, because it does not block anyone and the brief asks for 2–3 issues. **Design 2** ([alternative design](screens/design2-alternative/index.html)) answers it: it keeps the real 3-screen grouping and adds a right-hand feature panel that shows what respond.io does. Design 1 (one question per screen) fixes the long form, but does not add product value to the screen.

### How I would measure it (PostHog or Pendo)

**1. Events to track** (the funnel, in order)

| # | Event | When it fires | Properties |
|---|---|---|---|
| 1 | `signup_completed` | Account created | `source` |
| 2 | `onboarding_started` | First survey screen shown | `variant` (`old` / `new`) |
| 3 | `onboarding_question_viewed` | A question is shown | `question_key`, `step_index` |
| 4 | `onboarding_question_answered` or `onboarding_question_skipped` | User answers or skips | `question_key` |
| 5 | `onboarding_completed` | Last survey step finished ("Get started") | `answered_count`, `skipped_count`, `duration_s` |
| 6 | `welcome_modal_closed` | Welcome modal closed (Issue 2) | `action` (`explore_now` / `close`) |
| 7 | `channel_connect_started` | User clicks Connect Channel / Connect | `channel`, `entry_point` (`checklist` / `inbox` / `inbox_modal` / `second_screen`) |
| 8 | `channel_connected` | A channel is connected | `channel` |
| 9 | `first_reply_sent` | First reply to a customer | |

**2. The main number I expect to change**
- **Primary metric:** share of new users who reach `onboarding_completed` in their first session. Expected: **up**.
- **Secondary metric (the brief's own example):** share of new users who reach `channel_connected` in their first session. Expected: **up**. Also: median time from `onboarding_started` to `onboarding_completed`, expected **down**.
- **For Issue 3:** share of users who start connecting a channel (`channel_connect_started`) and then connect it (`channel_connected`), split by `entry_point`.
- **Baseline:** I have none. Assumption: respond.io uses its own analytics for the last 4 weeks of new sign-ups on the current flow, split by sign-up source, as the baseline. I give no target percentage, because I would be inventing it.

**3. What result tells me the fix worked (success rule)**

All three must hold in an A/B test, with the same sign-up sources, run until the sample size set from the baseline is reached:
1. The primary metric is higher in the new flow, at the significance level the team uses (for example 95%).
2. `channel_connected` in the first session is **not lower** than in the old flow.
3. No guardrail below is worse than the tolerance agreed with the team. Assumption: a guardrail counts as worse only if it drops by more than 5 percentage points against the old flow.

**4. Guardrails (must not get worse)**
- Answer rate for industry, team size, main customers and goals (data quality). Some drop is expected because people can now skip. A collapse is not OK.
- `first_reply_sent` within 7 days (real activation).
- Setup-related support tickets.
- Attribution coverage for "How did you hear about us?". It will fall because the question becomes optional. That is an accepted cost. Mitigation: ask again in the product after the first reply.

**5. How to run it in PostHog**
1. Add the 9 events above (for example `posthog.capture('onboarding_started', { variant })`).
2. **Funnels insight:** steps 2 → 5 → 7 → 8, in order. Assumption: conversion window of 1 day from sign-up, for "first session". Break down by `variant`.
3. **Trends insight:** median `duration_s` on `onboarding_completed`, by `variant`.
4. **Per-question drop-off:** a second funnel, `onboarding_question_viewed` → answered or skipped, broken down by `question_key`. It shows if one question loses people.
5. **Experiment:** create a feature flag (`onboarding_v2`, 50/50), then an Experiment with goal metric = funnel (`onboarding_started` → `onboarding_completed`). Add `channel_connected` and `first_reply_sent` as secondary metrics. PostHog shows significance and sample size.

**6. Extra idea: measuring the empty-space observation (Design 2)**
- **Fix to test:** Design 2 keeps the real 3-screen grouping and adds a right-hand feature panel that introduces respond.io while the user fills in the forms.
- **Events:** the same funnel, plus `feature_panel_viewed` (property: `step_index`).
- **Compare:** old flow vs Design 1 (one question per screen) vs Design 2 (3 screens + feature panel), with the same sign-up sources.
- **Numbers:** `onboarding_completed` and `channel_connected` in the first session (up), and time to complete (down or similar).
- **Did users notice the value?** A one-question in-app survey after onboarding, e.g. "How clear is what respond.io can do for you?" (1–5). Optional; needs respond.io's agreement.
- No baseline or target is given. Baselines come from respond.io's data.

**If the team uses Pendo instead:** tag the survey pages, add the same track events, build a **Funnel** with the same steps, segment by the variant, and use a **Guide** to show the new flow to 50% of visitors.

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
- I worked from my own respond.io trial (11 Dec 2026): the 3-step sign-up survey and the screens after it, up to the empty Inbox. The Task 1 evidence is my own 8 screenshots from that trial, saved in [`evidence/`](evidence/).
- I describe only what the screenshots show. Where a screenshot shows a greyed-out button, I assume it is disabled until the required (\*) fields are filled. I did not test this with a click.
- The file name of screenshot 06 says the Channel Catalog "opens in a new tab". The screenshot does not show browser tabs, so Task 1 does not rely on this.
- I have no respond.io analytics, so **no baseline numbers or targets are given**. The success rule is relative (higher / not lower), not a made-up percentage. Assumption: the baseline comes from respond.io's own analytics, the last 4 weeks of new sign-ups on the current flow, split by sign-up source.
- Assumption: the funnel conversion window is 1 day from sign-up (used as "first session"), and a guardrail counts as worse only if it drops by more than 5 percentage points against the old flow. These are my choices for the test, not respond.io settings.
- Assumption: the industry options are common categories: E-commerce & Retail, SaaS & Technology, Healthcare, Education, Financial Services, Travel & Hospitality, Real Estate, Agency / Consulting, Other. If respond.io's real list is different, the prototype should use the real list.
- Assumption: the channel setup times on the second screen (Website Live Chat ~2 min; Telegram ~5 min; WhatsApp Business connect ~5 min, Meta verification 10 min–14 working days) come from my own research and are shown as estimates.
- In the alternative design, the suggested channels, workflows and checklist items are illustrative, not respond.io data.
- Prototype only: nothing is saved, no backend.

## 🤖 How I used AI tools
Proposed: "I used AI coding tools (including Cursor, Claude and Grok) to build the prototypes, the components and Storybook from my briefs. I reviewed every screen on desktop and phone, checked it against the brief, and fixed what was wrong." (proposed, Chris to confirm). Please make sure this matches what you actually used.
