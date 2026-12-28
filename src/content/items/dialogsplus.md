---
type: app
title: DialogsPlus
tagline: Enhancements for the Mac's Open & Save dialogs
date: 2026-12-11
visible: true
media:
  type: image
  src: ../item-media/dialogsplus-icon.png
stack:
  - AppKit
  - Swift
  - SwiftUI
links:
  - label: GitHub
    url: https://github.com/roeybiran/DialogsPlus
    kind: github
---

In macOS Monterey, Apple turned "Go to Folder" in the Open and Save dialogs from a plain text field into a search popover. I'd hoped for a small Spotlight inside the dialog, with recent folders and favorites. That's not what shipped, so I'm building it.

DialogsPlus sits in the menu bar and wakes up only when an Open or Save dialog appears. Press ⇧⌘G or click the floating button, then start typing. It searches the Finder's recent folders, its open windows and Spotlight. Pick a file or folder, and the dialog jumps there. Everything can be reached from the keyboard, without leaving the search field.

It finds dialogs in other apps through the Mac's Accessibility API. The palette is pure AppKit, and it grows out of the floating button when you open it.

DialogsPlus is still in development, and the code is public on GitHub. Favorites and default folders for each app are next.
