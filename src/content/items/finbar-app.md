---
type: app
title: Finbar
date: 2022-12-05
visible: true
order: 1
tagline: Supercharged Menu Bar Search
media:
  type: image
  src: ../item-media/finbar-card.png
icon:
  light: ../item-media/finbar-app-icon.png
  dark: ../item-media/finbar-app-icon-dark.png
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

**Finbar** reimagines the Mac’s [built–in menu bar search](https://support.apple.com/en-us/guide/mac-help/hlpvw003/13.0/mac/13.0) with great features such as fuzzy filtering and tracking of recently selected menu items — without sacrificing an ounce of speed. With Finbar, you’ll unlock the menu bar’s true potential as a native, ubiquitous [command palette](https://capiche.com/e/consumer-dev-tools-command-palette).

Yes, your Mac has built–in menu bar search capabilities, and in fact, I was a devout user of this feature myself for a long time. While quite serviceable right out of the box, I started to feel there’s a lot to be desired with the way it currently works. A non–exhaustive list:

- No fuzzy searching.
- It searches for topics in the app’s “help books” in addition to menu items, and this can hinder performance significantly.
- It doesn’t remember your recently selected menu items.
- It offers no control over excluding or including specific menu items from search results. For example, the “Apple” menu item is never searched, and there’s no way to change that.

These omissions became even more evident as [command palettes](https://capiche.com/e/consumer-dev-tools-command-palette) gained popularity as a graphical user interface pattern, and many apps started to include their own. All of this persuaded me to start building Finbar. My incentive at first was to scratch my own itch, but I soon realized there’re others who might find the app useful. Once I decided to release it for public use, I went all–in with the goal of crafting [the best, most beautiful macOS app](https://daringfireball.net/linked/2020/03/20/mac-assed-mac-apps) I can.
