---
title: 'Building With AI: How I Prompt for Logic, and Why Specific Beats Clever'
pubDate: 2026-08-30
description: 'How I use AI to turn my ideas into code for landing pages and my own habit tracker and journal, with a prompt example you can copy'
author: 'Kamal Redzwan'
tags: ['ai', 'learning in public']
---

These days I mostly build quick landing pages for a side project. I'm also building two personal apps, a habit tracker and a journal, because I don't want to pay for yet another subscription.

AI is part of how I work now, but it has a specific job.

## My split

I still do the thinking and the design. I brainstorm what the thing should do, and I decide how it should look and feel. AI helps me turn those decisions into code, especially the logic. That's the part where I know what I want but writing it takes a while.

## One bad prompt can ruin your day

A vague prompt gets vague code. If I type "make a habit tracker", I get a generic app, and then I spend the day undoing choices I never made. One loose prompt can send a whole afternoon in the wrong direction.

The fix is to be specific, and to say how the thing should behave, not only what it is.

## A prompt that worked for me

Here's the kind of prompt I mean, for the streak logic in a habit tracker. Adapt it to your own project:

> I'm building a habit tracker in plain JavaScript. Write a function `calculateStreak(completedDates, today)`.
>
> Inputs: `completedDates` is an array of strings in `YYYY-MM-DD` format, in no particular order and possibly with duplicates. `today` is a string in the same format.
>
> Rules:
> - A streak is the number of consecutive days ending today.
> - If today isn't completed yet but yesterday is, the streak is still alive and counts up to yesterday.
> - A gap of one missed day resets the streak to 0.
> - Ignore duplicate dates.
>
> Return a number. Don't use any libraries. Add three short test cases, including one with duplicates and one with a gap. Explain any assumption you make.

## Why this works

- **It names the inputs and the format.** The AI doesn't have to guess what a "date" is.
- **It lists the rules, including the awkward one.** The "today isn't done yet" case is the one most people forget, and the one that makes users angry when it's wrong.
- **It says what to return and what not to use.** No surprise dependencies.
- **It asks for tests.** I can check the result against cases I understand instead of trusting it.
- **It asks for assumptions.** If the AI guessed something, I see it straight away.

## Habits that help

- Keep one prompt to one job.
- If the first answer is off, fix the prompt instead of patching the code.
- Read the code before you keep it. If I can't explain it, I don't ship it.
- Start a fresh conversation when the old one gets confusing.

## What AI doesn't do for me

It doesn't decide what's worth building, and it doesn't have taste. The ideas and the look of the thing are still mine. For me, AI is a fast pair of hands. I still have to say clearly what I want it to build.
