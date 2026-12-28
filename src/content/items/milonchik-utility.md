---
type: app
title: Milonchik
tagline: Lightweight English-Hebrew Dictionary
date: 2020-10-06
visible: true
order: 5
status: discontinued
media:
  type: image
  src: ../item-media/milonchik-window.png
stack:
  - AppKit
  - Swift
links:
  - label: GitHub
    url: https://github.com/roeybiran/Milonchik
    kind: github
---

Milonchik ("little dictionary" in Hebrew) was my first Mac app. Type a word in English and get the Hebrew translation, or the other way around. It works offline, opens instantly and looks like it belongs on a Mac.

It's small: under 2,000 lines of Swift, tests included. Most of the work went into making search forgiving, which is harder in Hebrew than it sounds.

## One word, several spellings

Hebrew is usually written without vowel marks, and many words can be spelled with or without an extra י or ו. Both are common, but a dictionary lists only one. If you type the other, you get nothing.

I solved this before the app ever runs. A script strips the vowel marks from every Hebrew entry, then compares it with a large list of Hebrew spellings. When two words differ by a single letter, and that letter is an extra י or ו, the script saves it as an alternate spelling. It's slow enough to take over an hour, but it only has to run when the dictionary changes. In the app, it's just a lookup.

## Forgiving typos

For ordinary typos, Milonchik uses the Mac's own spell checker, in both languages. It ships with a Hebrew spelling dictionary and installs it where macOS looks for them, so a misspelled word still leads to the right entry.

Search also looks through inflections, so a plural or a conjugated verb finds its root. Exact matches come first and looser ones follow in their own group.

## Staying out of the way

There are about 93,000 entries in a database inside the app, so nothing waits for a network. Each keystroke cancels the search before it, so typing quickly never shows you old results.

You can also select a word in another app and choose "Define in Milonchik" from the Services menu, even when Milonchik isn't running.

## The icon

Milonchik is a pocket dictionary, so the icon is a small red book tucked into the pocket of a pair of jeans, stitching and rivets included. I designed it from scratch.

![Milonchik's app icon: a red dictionary in a denim pocket](../iconography/media/milonchik-icon.png)

The app is no longer in development, but the code is open source. The dictionary data comes from milon-android by Gregory Arkhipov.
