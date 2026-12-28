---
type: app
title: Finbar
date: 2022-12-05
visible: true
order: 1
tagline: Supercharged Menu Bar Search
media:
  type: image
  src: ../item-media/finbar-window.png
stack:
  - AppKit
  - Swift
  - SwiftUI
links:
  - label: Visit
    url: https://finbar.roeybiran.com
    kind: site
press:
  - label: The macOS App Icon Book
    url: https://appiconbook.com/icons/macos/finbar-2023-p151-10
    visible: true
  - label: MacGeneration
    url: https://www.macg.co/logiciels/2023/07/finbar-un-nouvel-utilitaire-qui-cherche-des-commandes-dans-les-menus-de-macos-138369
    visible: true
  - label: Amerpie
    url: https://amerpie.lol/2026/07/15/finbar-is-an-indy-gem.html
    visible: true
---

Every Mac app carries a complete list of everything it can do: the menu bar. It's also slow to use. You have to remember which menu something lives in, then steer the mouse through it. macOS has a search field in the Help menu, but it doesn't forgive typos or learn what you use.

Finbar turns the menu bar into a command palette. Press a shortcut, type a few letters, press Return. It works with the menus apps already have, so there are no plugins to write or commands to set up.

## An icon that made it into print

I designed Finbar's icon from scratch. It's the name, drawn: a shark's fin cutting through the water in front of an open menu bar, with one item selected. The fin has a notch in its edge, like a real shark that has been around for a while.

It was chosen for [The macOS App Icon Book](https://appiconbook.com/icons/macos/finbar-2023-p151-10), Michael Flarup's printed history of forty years of Mac icons. You'll find it on page 151.

![Finbar's original app icon: a shark fin in front of an open menu](../iconography/media/finbar-icon.png)
![The Finbar icon redrawn in layers for macOS Tahoe](../iconography/media/finbar-icon-2.png)
![The Finbar icon in dark mode](../iconography/media/finbar-icon-5.png)
![The Finbar icon with a purple tint](../iconography/media/finbar-icon-8.png)

For macOS Tahoe I redrew it in layers, so it holds up in the default, dark and tinted styles.

## Reading someone else's menus

Finbar reads another app's menus through the Mac's Accessibility API. Each item is a separate object in a different process, and a large app has a great many of them. Finbar walks the whole tree off the main thread and asks for an item's title, shortcut, state and children in a single request, rather than one at a time. When you come back to an app, it starts from where you left off and refreshes underneath.

## Remembering items that change their name

Finbar puts the items you use most at the top. That sounds simple until you notice that menu items rename themselves: "Show Sidebar" turns into "Hide Sidebar", and "Undo" becomes "Undo Typing". Remember the title, and the item is forgotten the moment it changes.

So Finbar looks for the internal identifier some apps give their menu items, and uses it when it's unique within its menu. Otherwise it falls back to the item's path. Recent items then rank by how often and how lately you picked them.

## Letting you pick disabled items

Some apps disable menu items as soon as they lose focus, which is exactly what happens when Finbar opens. Hiding those items would be tidy, but it would also hide many that work. Finbar shows them dimmed and lets you choose them anyway. If one really is disabled, you get a notification.

## Finding the right shape

The interface took several attempts. Version 1.6 laid results out as a table with columns. Version 1.13 dropped the columns for a compact list, with each item's path under its title, because it was easier to scan. Moving into a submenu first added a token to the search field, as in Finder. Later it became a separate bar above the results.

Since then Finbar has gained an outline mode, rules for hiding noise, themes, user scripts and a command-line tool. It's backed by more than 500 tests.
