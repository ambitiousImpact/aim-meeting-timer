# AIM team meeting timer

The timer AIM uses to run its team meetings: https://aimteammeeting.netlify.app

## If Aidan is unavailable: what stops, and what to do

**What stops:** nothing straight away. The live timer keeps working, but it's on a hosting account that only Aidan can get into.

**What to do:** nothing while it works. If it breaks, import this repo into any Netlify account, with no build command. There's no database, and there are no keys to set. The timer will have a new address, so share it.

**AIM staff:** for everything else he set up, see [what stops without him, and what to do](https://github.com/ambitiousImpact/aim-automations#if-aidan-is-suddenly-unavailable-what-stops-and-what-to-do). It's private, so if the link doesn't open, ask AIM's operations team for access to AIM's GitHub.

## Changing it

It's a plain web page with nothing to build: `index.html`, plus the scripts and styles next to it. Netlify publishes whatever is on `main`, so a change pushed here goes live by itself.

| File | What it holds |
|---|---|
| `segments.js` | What fills the break slot each week, such as the trivia questions |
| `weekly_prompts_5.js` | The weekly questions |
| `gifs.js` | The animal pictures |
| `script_6.js`, `style_5.css` | How the timer works and looks |
| `adventure.js` | The joke mode: add `#adventure` to the address |
