---
type: web
title: Ilay Mendel
date: 2026-11-21
visible: true
order: 4
tagline: Hebrew, right-to-left website for a sport therapist, with content he edits himself.
media:
  type: video
  poster: ../item-media/ilay-mendel-poster.jpg
  src: ../item-media/ilay-mendel.mp4
responsibilities:
  - Code
  - Design
stack:
  - Astro
  - Cloudflare Workers
  - GSAP
links:
  - label: Visit
    url: https://ilaymendel.com
    kind: site
---

Ilay is a sport therapist who works with people recovering from injuries and athletes who want to perform better. He needed a site that explains what he does, shows who trusts him, and gets people to write to him.

I designed and built it in Hebrew, laid out from right to left. It's dark, with heavy type and large photos of Ilay at work, and it leads with his name.

## Content he can change safely

Ilay isn't a developer, and I didn't want him to wait for me to fix a sentence. I also didn't want to add a content system to a site with eight pages.

Instead, every word and photo lives in simple text files, separate from the code. Each file has a strict description of what it may contain. If a field is missing, an image path is wrong, or a phone number gets dropped from a sentence, the site refuses to build and the live version stays as it was.

The project also includes a guide for an AI assistant. Ilay can ask for a change in his own words, and the assistant knows where things are, which quotes it must never reword, and that it may touch the content but not the code.

## Motion that can't hide the content

Text and images rise into place as you scroll. On iPhones, some of them never did: the logos and testimonials stayed invisible.

The animation library measured where everything was once, and relied on that. If a single measurement failed, everything after it stayed hidden. I moved those entrances to a feature built into the browser, which checks the real layout as you scroll.

The cards that stack on top of each other had a similar problem. Controlled by script, they trailed behind your finger on touch screens. Phones now use the browser's own sticky positioning, and only computers with a mouse or trackpad get the scripted version. With reduced motion turned on, everything is simply there.

## Removing the intro

An early version opened with a splash screen. On a slow connection it lifted to show an empty page, because the photo hadn't arrived yet. I removed it. Nobody looking for a therapist wants to wait for a logo.
