---
title: 'Git Habits That Saved Me From Myself'
pubDate: 2025-07-09
description: 'The small Git habits I use every day, and why I wish I had started them sooner'
author: 'Kamal Redzwan'
tags: ['git', 'learning in public']
---

For a long time, my version control was a folder full of files named `final`, `final-2`, and `final-really-this-one`. Git fixed that. Here are the habits that made it useful for me, not just something I tolerated.

## Commit small, commit often

A commit is a save point. When I commit one small change at a time, finding what broke is easy. When I commit a whole afternoon of work in one go, it isn't.

## Write messages for future you

"fix stuff" tells me nothing three weeks later. "Fix navbar overlapping on mobile" tells me exactly what happened. A short, plain message takes ten seconds and saves a lot of guessing.

## Use branches for anything risky

If I'm trying something I'm not sure about, I make a branch first. If it works, I merge it. If it doesn't, I delete the branch and my main code never knew. It takes away most of the fear of experimenting.

## Check before you commit

I run `git status` and `git diff` before every commit. It's how I catch stray debug lines and files I never meant to add. It's a quick habit and it has saved me from some embarrassing commits.

## Know how to undo things

Learning a few commands for undoing mistakes made Git feel much less scary:

- `git restore <file>` throws away changes you haven't committed.
- `git revert <commit>` undoes a commit by making a new one, so history stays intact.
- `git stash` puts your work aside while you do something else.

Read the docs before using any of these on work you care about. Some commands can't be undone.

## Start before you feel ready

I put off learning Git because it looked complicated. The basics are small: add, commit, branch, merge. Start there and pick up the rest when you need it.
