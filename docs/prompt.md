# Task 3 · the prompt for the second screen

**Tool:** Claude Code (Claude Sonnet 5.5), a fresh agent with no earlier knowledge of the project.
**Date:** 16 December 2026
**What it could see:** only `tokens/`, `components/`, `docs/components.md` and the first flow in `screens/improved-step/`.

## The exact prompt

The first line named its working folder; I removed the local path here.

```text
Work only inside [the project folder] and do not read anything outside it.

Read docs/components.md first and follow every rule in it. The tokens are in tokens/, the components are in components/, and screens/improved-step/ is the existing onboarding flow.

Build a second onboarding screen at screens/second-screen/index.html. It comes right after the workspace is created.

Question: "Which channel do you want to connect first?"
Options (pick one): Website Live Chat, Telegram, WhatsApp Business. Under each, one short line on what the user needs before starting. Do not invent setup times or any other numbers.
The step is optional: the user can go back (to ../improved-step/index.html#workspace), skip it, or connect the chosen channel. This is a prototype, so connecting is not real: say so honestly.

Use only the existing components and tokens. No new styles.

When you are done, reply with: what you built, and anything in the docs that was unclear, missing or wrong. Keep the reply short.
```

## What the tool got right

- Built the screen from QuestionShell, OptionTile, OptionGroup and ActionBar, with no new styles or classes.
- Marked the step optional, kept Back and Skip, and added Connect only after a choice.
- Added no numbers, and said plainly that nothing gets connected.
- Reported where the docs contradicted themselves or said nothing.

## What I had to correct afterwards

1. **Long titles:** it forced a line break because a title with the Optional badge could not wrap. I fixed the component CSS and removed the break.
2. **Copy:** the result title "Telegram is not connected" read like an error. It is now "Telegram setup opens here", with the prototype note under it.
3. **Eyebrow:** "Prototype: connecting is not real" greeted the user with a warning. It is now "First channel"; the note stays on the result screen.
4. **Logo path:** `prefs.css` pointed outside `components/` for the light-theme logo, so it broke when only the listed folders were copied. Fixed.
5. **Lost name:** going back to the workspace screen dropped the organization name. The first flow now remembers it.

The three "what you need" lines come from the tool's general knowledge, not from project files. I would check them against respond.io's setup screens before shipping.

## What I changed in docs/components.md because of it

- Leave StepProgress out on a single screen (two rules disagreed).
- How to label an optional action, and how to show a result state.
- The page frame, and how to add the theme and language controls.
- Copy the second screen as the starting point, not the first flow.

The result is [`screens/second-screen/`](../screens/second-screen/index.html). It has no `<style>` block.
