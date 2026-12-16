# respond.io onboarding · Product Designer assessment

**Chris Chan Yen Qi** · I fixed the first problem a new user hits: a sign-up survey they cannot skip.

I made two designs:

| Link | What it is |
|---|---|
| **[▶ Storytelling design](https://chanyenqi018-ui.github.io/respondio-onboarding/screens/design2-alternative/)** | Prototype: 3 short steps beside a product story |
| **[▶ Immersive design](https://chanyenqi018-ui.github.io/respondio-onboarding/screens/improved-step/)** | Prototype: one calm question per screen |
| **[Storybook](https://chanyenqi018-ui.github.io/respondio-onboarding/storybook/)** | The components and their states |
| **[Second screen](https://chanyenqi018-ui.github.io/respondio-onboarding/screens/second-screen/)** | Task 3: built by an AI tool from the docs |

Contents: [🔍 Task 1](#-task-1--find-the-problem) · [🧱 Task 2](#-task-2--build-the-improvement) · [🤖 Task 3](#-task-3--make-it-reusable) · [🛠️ How I used AI tools](#️-how-i-used-ai-tools)

## 🔍 Task 1 · Find the problem

I signed up for a free trial on 11 December and went from sign-up to the Inbox on desktop Chrome. All screenshots are in [evidence/](evidence/).

### Issue 1 · The survey takes your details without asking for consent or saying why

- **Where:** sign-up, setup steps 1 to 3 ([1](evidence/01-create-organization-step1of3.jpg), [2](evidence/02-about-your-organization-step2of3.jpg), [3](evidence/03-profile-step3of3.jpg)).
- **What goes wrong:** it asks for business details and a phone number, with no tick box to agree, no privacy or terms link, and no reason for any question. Only the phone number has a promise ("We won't share your phone number with anyone"). All 3 steps also have required questions, Next stays grey and there is no Skip.
- **Who it affects:** every new user, who must hand over details to reach the product without agreeing to how they are used. respond.io risks losing their trust before they connect a channel, and forced answers make weak data.

![Current survey, step 2 of 3: both questions are required, Next is greyed out, and there is no Skip](evidence/02-about-your-organization-step2of3.jpg)

### Issue 2 · The Inbox is a dead end until a channel is connected

- **Where:** the first visit to the Inbox ([pop-up](evidence/07-inbox-empty-with-modal.jpg), [empty state](evidence/08-inbox-empty-state.jpg)).
- **What goes wrong:** the Inbox is empty, and the only way forward is to connect a real channel. There is no way to try a reply. The pop-up's main button says "How?".
- **Who it affects:** users who cannot connect a channel yet. They never reach a first reply, so respond.io's main value goes unseen during the trial.

### Ranking

| Rank | Issue | Why it ranks here |
|---|---|---|
| 1 | Forced questions with no consent or reason | Every new user hits it, and it comes before anything else |
| 2 | The Inbox is a dead end | The biggest gap to first value, but users only reach it after the survey |

### The issue I chose: the survey

It comes first, so a user who leaves here never sees the other one. It can be fixed in the onboarding screens alone and tested quickly. Issue 2 matters a lot too, but it needs channel and product work.

### How I would measure it (PostHog or Pendo)

- **Funnel:** `signup_completed` → `onboarding_step_viewed` (step) → `consent_ticked` → `onboarding_completed` → `channel_connected` → `first_reply_sent`. Also `onboarding_question_skipped` (question).
- **Number I expect to change:** the share of new users who finish onboarding in their first session, then the share who connect a channel in that session.
- **It worked if:** in an A/B test against today's survey, more users finish **and** channel connections do not drop. I have no respond.io analytics, so today's funnel gives the baseline.
- **Guardrail:** drop-off on the first screen (the tick adds one action) and skips per question. A question most people skip moves later, or is asked again inside the product.

## 🧱 Task 2 · Build the improvement

![Before: no consent, no reason, no Skip. After: agree first, then one question at a time](docs/screenshots/before-after.png)

**What changed**

- All 9 real questions stay: 3 grouped steps in Storytelling, one per screen in Immersive.
- Org name is the only required question. Everything after it can be skipped.
- Each question says in one line why we ask it.
- **A consent tick box on the first screen**, with links to respond.io's Privacy Policy and Terms of Service. You tick it to continue. The phone number keeps respond.io's own promise. respond.io's legal team should confirm the wording.
- respond.io's brand stays. This is a refreshed onboarding layer, not a new design system.
- "Other + free text" on industry, chat goals, role and "How did you hear about us?" is my addition.
- A light/dark toggle and a language picker with flags, placed like respond.io's own survey. Only English is live; other languages say "not available" instead of showing unchecked translations.

### 💡 Why I designed it this way

- **Ask before collecting.** One tick, up front, so people agree to how their answers are used.
- **Keep the questions, remove the pressure.** respond.io still needs the answers, so I kept them all and explained each one.
- **Two designs, two bets.** Storytelling bets that showing the product while you answer keeps people going. Immersive bets that one calm question at a time feels lighter.
- **Reuse, don't replace.** It uses respond.io's brand and tokens, so it can ship without a new design system.

| Design | Pro | Con |
|---|---|---|
| Today's respond.io | Plain, tidy and clear | Every step must be answered, with little guidance |
| Storytelling design | Shows what respond.io can do while you answer; only 3 steps | More on screen, so heavier to build and maintain |
| Immersive design | One calm question at a time | 9 screens, so it can feel longer |

**The trade-offs:** the tick is one more action before the first Next, and when people can skip, some answers will be missing. I accept both and watch first-screen drop-off and skips per question.

**What I would do next:** test both designs with 5 people who don't know respond.io, A/B test the stronger one, then tackle issue 2 so users can try a reply before connecting a real channel.

## 🤖 Task 3 · Make it reusable

5 components: **QuestionShell, StepProgress, OptionTile, TextField, ActionBar**. The Immersive design and the second screen run on them and on the tokens. The Storytelling design is a layout exploration with its own page styles; its Storybook pages recreate its parts. The [usage notes](docs/components.md) say what each is for, when not to use it, its props and states, and the general rules. The [second screen](https://chanyenqi018-ui.github.io/respondio-onboarding/screens/second-screen/) was built from them; the exact prompt and my corrections are in [docs/prompt.md](docs/prompt.md).

**Start using them:** include `tokens/tokens.css`, `components/layout.css`, `components/rio-components.css` and `components/rio-components.js`, then follow the usage notes (add `components/prefs.css` and `prefs.js` for theme and language). An AI tool gets the same notes as its first instruction.

**Get updates:** releases are tagged, starting with `v1.0.0`. A change updates the component, its Storybook story and its usage note together. Teams stay on their tag until they choose to upgrade.

**Ask for a change or a new component:** open a GitHub issue with the screen, what is needed, and why the 5 components don't cover it. A design owner reviews it before anyone builds a one-off.

## 🛠️ How I used AI tools

I used AI coding tools (Claude Code and Grok Bot) to build the prototypes, components and Storybook from my briefs. I reviewed the screens on desktop and phone and had them fixed where they were wrong. For Task 3, a fresh AI helper built the second screen from the usage notes alone.
