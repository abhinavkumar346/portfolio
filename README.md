<div align="center">

# Abhinav Kumar — Portfolio Website: Zero-Dependency Static Site with Layout-Aware Animation

</div>

---

<div align="center">

![HTML5](https://img.shields.io/badge/HTML5-Semantic%20Markup-E34F26?style=flat&logo=html5&logoColor=white&labelColor=161b22)
![CSS3](https://img.shields.io/badge/CSS3-Custom%20Properties-1572B6?style=flat&logo=css3&logoColor=white&labelColor=161b22)
![JavaScript](https://img.shields.io/badge/JavaScript-ES2019%2B%20Vanilla-F7DF1E?style=flat&logo=javascript&logoColor=black&labelColor=161b22)

![CSS Grid](https://img.shields.io/badge/CSS%20Grid-Animated%20Tracks-9b30d9?style=flat&logo=css3&logoColor=white&labelColor=161b22)
![Container Queries](https://img.shields.io/badge/Container%20Queries-cqw%20Units-0a9d8f?style=flat&logo=css3&logoColor=white&labelColor=161b22)
![IntersectionObserver](https://img.shields.io/badge/IntersectionObserver-Scroll%20Reveal-6e40c9?style=flat&logo=w3c&logoColor=white&labelColor=161b22)
![Dialog](https://img.shields.io/badge/HTML%20Dialog-Native%20Modal-e8590c?style=flat&logo=html5&logoColor=white&labelColor=161b22)

![Platform](https://img.shields.io/badge/Platform-Chrome%20%7C%20Edge%20%7C%20Firefox%20%7C%20Safari-607d8b?style=flat&logo=googlechrome&logoColor=white&labelColor=161b22)
![Build](https://img.shields.io/badge/Build%20Step-None-2ea44f?style=flat&logo=git&logoColor=white&labelColor=161b22)
![Dependencies](https://img.shields.io/badge/Dependencies-Zero-2ea44f?style=flat&logo=npm&logoColor=white&labelColor=161b22)
![Contact Form](https://img.shields.io/badge/Contact%20Form-FormSubmit-ef4444?style=flat&logo=maildotru&logoColor=white&labelColor=161b22)
![Accessibility](https://img.shields.io/badge/Accessibility-ARIA%20%2B%20Keyboard-0071e3?style=flat&logo=w3c&logoColor=white&labelColor=161b22)


[![Live Site](https://img.shields.io/badge/Live%20Site-Visit%20Portfolio-0071e3?style=flat&logo=googlechrome&logoColor=white&labelColor=161b22)](https://abhinavkumar346.github.io/portfolio/)
</div>

---

## Table of Contents

1. [Abstract](#1-abstract)
2. [Introduction and Design Goals](#2-introduction-and-design-goals)
3. [System Architecture](#3-system-architecture)
4. [Website Content and Sections](#4-website-content-and-sections)
5. [HTML: Structure and Semantics](#5-html-structure-and-semantics)
6. [CSS: Design System, Layout and Responsiveness](#6-css-design-system-layout-and-responsiveness)
7. [JavaScript: Components and Behaviour](#7-javascript-components-and-behaviour)
8. [Transitions and Animations: A Detailed Study](#8-transitions-and-animations-a-detailed-study)
9. [Accessibility Engineering](#9-accessibility-engineering)
10. [Performance Considerations](#10-performance-considerations)
11. [Security and Privacy Notes](#11-security-and-privacy-notes)
12. [Repository Structure](#12-repository-structure)
13. [Running and Deploying](#13-running-and-deploying)
14. [Customising the Site](#14-customising-the-site)
15. [Limitations and Future Work](#15-limitations-and-future-work)
16. [Author](#16-author)

---

## 1. Abstract

This repository contains the personal portfolio website of **Abhinav Kumar**, a B.Tech student in Electronics and Computer Science Engineering at the Kalinga Institute of Industrial Technology (KIIT), Bhubaneswar. The site presents education, skills, projects, certifications, creative work (graphite portrait art), profiles and a contact form.

It is built with **only three web technologies: HTML, CSS and vanilla JavaScript**. There is no framework, no bundler, no package manager and no runtime dependency. The whole site is four source files (`index.html`, `css/styles.css`, `js/app.js`, `js/data.js`) plus static assets, and it runs by simply opening `index.html` in a browser.

The visual language is modelled on Apple's product pages: generous white space, a restrained palette, large tightly-tracked headings, soft shadows, translucent blurred navigation and unhurried, decelerating motion. The technical contribution of the project is its **motion system**: a small set of shared easing and timing tokens drives scroll reveals, expanding cards that physically re-flow their neighbours through animated CSS Grid tracks, modal pop-ins, a semester timeline and a Gmail-style compose dialog, all with full keyboard support and a complete `prefers-reduced-motion` fallback.

This document explains every layer of the site in detail, with particular depth on how each transition and animation works and why it was designed that way.

---

## 2. Introduction and Design Goals

A portfolio has two jobs: communicate who the author is, and demonstrate the author's craft. For an engineering student, the second job is best served by the site itself being well engineered. The project was therefore guided by the following goals.

| # | Goal | How it is achieved |
|---|------|--------------------|
| G1 | **Zero dependencies** | Vanilla JS, hand-written CSS, no build step. Open the file; it works. |
| G2 | **Apple-like visual polish** | Design tokens, SF-Pro font stack, `#f5f5f7` / `#fff` alternating sections, `#0071e3` accent, pill buttons, backdrop blur. |
| G3 | **Content separated from code** | Every piece of content lives in `js/data.js`; the UI is generated from it. |
| G4 | **Motion with meaning** | Animation is used to show *relationships* (a card grows and its siblings make room) rather than as decoration. |
| G5 | **Accessible by default** | Skip link, native `<dialog>`, ARIA state, roving tab index, visible focus rings, reduced-motion support. |
| G6 | **Responsive from phone to desktop** | Fluid type with `clamp()`, three layout modes for expandable cards, container-query-based sizing. |
| G7 | **Resilient** | Content stays visible if JavaScript is disabled; the contact form falls back to `mailto:` if the network request fails. |

---

## 3. System Architecture

### 3.1 File responsibilities

```mermaid
flowchart LR
    subgraph Browser
        HTML["index.html<br/>structure + empty mount points"]
        CSS["css/styles.css<br/>tokens, layout, motion"]
        DATA["js/data.js<br/>window.DATA (all content)"]
        APP["js/app.js<br/>components + behaviour"]
    end
    DATA --> APP
    APP -- "builds DOM into" --> HTML
    CSS -- "styles + animates" --> HTML
    APP -- "toggles classes (is-open, in, scrolled)" --> CSS
    APP -- "POST (contact form)" --> FS[(FormSubmit)]
```

| File | Lines | Role |
|------|------:|------|
| `index.html` | 172 | Page skeleton: landmarks, static sections, empty containers (`#edu-grid`, `#skills-wheel`, `#projects-wheel`, …), two `<dialog>` elements. |
| `css/styles.css` | 244 | Design tokens, base styles, layout, every component, every transition and keyframe, responsive rules and the reduced-motion override. |
| `js/data.js` | 154 | A single global object, `window.DATA`, holding links, education, grades, skills, certifications, projects, artwork and "lessons". |
| `js/app.js` | 277 | A tiny DOM helper, the `Modal`, `createWheel`, card builders, education/grades UI, gallery, `Compose` form, and page chrome (nav, scroll reveal). |

### 3.2 Data-driven rendering

The HTML contains *mount points*, not content, for repeated UI. At start-up, `app.js` reads `window.DATA` and builds the cards:

```js
$("#edu-grid").append(...D.education.map(educationCard));
createWheel($("#skills-wheel"),   D.skills,         skillCard,   { lg: 5, md: 3 }, 2);
createWheel($("#projects-wheel"), D.projects,       projectCard, { lg: 4, md: 2 }, 2.2);
createWheel($("#certs-wheel"),    D.certifications, certCard,    { lg: 4, md: 2 }, 2.2);
```

Adding a project is therefore a one-object edit in `data.js`; no markup or logic changes are needed.

### 3.3 Scripts are classic, not modules

Both scripts are loaded with plain `<script src>` tags at the end of `<body>` (`data.js` first, then `app.js`). Classic scripts are used deliberately: ES modules are blocked by the browser's CORS policy when a page is opened from `file://`, so avoiding them keeps the "double-click `index.html`" workflow working.

---

## 4. Website Content and Sections

| Section | Anchor | Description |
|---------|--------|-------------|
| Hero | `#home` | Large headline, one-line introduction and three call-to-action buttons. |
| About | `#about` | Short biography and three trait cards. |
| Education | `#education` | KIIT and Radiant International School cards. KIIT opens a **semester-grades timeline**; the school card opens **Class X / XII marks tables**. |
| Skills | `#skills` | Five expandable category cards (Programming, Machine Learning, Deep Learning, Computer Vision, Web Design) that reveal technology logos. |
| Projects | `#projects` | Eight project cards sourced from GitHub (Saarthi drowsiness detection, U-Net pet segmentation, bird bounding-box regressor, house-price prediction, movie recommender, audio noise remover, calculator app, and one placeholder repository awaiting a README). Each opens a details dialog. |
| Certifications | `#certifications` | Four Coursera certificates (DeepLearning.AI and Google) with an in-page viewer, original PDF and verification link. |
| Beyond Engineering | `#art` | A three-image graphite portrait gallery with a lightbox, a collapsible essay and a "what art taught me about engineering" grid. |
| Profiles | `#profiles` | LinkedIn, LeetCode and GitHub cards. |
| Interests | `#interests` | Reading, films, anime, new technologies, embedded systems and other engineering fields. |
| Contact | `#contact` | An in-page, Gmail-style compose dialog. |

---

## 5. HTML: Structure and Semantics

HTML carries the **meaning** of the page; CSS and JavaScript only enhance it.

### 5.1 Document skeleton

- `<html lang="en">` declares the language for screen readers and hyphenation.
- A `viewport` meta tag (`width=device-width, initial-scale=1`) enables correct mobile scaling.
- A descriptive `<title>` and `<meta name="description">` support search results and link previews.
- The single stylesheet is linked in `<head>`; the two scripts are placed at the end of `<body>` so the DOM exists before they run.

### 5.2 Landmarks and heading outline

```
<a class="skip">          → skip link (first focusable element)
<header class="nav">      → site navigation (<nav aria-label="Sections">)
<main id="main">          → one <section> per topic, each with an <h2>
<footer class="foot">     → copyright, year filled in by JS
<dialog> × 2              → generic modal + compose form (top layer)
```

There is exactly one `<h1>` (the hero). Each section has an `<h2>`; cards use `<h3>`. This gives assistive technologies a clean, navigable outline.

### 5.3 Notable markup decisions

| Element / attribute | Purpose |
|---|---|
| `<a class="skip" href="#main">` | Keyboard users can jump past the navigation. It is positioned off-screen and slides into view on `:focus`. |
| `class="reveal"` | A marker, not a style. It opts an element into the scroll-reveal animation (§8.3). |
| `<section class="sec sec--grey">` | Alternating white / `#f5f5f7` bands create the Apple-style rhythm. |
| `aria-expanded`, `aria-controls` | Declared on the hamburger and the "Read more" button so state is announced. |
| Empty `<div id="…-wheel">` | Mount points for JavaScript-generated card grids. |
| `<dialog class="modal">` | The native modal element (focus trap, `Esc`, top layer) instead of a hand-rolled overlay. |
| `<input class="compose__trap" tabindex="-1" aria-hidden="true">` | A honeypot field to catch bots (§7.6). |
| `<div ... role="status" aria-live="polite">` | Form feedback is announced without moving focus. |
| `hidden` attribute on `#art-more` | The long art essay is hidden natively and toggled by a button. |

---

## 6. CSS: Design System, Layout and Responsiveness

### 6.1 Design tokens (CSS custom properties)

All visual decisions originate in one `:root` block:

```css
:root{
  --bg:#fff; --bg2:#f5f5f7; --text:#1d1d1f; --text2:#6e6e73;
  --blue:#0071e3; --blue-h:#0077ed; --line:#d2d2d7;
  --r:20px; --gap:16px;
  --ease:cubic-bezier(.22,.8,.24,1); --t:.55s;
  --font:-apple-system,BlinkMacSystemFont,"SF Pro Display","SF Pro Text",Inter,"Helvetica Neue",Arial,sans-serif;
}
```

| Token | Meaning |
|---|---|
| `--bg`, `--bg2` | The two alternating section backgrounds (white and Apple grey). |
| `--text`, `--text2` | Primary and secondary text. |
| `--blue`, `--blue-h` | The accent colour and its hover state. |
| `--line` | Hairline borders. |
| `--r`, `--gap` | Card corner radius and grid gap. |
| `--ease`, `--t` | **The shared motion tokens.** Almost every layout animation uses these two values, so the whole site moves with one consistent feel (§8.1). |
| `--font` | A system font stack: SF Pro on Apple devices, Inter or Helvetica elsewhere. No web-font download is needed. |

Because colours, radii and motion are tokens, re-theming the site means editing about ten lines.

### 6.2 Base and typography

- `*{box-sizing:border-box;margin:0}` gives predictable sizing and removes default margins.
- `html{scroll-behavior:smooth;scroll-padding-top:64px}` makes in-page navigation glide, and the padding stops sections from hiding under the fixed 52 px navigation bar.
- Headings use **fluid type** via `clamp(min, preferred, max)`, for example `h1{font-size:clamp(2.6rem,7vw,5.2rem)}`: the size scales with viewport width but never goes below or above a readable range. Tight negative `letter-spacing` (`-.03em`) on large headings reproduces the Apple look.
- `-webkit-font-smoothing:antialiased` refines text rendering on macOS.
- `:focus-visible{outline:3px solid var(--blue)}` shows focus rings for keyboard users only.

### 6.3 Layout techniques

| Technique | Where | Why |
|---|---|---|
| **Flexbox** | Navigation, hero, buttons, card heads, chips | One-dimensional alignment. |
| **CSS Grid** | Education, gallery, lessons, interests, art copy, and *every card row* | Two-dimensional layout and, crucially, **animatable tracks** (§8.4). |
| **Container queries** (`container-type:inline-size`, `cqw`) | `.wheel` rows | Card height is derived from the *container's* width, keeping cards square (§8.4.2). |
| **`position:fixed` + `backdrop-filter`** | Navigation | The translucent frosted-glass bar. |
| **`aspect` through arithmetic** | `.row` height | Square cards without the `aspect-ratio` property, because the row must stay a fixed height while columns change width. |

### 6.4 The frosted navigation bar

```css
.nav{position:fixed;inset:0 0 auto;z-index:50;
     background:rgba(255,255,255,.78);
     backdrop-filter:saturate(180%) blur(20px);
     border-bottom:1px solid transparent;transition:border-color .3s}
.nav.scrolled{border-color:var(--line)}
```

A 78 % white background lets content show through; `backdrop-filter` blurs and saturates whatever scrolls beneath it. The border starts transparent and fades in once the user scrolls (class added by JS, §8.2).

### 6.5 Responsive strategy

The site uses **content-driven breakpoints** rather than device names.

| Breakpoint | What changes |
|---|---|
| `≤ 1020px` | The nav links collapse into a hamburger dropdown. |
| `≥ 1000px` | "Large" card layout: skills 5 per row, projects 4, certifications 4, profiles 3. |
| `640px – 999px` | "Medium" layout: skills 3 per row, projects 2, certifications 2. |
| `≤ 639px` | **Stacked mode**: one card per row, tap to expand *vertically*. |
| `≤ 900px` | Art essay and lessons grid reflow (`1.5fr 1fr` → single column; 3 → 2 lesson columns). |
| `≤ 760px` | Education becomes one column; gallery becomes two columns with the first image full width. |
| `≤ 560px` | Lessons collapse to one column. |
| `≤ 520px` | Compose-form labels narrow from 86 px to 70 px. |

JavaScript listens to the *same* `640px` and `1000px` thresholds through `matchMedia`, so the number of cards per row in CSS and in the generated DOM can never disagree (§7.3).

### 6.6 Component styling highlights

- **Cards** share one `.card` class (white surface, 1 px border, 20 px radius). A modifier (`--skill`, `--proj`, `--cert`) adjusts the internals. On grey sections the border is made transparent so cards read as floating tiles.
- **Chips** (`.chip`) are small pill labels for technologies; only the first three are shown on a closed card (`:nth-child(n+4){display:none}`), and all appear when it opens.
- **Line clamping** (`-webkit-line-clamp`) truncates titles to three lines and descriptions to two while closed, and is released (`unset`) when the card opens.
- **Profile cards** use brand colours (LinkedIn `#0a66c2`, LeetCode/GitHub black).
- **Tables** for school marks and semester grades use `font-variant-numeric:tabular-nums` so digits line up in columns.

---

## 7. JavaScript: Components and Behaviour

All logic in `app.js` is wrapped in an **immediately-invoked function expression** with `"use strict"`, so nothing leaks into the global scope. The first statement adds a `js` class to `<html>`:

```js
document.documentElement.classList.add("js");
```

CSS uses this class as a **progressive-enhancement switch**: hidden-until-revealed styles apply only as `.js .reveal{…}`. If JavaScript fails or is disabled, the class is never added and all content stays visible.

### 7.1 A 12-line DOM helper: `h()`

```js
function h(tag, props = {}, ...kids) {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(props)) {
    if (v == null || v === false) continue;
    if (k === "class") e.className = v;
    else if (k === "text") e.textContent = v;
    else if (k.startsWith("on")) e.addEventListener(k.slice(2), v);
    else e.setAttribute(k, v);
  }
  kids.flat().forEach((c) => c != null && e.append(c));
  return e;
}
```

It is a minimal hyperscript: `h("div", {class:"x", text:"hi", onclick:fn}, child)`. Text is always assigned with `textContent`, never `innerHTML`, so content from `data.js` can never be interpreted as markup (§11).

### 7.2 The `Modal` component

A single generic dialog is reused for certificate viewers, project details, school marks, semester grades and artwork lightboxes.

- It uses the **native `<dialog>` element**: `showModal()` places it in the browser's *top layer*, makes the rest of the page inert, traps focus and closes on `Esc`, with no custom code.
- A click whose `event.target` is the dialog itself (not its children) means the user clicked the backdrop, so it closes.
- On `open`, background scrolling is locked with `document.body.style.overflow = "hidden"`; on `close`, it is restored and the body content is cleared.
- Images are shown **uncropped and unfiltered** (`max-height` is set, `width:auto`), because certificates and artwork must be faithful to the original.

### 7.3 `createWheel()`: expandable card rows

This is the core interactive component, used for skills, projects, certifications and profiles. Its signature is:

```js
createWheel(root, items, build, cols, fr = 2.1)
```

| Parameter | Meaning |
|---|---|
| `root` | The mount element. |
| `items` | An array of data objects. |
| `build` | A function that turns one item into a card element. |
| `cols` | Cards per row: `{ lg, md }` (mobile is always 1). |
| `fr` | How many "fractions" the *open* card receives (others receive 1). |

**Rendering.** `render()` splits the items into rows of `perRow()` cards. Each row is a CSS Grid whose `grid-template-columns` is generated by:

```js
const track = (n, idx) =>
  Array.from({ length: n }, (_, k) => `minmax(0,${k === idx ? fr : 1}fr)`).join(" ");
```

With `n = 4`, `fr = 2.2` and card index 1 open, this yields `minmax(0,1fr) minmax(0,2.2fr) minmax(0,1fr) minmax(0,1fr)`. With `idx = -1` (nothing open), every track is `1fr`.

**State.** One variable, `active = { card, row, n }`, records the single open card across the whole wheel. `open()` first calls `close()` (so only one card is ever open), adds the `is-open` class, updates `aria-expanded`, and rewrites that row's `grid-template-columns`. `close()` reverses it.

**Input handling.** A different gesture is appropriate for each input type, and the code distinguishes them with the Pointer Events API:

| Input | Event | Behaviour |
|---|---|---|
| Mouse | `pointerenter` (when `pointerType === "mouse"` and `n > 1`) | Opens on hover. |
| Mouse | `pointerleave` on the **row** | Closes when the pointer leaves the whole row (not each card), which prevents flicker when moving between neighbours. |
| Touch / pen | `click` (when the last `pointerdown` was not a mouse) | Toggles open/closed. |
| Keyboard | `focusin` guarded by `:focus-visible` | Opens when tabbed to (but not on a mouse click's focus). |
| Keyboard | `Enter` / `Space` on the card | Toggles; `Esc` closes. |

A `lastPointer` variable stores the most recent `pointerType` so that a `click` produced by a mouse (already handled by hover) is not mistaken for a touch toggle. Clicks that originate on an inner `<a>` or `<button>` are ignored so that action buttons keep working.

**Responsive re-render.** `mqLg` and `mqMd` are `matchMedia` objects for `(min-width:1000px)` and `(min-width:640px)`. When either changes, `render()` rebuilds the rows, so rotating a tablet or resizing a window regroups the cards correctly.

### 7.4 Card builders

`skillCard`, `certCard` and `projectCard` are pure functions from a data object to a DOM subtree. Each produces:

1. A **head** (icon, title, kicker), always visible.
2. A **`.card__more`** region (details and action buttons), revealed on open.

Certificate cards open the shared `Modal` with the certificate image, an "Open original PDF" link and, on the card itself, a "Verify ↗" link to Coursera. Project cards open a details dialog and link to the GitHub repository. All external links use `target="_blank"` with `rel="noopener noreferrer"` and an `aria-label` that announces "(opens in a new tab)".

### 7.5 Education: marks tables and the semester timeline

`educationCard(e)` builds a rectangular card that expands **vertically** (it is not part of a wheel). Depending on the data, it offers:

- **Marks tables** (school): the overall percentage is computed on the fly as the mean of the main subjects, excluding any subject flagged as additional.
- **Semester grades** (KIIT): `showGrades()` renders an 8-step horizontal timeline for the four-year programme. Each step is in one of three states: *Completed* (clickable), *Current*, or *Upcoming* (`disabled`). The steps act as **ARIA tabs** (`role="tablist"`, `role="tab"`, `aria-selected`) and a `role="tabpanel"` below shows the selected semester's subject, code and grade pill. Left/right arrow keys move between completed semesters with a roving `tabindex`. Grades are shown exactly as the academic portal reports them; letter grades are deliberately *not* converted to numbers.

### 7.6 The compose dialog (contact form)

Clicking **Email me** is intercepted (`preventDefault`) and opens an in-page, Gmail-style dialog instead of launching the mail client.

1. **Validation.** Each field is checked for emptiness and `checkValidity()` (which validates the email format). The first failing field receives focus and an error message appears in the `aria-live` status region.
2. **Honeypot.** A hidden field is moved off-screen with CSS; real users never fill it, bots usually do. If it has a value, submission is silently dropped.
3. **Sending.** The message is posted as JSON with `fetch()` to the FormSubmit service, which forwards it to the owner's email. The Send button is disabled and relabelled "Sending…" to prevent double submits.
4. **Success.** The form is hidden, a "Message sent" confirmation with an animated tick is shown, and focus moves to its Close button.
5. **Failure.** The error message includes an **"Open in my email app"** link that builds a `mailto:` URL pre-filled with the subject and body, so the visitor can still get in touch.

### 7.7 Page chrome

- **Mobile menu:** toggles an `open` class and `aria-expanded`; it closes when a link inside it is clicked.
- **Scrolled navigation:** `addEventListener("scroll", …, { passive: true })` toggles `.scrolled` when `scrollY > 8`. The `passive` option promises the browser the handler never calls `preventDefault()`, so scrolling is never blocked.
- **Art essay toggle:** flips the `hidden` attribute, `aria-expanded` and the button label.
- **Footer year:** `new Date().getFullYear()` keeps the copyright current.

---

## 8. Transitions and Animations: A Detailed Study

This is the central section of the document. It describes every transition and animation on the site, the browser mechanism behind it, and the reasoning for each parameter.

### 8.1 Foundations: transitions, keyframes, easing and timing

**CSS transitions** animate a property from its old value to its new value whenever that value changes, over a duration, following a timing function. They are *implicit*: the author declares *how* a change should look; the browser interpolates every intermediate frame.

```css
.btn{ transition: background .25s, transform .25s; }
.btn:hover{ transform: scale(1.03); }
```

**Keyframe animations** (`@keyframes`) are *explicit*: they run on their own (for example when an element is inserted) rather than in response to a property change. The site uses exactly one keyframe animation, `pop`, because nearly everything else is a response to state.

**Easing** controls the *rate* of change. The site's signature curve is declared once:

```css
--ease: cubic-bezier(.22, .8, .24, 1);
```

A cubic Bézier is defined by two control points, **P1 = (0.22, 0.8)** and **P2 = (0.24, 1.0)**, with fixed end points (0,0) and (1,1). Reading the curve:

- The high first y-value (**0.8**) means the animation covers about 80 % of its distance very early, so a user perceives an instant response to their action.
- The second y-value of **1.0** and the nearly vertical approach make the remaining 20 % a long, gentle deceleration, so elements *settle* into place rather than stopping abruptly.

This "fast start, soft landing" profile (an *ease-out* family curve, similar to the one used by Apple's own interfaces) feels responsive yet calm. Using one curve everywhere is what makes the whole site feel like a single object.

**Timing tokens.** `--t: .55s` is the duration for layout-level movement (card expansion, accordions). Smaller state changes use shorter hand-tuned durations: `.25s` for buttons, `.3s` for borders and toggles, `.35–.45s` for fades, `.8–.9s` for large, slow, ambient motion such as image zoom and scroll reveal. The pattern is: **the larger the thing that moves, the longer it takes**.

**Which properties are animated.** Browsers can animate `opacity` and `transform` entirely on the compositor (GPU) without recalculating layout, which keeps them smooth. The site uses these for ambient effects (reveals, hover lifts, zooms, the pop-in). Layout properties (`grid-template-columns`, `grid-template-rows`) are animated only where the *purpose* is to reflow neighbours, a deliberate trade-off discussed in §10.

### 8.2 Summary table of all motion

| # | Effect | Element(s) | Property animated | Duration / delay | Easing | Trigger |
|--:|---|---|---|---|---|---|
| 1 | Smooth anchor scrolling | `html` | scroll position | browser-defined | browser | Click on nav link |
| 2 | Scroll reveal | `.reveal` | `opacity`, `transform: translateY(22px→0)` | `.9s` | `--ease` | Element enters viewport |
| 3 | Nav border fade-in | `.nav` | `border-color` | `.3s` | default | `scrollY > 8` |
| 4 | Hamburger → ✕ morph | `.nav__toggle span` | `transform` | `.3s` | default | Menu toggled |
| 5 | Nav link colour | `.nav__links a` | `opacity` | `.2s` | default | Hover |
| 6 | Button hover | `.btn` | `background`, `transform: scale(1.03)` | `.25s` | default | Hover |
| 7 | **Card expansion (desktop)** | `.row` | `grid-template-columns` | `.55s` | `--ease` | Hover / focus / tap |
| 8 | Card detail fade-in | `.card__more` | `opacity`, `visibility` | `.45s` after `.12s` delay | default | Card opens |
| 9 | Card detail fade-out | `.card__more` | `opacity`, `visibility` | `.35s` | default | Card closes |
| 10 | Card shadow / border | `.card` | `box-shadow`, `border-color`, `transform` | `.4s` | `--ease` (transform) | Hover / open |
| 11 | Skill artwork collapse | `.card__art` | `opacity`, `height` | `.35s` | default | Skill card opens |
| 12 | **Card expansion (mobile)** | `.card__more` | `grid-template-rows: 0fr → 1fr` | `.55s` | `--ease` | Tap |
| 13 | Education accordion | `.edu__more` | `grid-template-rows: 0fr → 1fr` | `.55s` | `--ease` | Hover / focus / tap |
| 14 | School-logo button | `.edu__logo-btn` | `transform: scale(1.06)` | `.3s` | default | Hover |
| 15 | Gallery image zoom | `.shot__img img` | `transform: scale(1.03)` | `.8s` | `--ease` | Hover |
| 16 | Gallery shadow | `.shot__img` | `box-shadow` | `.4s` | default | Hover |
| 17 | Lesson tile lift | `.lessons div` | `transform: translateY(-3px)`, `box-shadow` | `.4s` | `--ease` | Hover |
| 18 | **Modal pop-in** | `.modal[open]` | `opacity`, `transform: scale(.96) translateY(10px) → none` | `.35s` | `--ease` | `showModal()` |
| 19 | Timeline dot | `.gr__dot` | `background`, `border-color`, `transform: scale(1.25)` | `.3–.4s` | `--ease` (transform) | Semester selected |
| 20 | Timeline step highlight | `.gr__step` | `background` | `.3s` | `--ease` | Hover / select |
| 21 | Grade panel swap | `.gr__panel` | `opacity`, `transform` (`pop`) | `.4s` | `--ease` | Semester selected |
| 22 | Compose row highlight | `.compose__row` | `background` | `.3s` | `--ease` | `:focus-within` |
| 23 | "Message sent" screen | `.compose__done` | `opacity`, `transform` (`pop`) | `.45s` | `--ease` | Successful send |
| 24 | Reduced-motion override | everything | all durations → `.01ms` | — | — | `prefers-reduced-motion: reduce` |

The sections below explain the most important mechanisms in depth.

### 8.3 Scroll-triggered reveal

**Goal:** each block of content should softly rise into place as the visitor scrolls to it, adding depth without hiding anything from users who cannot see animation.

**CSS (the two states):**

```css
.js .reveal{ opacity:0; transform:translateY(22px);
             transition: opacity .9s var(--ease), transform .9s var(--ease); }
.js .reveal.in{ opacity:1; transform:none; }
```

**JavaScript (the trigger):**

```js
const io = new IntersectionObserver(
  (entries) => entries.forEach((e) => {
    if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
  }),
  { threshold: 0.12 }
);
document.querySelectorAll(".reveal").forEach((n) => io.observe(n));
```

**How it works, step by step**

1. On load, every `.reveal` element is initially `opacity:0` and shifted 22 px down. Because this rule is scoped to `.js`, it applies only when JavaScript is running.
2. An `IntersectionObserver` is told to watch each of these elements. Unlike a `scroll` listener, it is notified *by the browser* only when an element's visibility relative to the viewport crosses a threshold, so the page does no per-scroll-event work.
3. `threshold: 0.12` means the callback fires once **12 %** of the element is visible, early enough to feel natural, late enough that the element is genuinely on screen.
4. The callback adds the class `in`. Since `.reveal.in` sets different `opacity` and `transform` values, the transition declared on `.reveal` interpolates between the two states over `.9s` with `--ease`.
5. `io.unobserve(e.target)` stops watching the element. The animation is therefore a **one-shot**: content does not flicker out and back in as the user scrolls up and down, and the observer's workload shrinks as the page is read.

**Why `transform` and `opacity`?** Both are compositor-friendly, so the reveal does not trigger layout or paint of surrounding content. **Why 22 px?** Enough movement to be perceived as rising, small enough not to feel theatrical.

### 8.4 The expandable card wheel (animated CSS Grid tracks)

This is the most distinctive effect on the site. When a card is hovered, focused or tapped, it **grows wider while its siblings shrink to make room**, instead of overlapping them as a typical hover-zoom would.

#### 8.4.1 Why animate grid tracks?

A common approach is `transform: scale()` on the hovered card. Scale is cheap, but it is *visual only*: the card's layout box is unchanged, so it overlaps its neighbours and covers their text. Here, the card's *layout* must change so that neighbours are genuinely pushed aside. The natural tool is the grid itself: change the column track sizes and let the browser re-flow every cell.

#### 8.4.2 Sizing: squares from container width

```css
.wheel{ container-type:inline-size; display:grid; gap:var(--gap); }
.row{ display:grid; gap:var(--gap);
      transition: grid-template-columns var(--t) var(--ease);
      height: min(280px, calc((100cqw - (var(--n) - 1) * var(--gap)) / var(--n))); }
```

- `container-type:inline-size` turns `.wheel` into a **size container**, which makes the unit `cqw` (1 % of the container's width) available to descendants.
- `--n` is set by JavaScript on each row (`row.style.setProperty("--n", n)`) and equals the number of cards per row.
- With all columns equal, each column's width is `(containerWidth − (n−1)·gap) / n`. Setting the row's **height** to that same value makes each closed card a **perfect square**.
- `min(280px, …)` caps the height. Without it, a two-per-row layout on a tablet would produce enormous squares.
- The height is then *fixed*. When a column widens, the row does **not** grow taller; the open card becomes a wide rectangle and its neighbours become narrow, tall rectangles. This keeps the section from jumping vertically during the animation.

#### 8.4.3 The animation itself

The transition is declared once, on `.row`:

```css
transition: grid-template-columns var(--t) var(--ease);   /* .55s */
```

JavaScript then merely **assigns a new value** to the inline style:

```js
row.style.gridTemplateColumns = track(n, j);   // e.g. "minmax(0,1fr) minmax(0,2.2fr) minmax(0,1fr) minmax(0,1fr)"
```

Modern browsers can interpolate `grid-template-columns` when the old and new values have the **same number of tracks** and compatible track types. Here both lists always contain exactly `n` `minmax(0, Nfr)` tracks, so each track's flex factor is smoothly interpolated from `1` to `2.2` (or back), frame by frame, and the grid re-solves widths on each frame.

**The role of `minmax(0, …)`.** A plain `1fr` has an implicit minimum of `auto` (the content's minimum width), which can prevent a column from shrinking below its content and break the animation. `minmax(0, 1fr)` explicitly allows tracks to shrink to zero, so proportions are exactly `1 : 2.2 : 1 : 1`.

**Why `fr` values differ.** Skills use `2` (five cards per row, so a smaller growth), projects and certifications use `2.2`. These were tuned so the open card has enough width for text and buttons while neighbours stay legible.

#### 8.4.4 Revealing the details: a choreographed fade

A grid transition alone would make the card wider but leave its detail text suddenly popping in. The `.card__more` region is therefore timed to feel *sequenced*:

```css
.card__more{ margin-top:12px; opacity:0; visibility:hidden;
             transition: opacity .35s, visibility 0s .35s; }       /* closing */
.is-open .card__more{ opacity:1; visibility:visible;
             transition: opacity .45s .12s, visibility 0s; }       /* opening */
```

- **Opening:** `visibility` flips to `visible` *immediately* (`0s`), but `opacity` waits `.12s` before fading in over `.45s`. The card begins widening first; its content appears just after, once there is room for it. Text never renders squashed in a still-narrow card.
- **Closing:** `opacity` fades out over `.35s` while `visibility` stays `visible` for the same `.35s` (delay `.35s`, duration `0s`), then switches to `hidden`. Using `visibility` rather than `display:none` is essential because `display` cannot be transitioned, whereas a *delayed* `visibility` flip lets the fade finish before the content is removed from the accessibility tree and tab order.

Supporting effects run in parallel: `.card` transitions `box-shadow .4s` and `border-color .4s`, so the open card acquires a soft shadow and a blue outline (`.card.is-open{border-color:var(--blue)}`).

#### 8.4.5 Skill cards: making room

Skill cards show a large category logo while closed. On medium and large screens, opening such a card collapses the artwork so the technology icon list fits:

```css
.card__art{ transition: opacity .35s; }
@media(min-width:640px){
  .card--skill.is-open .card__art{ flex:none; height:0; opacity:0; margin-bottom:-10px; }
}
```

The art fades and its height goes to zero, handing the freed space to the list of technology logos.

#### 8.4.6 Mobile: the `0fr → 1fr` accordion

Below 640 px there is no horizontal room for the wheel, so cards stack and expand **downwards**. Animating `height` from `0` to `auto` is not possible in plain CSS, so the site uses a well-known grid trick:

```css
.card__more{ display:grid; grid-template-rows:0fr; opacity:1; visibility:visible; margin-top:0;
             transition: grid-template-rows var(--t) var(--ease), margin .3s; }
.card__more > div{ overflow:hidden; min-height:0; }
.is-open .card__more{ grid-template-rows:1fr; margin-top:12px; }
```

A one-row grid whose row track animates from `0fr` to `1fr` effectively animates the content's height from zero to its natural size, even though that natural size is unknown to the author. The inner `<div>` with `overflow:hidden; min-height:0` clips the content while the track is smaller than the content. The same technique drives the **education cards** on every screen size (`.edu__more`).

Because the layout mode (horizontal wheel vs. vertical stack) depends on viewport width, JavaScript marks stacked wheels with `.is-stack` (`.wheel.is-stack .row{height:auto}`) so rows are not forced to a fixed square height on phones.

### 8.5 Modal pop animation

```css
.modal[open]{ display:flex; flex-direction:column; animation: pop .35s var(--ease); }
.modal::backdrop{ background:rgba(0,0,0,.55); backdrop-filter:blur(8px); }
@keyframes pop{ from{ opacity:0; transform:scale(.96) translateY(10px); } }
```

- A `<dialog>` is `display:none` until opened, and a transition cannot start from `display:none`. A **keyframe animation**, however, runs whenever the element starts being rendered, so it is the right tool here: `showModal()` makes `.modal[open]` match, and the animation plays.
- The keyframe block defines **only a `from` state**. When `to` is omitted, the browser uses the element's own computed values (fully opaque, no transform) as the end state. This keeps the rule short and ensures the animation always lands exactly on the element's real styling.
- The dialog starts at 96 % scale and 10 px low, then rises and expands to full size. This small, soft "pop" echoes iOS sheet presentation.
- The backdrop is a separate pseudo-element, dimmed and blurred with `backdrop-filter:blur(8px)`, so the page behind softly defocuses.

The same `pop` keyframes are **reused** by the grade panel (`.gr__panel`) and the "message sent" screen (`.compose__done`), changing only the duration. Reuse keeps the motion vocabulary small and consistent.

### 8.6 Semester timeline and grade panel

The grade viewer is a horizontal timeline whose steps are also tabs:

- Each step has a circular `.gr__dot`. *Completed* dots are filled blue; the *current* dot has a blue outline; *upcoming* steps are disabled and dimmed (`opacity:.65`).
- The connecting line between steps is a `::before` pseudo-element on each `<li>`, drawn from `-50%` to `50%` of the item so that adjacent segments meet at the dots (`li:first-child::before{display:none}`).
- Selecting a step sets `aria-selected="true"`, which CSS targets directly: `.gr__step[aria-selected="true"] .gr__dot{transform:scale(1.25)}`. The dot grows with the `--ease` curve (`.4s`) while its colour and border animate over `.3s`; the step's background is highlighted.
- The grade table is swapped by replacing the panel's children. The panel carries `animation: pop .4s`, so the table rises and fades in when the dialog opens; switching semesters afterwards swaps the content instantly, because the same panel node is reused.

**State drives style.** Notice that CSS reacts to the **ARIA attribute** rather than a custom class. Accessibility state and visual state are the same thing, so they can never drift apart.

### 8.7 Hamburger → close icon

The mobile menu button is two 1.5 px bars:

```css
.nav__toggle span:first-child{ top:18px; }
.nav__toggle span:last-child { top:25px; }
.nav__toggle[aria-expanded=true] span:first-child{ transform:translateY(3.5px)  rotate(45deg); }
.nav__toggle[aria-expanded=true] span:last-child { transform:translateY(-3.5px) rotate(-45deg); }
```

The bars sit 7 px apart. When `aria-expanded` becomes `true`, each bar moves **3.5 px toward the centre** (so they overlap) and rotates **±45°**, forming an ✕. Both transforms are animated by `transition: transform .3s`. Again the visual state is bound to the ARIA attribute that JavaScript already maintains.

### 8.8 Smaller micro-interactions

| Effect | Mechanism |
|---|---|
| **Button hover** | `transform:scale(1.03)` and a lighter blue over `.25s`; the ghost variant fades in a faint blue tint (`rgba(0,113,227,.08)`). |
| **Gallery zoom** | The image scales to `1.03` over `.8s` inside a wrapper with `overflow:hidden` and a radius, so it zooms *within* its frame. A long duration makes the zoom feel slow and luxurious. The wrapper's shadow deepens simultaneously. |
| **Lesson tiles** | On hover they lift by 3 px (`translateY(-3px)`) and gain a shadow, giving a physical "raised" feel. |
| **Education logo** | The clickable school logo scales to `1.06`, hinting that it is a button. |
| **Compose row focus** | `:focus-within` on the row tints the whole row grey as soon as its input receives focus, so the active field is obvious. |
| **Skip link** | Moves from `left:-999px` to `left:8px` on focus. |
| **Nav links** | Opacity rises from `.8` to `1` and the colour turns blue on hover. |

### 8.9 Smooth scrolling and scroll offset

`html{scroll-behavior:smooth}` animates jumps to `#section` anchors. `scroll-padding-top:64px` reserves space for the 52 px fixed navigation so headings land just below it instead of underneath it.

### 8.10 Reduced motion: the accessibility fallback

Some users experience nausea, dizziness or distraction from motion and enable *"Reduce motion"* in their operating system. The site respects this:

```css
@media (prefers-reduced-motion: reduce){
  html{ scroll-behavior:auto }
  *{ transition-duration:.01ms !important; animation-duration:.01ms !important }
  .js .reveal{ opacity:1; transform:none }
}
```

- Smooth scrolling is switched off.
- Every transition and animation is compressed to `.01ms`. A near-zero duration is used instead of `none` deliberately: events such as `transitionend` still fire, so no script logic that might wait on them can break.
- Reveal content is forced to its final, visible state, so nothing waits for an observer.

The experience for these users is identical in function and content; only the movement is removed.

### 8.11 Putting it together: what happens when you hover a project card

1. `pointerenter` fires with `pointerType === "mouse"`; `open(card, row, j, n)` runs.
2. `close()` shuts any previously open card (its row's tracks return to `1fr` each).
3. `is-open` is added; `aria-expanded` becomes `true`.
4. `row.style.gridTemplateColumns` is set; the **grid-track transition begins** (`.55s`, `--ease`). The card widens, neighbours narrow.
5. `.12s` later the **details fade in** (`.45s`). The shadow and blue border transition in parallel (`.4s`).
6. When the pointer leaves the *row*, `close()` runs: details fade out (`.35s`), the tracks relax to `1fr`, and the shadow and border fade away.

Six coordinated effects, one class toggle, one inline-style assignment.

---

## 9. Accessibility Engineering

| Feature | Implementation |
|---|---|
| Skip navigation | First focusable element jumps to `#main`. |
| Keyboard parity for hover | Cards are focusable (`tabIndex = 0`), open on `:focus-visible`, toggle with `Enter` / `Space`, close with `Esc`. |
| Visible focus | A 3 px blue `:focus-visible` outline on every interactive element. |
| State announced | `aria-expanded` on cards, hamburger and the "Read more" button; `aria-selected` on timeline tabs. |
| Tabs pattern | `role="tablist" / "tab" / "tabpanel"`, `aria-labelledby`, roving `tabindex`, arrow-key navigation. |
| Modals | Native `<dialog>`: focus trapped, background inert, `Esc` closes; titled via `aria-labelledby`. |
| Live regions | Form status uses `role="status"` with `aria-live="polite"`. |
| Image alternatives | Meaningful `alt` for certificates and artwork; decorative icons use `alt=""`. |
| Link context | External links announce "(opens in a new tab)". |
| Reduced motion | Full override (§8.10). |
| Colour contrast | Dark `#1d1d1f` on white for body text; secondary text `#6e6e73` on white. |
| Progressive enhancement | `.js` class gate: content is visible without JavaScript. |

---

## 10. Performance Considerations

- **No framework, no bundle.** The browser downloads one HTML file, one CSS file and two small scripts.
- **System fonts.** No font files are fetched, so there is no flash of unstyled text and no layout shift from font swap.
- **Lazy loading.** Card icons and gallery images use `loading="lazy"`; gallery images also use `decoding="async"`.
- **Reserved space.** Images specify `width` and `height` attributes so the browser reserves their box before they load, preventing *cumulative layout shift*.
- **Cheap scroll handling.** Reveals use `IntersectionObserver` (and stop observing after firing); the one scroll listener is `passive` and does a single class toggle.
- **Compositor-friendly ambient motion.** Reveals, lifts, zooms and the modal pop animate only `opacity` and `transform`.
- **Honest trade-off.** Animating `grid-template-columns` and `grid-template-rows` forces layout on each frame. This is acceptable here because (a) only one row of at most five cards is affected, (b) the row has a fixed height so no ancestor reflows, and (c) `minmax(0, …)` tracks avoid expensive content-based sizing. For a much larger grid, a `transform`-based approach would be preferable.

---

## 11. Security and Privacy Notes

- **No `innerHTML` for data.** `h()` writes text with `textContent` and attributes with `setAttribute`, so strings from `data.js` cannot inject markup or script.
- **Safe external links.** `rel="noopener noreferrer"` prevents the opened page from accessing `window.opener`.
- **Spam resistance.** The contact form has a honeypot field and client-side validation. Final validation and delivery are handled by the FormSubmit service.
- **Public by design.** Because this is a static site, everything in `data.js`, including the contact email address, is visible to visitors. Do not put secrets in this project.

---

## 12. Repository Structure

```
portfolio/
├── index.html              # page skeleton and mount points
├── css/
│   └── styles.css          # tokens, layout, components, transitions, keyframes
├── js/
│   ├── data.js             # window.DATA — all editable content
│   └── app.js              # Modal, createWheel, cards, grades, gallery, Compose, page chrome
├── assets/
│   ├── icons/              # technology and brand logos (SVG / PNG)
│   ├── logos/              # KIIT, Radiant, and skill-category artwork
│   ├── certs/              # certificate PNG previews and original PDFs
│   └── art/                # graphite portrait photographs
└── README.md
```

---

## 13. Running and Deploying

### Run locally

```bash
git clone https://github.com/abhinavkumar346/<repository-name>.git
cd <repository-name>
```

Then either **double-click `index.html`**, or serve the folder with any static server:

```bash
python -m http.server 8000
# open http://localhost:8000
```

No `npm install` and no build command are required.

### Deploy

The folder is plain static content and can be deployed unchanged to **GitHub Pages**, Netlify, Vercel, Cloudflare Pages or any web host. For GitHub Pages: *Settings → Pages → Deploy from a branch → `main` / root*.

---

## 14. Customising the Site

| To change… | Edit… |
|---|---|
| Name, bio, section copy | `index.html` |
| Colours, radius, spacing, easing, duration | The `:root` block at the top of `css/styles.css` |
| Education, grades, skills, certifications, projects, artwork, links | `js/data.js` |
| Cards per row, expansion strength | The `cols` and `fr` arguments of each `createWheel(...)` call in `js/app.js` |
| Contact destination | `links.email` in `js/data.js` |

**Adding a project**

```js
// js/data.js → projects: [ ... ]
{ name: "My Project", icon: "python.svg",
  short: "One-line summary.",
  tech: ["Python", "OpenCV"],
  repo: "https://github.com/abhinavkumar346/my-project",
  more: ["First detail paragraph.", "Second detail paragraph."] }
```

**Making all motion slower or faster:** change `--t` (layout motion) and the `.9s` reveal duration; everything shares them.

---

## 15. Limitations and Future Work

- **Animated grid tracks** need a browser that interpolates `grid-template-columns` (current Chrome, Edge, Firefox and Safari do); older browsers will still expand the card, just without the glide.
- **Container query units** (`cqw`) require a 2023-or-later browser.
- **Placeholder assets:** the KIIT and school logos are low-resolution crops; one repository card is a placeholder until its README is written; no project thumbnails are included yet.
- **Contact form** depends on a third-party service; the `mailto:` fallback covers outages.
- **Possible improvements:** a light/dark theme toggle driven by the existing tokens, project thumbnails, per-section scroll-spy highlighting in the navigation, and automated accessibility and performance audits (Lighthouse, axe) in CI.

---

## 16. Author

**Abhinav Kumar**
B.Tech, Electronics and Computer Science Engineering — Kalinga Institute of Industrial Technology (KIIT), Bhubaneswar

[![GitHub](https://img.shields.io/badge/GitHub-abhinavkumar346-181717?style=flat&logo=github&logoColor=white&labelColor=161b22)](https://github.com/abhinavkumar346)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-Abhinav%20Kumar-0a66c2?style=flat&logo=linkedin&logoColor=white&labelColor=161b22)](https://www.linkedin.com/in/abhinav-kumar-989770324/)
[![LeetCode](https://img.shields.io/badge/LeetCode-Abhinav__kumar346-FFA116?style=flat&logo=leetcode&logoColor=white&labelColor=161b22)](https://leetcode.com/u/Abhinav_kumar346/)
