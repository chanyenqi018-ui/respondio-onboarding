# respond.io onboarding · Product Designer assessment

**Chris Chan Yen Qi** · I fixed the first problem a new user hits: respond.io asks for their details without telling them why, or that the answers are safe.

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

### Issue 1 · Users are not told why they are filling this in

- **Where:** sign-up, setup steps 1 to 3 ([1](evidence/01-create-organization-step1of3.jpg), [2](evidence/02-about-your-organization-step2of3.jpg), [3](evidence/03-profile-step3of3.jpg)).
- **What the user sees:** required questions about their business, role and phone number. Nothing says why they are asked or how the answers are used, and there is no place to agree. Only the phone number has a safety line ("We won't share your phone number with anyone").
- **Who it affects:** every new user. Without a reason, people can become guarded and answer carelessly or leave. For respond.io that means less trust at the very first step, and weaker data.

![Current survey, step 2 of 3: questions about the business, with no reason and no word on safety](evidence/02-about-your-organization-step2of3.jpg)

### Issue 2 · The setup is a standard form that shows nothing of what you get

- **Where:** the same 3 setup steps.
- **What the user sees:** plain fields, dropdowns and radio buttons, like most B2B software sign-ups. No glimpse of the product, and no hint of what the answers will change.
- **Who it affects:** new users, who get little reason to feel the form is worth finishing. respond.io misses its first chance to show what it does.

### Ranking

| Rank | Issue | Why it ranks here |
|---|---|---|
| 1 | Users are not told why | It is about trust, and it comes first |
| 2 | A standard form that shows no value | It affects motivation, but matters less once users trust the questions |

### The issue I chose: telling users why

Trust comes before anything else in the product. It can be fixed with clear words and one tick, without changing what respond.io asks. The two designs also explore answers to issue 2.

### How I would measure it (PostHog or Pendo)

- **Funnel:** `signup_completed` → `onboarding_step_viewed` (step) → `consent_ticked` → `onboarding_completed` → `channel_connected` → `first_reply_sent`.
- **Number I expect to change:** the share of new users who finish setup in their first session, and the share who also fill in the optional website and phone number. Sharing more is a sign of trust.
- **It worked if:** in an A/B test against today's survey, both go up **and** channel connections do not drop. I have no respond.io analytics, so today's funnel gives the baseline.
- **Guardrail:** drop-off on the last step, because the tick adds one action.

## 🧱 Task 2 · Build the improvement

![Before: no reason, no safety line. After: says why, and that your answers are safe](docs/screenshots/before-after.png)

**What changed**

- The same questions, and the same required and optional fields as today.
- Every step says why we ask.
- One safety line on the first screen: "Your answers are safe. We use them to improve your experience."
- One tick on the last step, so users confirm they know why they were asked. The first screen links respond.io's Privacy Policy and Terms of Service.
- More design than a standard form: Storytelling shows the product beside the questions, and Immersive asks one question per screen.
- Wrong input is caught: letters or too few digits in the phone number, or a website with no domain, show an error. Both fields can still be left empty.
- respond.io's "Have an account? Sign in" stays on the first screen.
- respond.io's brand stays. "Other + free text", the light/dark toggle and the language picker are my additions. Only English is live.

### 💡 Why I designed it this way

- **Trust before questions.** People answer more openly when they know why they are asked and that it is safe.
- **Two designs, two bets.** Storytelling bets that showing the product while you answer keeps people going. Immersive bets that one calm question at a time feels lighter.
- **Reuse, don't replace.** It uses respond.io's brand and tokens, so it can ship without a new design system.

| Design | Pro | Con |
|---|---|---|
| Today's respond.io | Plain, tidy and clear | Says little about why it asks, or how answers are used |
| Storytelling design | Shows what respond.io can do while you answer; only 3 steps | More on screen, so heavier to build and maintain |
| Immersive design | One calm question at a time | 9 screens, so it can feel longer |

**The trade-off:** the tick comes after the questions, so the safety line on the first screen has to earn trust first. That line must also be true, so respond.io's legal team should confirm the wording before it ships.

**What I would do next:** test both designs with 5 people who don't know respond.io and ask if they feel safe sharing, A/B test the stronger one, then look at the empty Inbox, where a new user can't try a reply before connecting a real channel.

## 🤖 Task 3 · Make it reusable

5 components: **QuestionShell, StepProgress, OptionTile, TextField, ActionBar**. The Immersive design and the second screen run on them and on the tokens. The Storytelling design is a layout exploration with its own page styles; its Storybook pages recreate its parts. The [usage notes](docs/components.md) say what each is for, when not to use it, its props and states, and the general rules. The [second screen](https://chanyenqi018-ui.github.io/respondio-onboarding/screens/second-screen/) was built from them; the exact prompt and my corrections are in [docs/prompt.md](docs/prompt.md).

**Start using them:** include `tokens/tokens.css`, `components/layout.css`, `components/rio-components.css` and `components/rio-components.js`, then follow the usage notes (add `components/prefs.css` and `prefs.js` for theme and language). An AI tool gets the same notes as its first instruction.

**Get updates:** releases are tagged, starting with `v1.0.0`. A change updates the component, its Storybook story and its usage note together. Teams stay on their tag until they choose to upgrade.

**Ask for a change or a new component:** open a GitHub issue with the screen, what is needed, and why the 5 components don't cover it. A design owner reviews it before anyone builds a one-off.

## 🛠️ How I used AI tools

I used AI coding tools (Claude Code and Grok Bot) to build the prototypes, components and Storybook from my briefs. I reviewed the screens on desktop and phone and had them fixed where they were wrong. For Task 3, a fresh AI helper built the second screen from the usage notes alone.
