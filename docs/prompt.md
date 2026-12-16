# Task 3 · the prompt for the second screen

**Tool:** [ASK CHRIS: tool and model]
**Date:** [ASK CHRIS]

## Prompt

> [ASK CHRIS] Paste the exact prompt you gave the AI tool. The text below is a draft, not the real prompt.

```text
Read docs/components.md first. Then read tokens/tokens.css, components/rio-components.css,
components/rio-components.js and components/layout.css.

Build a new onboarding screen at screens/second-screen/index.html.
It comes right after the workspace is created.
Question: "Which channel do you want to connect first?"
Helper: "Pick one to start. Setup times are honest estimates. You can add more channels later."
Eyebrow: "First channel · Optional"

Options (single choice, wide tiles with a meta line):
- Website Live Chat — "~2 min · Paste 1 script"
- Telegram — "~5 min · Needs BotFather token"
- WhatsApp Business — "Connect ~5 min · Free Meta test number available · Meta verification: 10 min–14 working days, optional to start"

Bottom bar: Back (goes to ../improved-step/index.html#workspace), progress "Step 1 of 1 · First channel",
and on the right "Skip for now" (secondary) and "Connect <channel> →" (primary, disabled until a channel is picked).

Rules:
- Use only the components in window.RIO and the page frame in components/layout.css.
- Do not add a <style> block, new CSS classes, or any hard-coded colour or px value.
- Follow every rule in docs/components.md.
- Link the CSS and JS with relative paths so it works on GitHub Pages and from a local file.
```

## What the tool got right
[ASK CHRIS]

## What I had to correct afterwards
[ASK CHRIS]

## What I changed in docs/components.md because of it
[ASK CHRIS]

The result is [`screens/second-screen/`](../screens/second-screen/index.html). It uses only the components and has no `<style>` block.
