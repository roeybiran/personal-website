---
type: web
title: Studio Now
date: 2024-11-01
visible: true
order: 3
tagline: Online shop, blog and recipe archive for a pottery studio.
media:
  type: video
  poster: ../item-media/studio-now-poster.jpg
  src: ../item-media/studio-now.mp4
responsibilities:
  - Code
  - Design
  - Art
stack:
  - JavaScript
  - PHP
  - WordPress
links:
  - label: Visit
    url: https://nowpottery.co.il
    kind: site
---

Studio Now is a pottery studio. Its website sells handmade ceramics, but also workshops, events and gift cards, and it holds an archive of recipes and a blog. Each of those works differently, and the people running it would rather be making pots than managing a website.

I designed and built the site on WordPress and WooCommerce, with a custom theme written from scratch.

## Selling a date

WooCommerce is made for selling objects. An event is a product too, but it's tied to a date, and that changes everything around it. An event that has passed shouldn't be on sale. One that runs over several days has to show as ongoing. Whoever booked needs a confirmation with the details, and a reminder the day before.

The studio adds an event like any other product and fills in its date. The site takes care of the rest.

## Gift cards that behave like money

Discount coupons look like an easy way to make gift cards, until someone spends half of one. A gift card has a balance. It can be used in parts, and the money has to return if an order is cancelled.

I built them as their own system, with a record of every change to every card. The balance and its record are always saved together, so the two can't disagree. The studio can look up a card, see its history, and resend or cancel it.

## Keeping the shop apart from the design

The code is split in two. The theme controls how things look. A separate plugin holds the rules of the shop: orders, events, gift cards and emails. The test for where something belongs is simple: if it should still work with a different design, it goes in the plugin. The site can be redesigned without putting the business at risk.

## Finding a recipe

Visitors can search the recipes and combine several tags, with results updating as they go.

The whole site is in Hebrew and laid out from right to left. Colors, spacing and type come from one shared set of values, so new pages look like they belong.
