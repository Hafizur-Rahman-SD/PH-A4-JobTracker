# PH A4 Job Tracker

A simple **Job Application Tracker** dashboard made with **HTML + CSS + Vanilla JavaScript**.
I made this project to practice DOM manipulation, event handling and basic state management like a real junior dev work.

## Live Preview
- Live site: https://ph-a4-job-tracker.vercel.app/
- GitHub repo: https://github.com/Hafizur-Rahman-SD/PH-A4-JobTracker

## Features
- Dashboard counts: **Total**, **Interview**, **Rejected**
- 3 tabs: **All / Interview / Rejected**
- Minimum 8 job cards with meaningful info 
- Click **Interview** or **Rejected** button to set status
- You can switch status anytime (Interview <-> Rejected). Count updates instantly.
- Tab wise job count shows on the right side of the section title
- Delete button removes a card from UI and also updates dashboard counts
- Fully responsive (mobile breakpoint at 720px)

## Tech Stack
- HTML
- CSS (Vanilla)
- JavaScript (Vanilla)

## How to Run Locally
1. Download / clone the repo
2. Open `index.html` with Live Server (VS Code) or just open in browser

> Tip: This project uses localStorage, so your status changes stays after refresh.

## Folder Structure
```
PH-A4-Job-Tracker/
  index.html
  css/style.css
  js/app.js
```

## Answers to Questions

### 1) Difference between getElementById, getElementsByClassName, querySelector / querySelectorAll?
- **getElementById('id')**: returns **one element** (because id should be unique). Fast and simple.
- **getElementsByClassName('class')**: returns a **HTMLCollection** (live collection). If DOM changes, it can update automatically.
- **querySelector('css')**: returns the **first match** using CSS selector (ex: `.card`, `#title`, `button[data-action]`).
- **querySelectorAll('css')**: returns **NodeList** of all matches. It is not live by default.

### 2) How do you create and insert a new element into the DOM?
Steps:
1. Create element: `document.createElement('div')`
2. Add text/class/attributes: `el.classList.add('box')`, `el.textContent = 'Hello'`
3. Insert it: `parent.appendChild(el)` or `parent.insertBefore(el, otherEl)`

### 3) What is Event Bubbling? And how does it work?
When you click an element, the event first happens on that element, then it **bubbles up** to its parent, then grandparent, until `document`.
Example: click a button inside a card -> card can also receive click event (if listener exist).

### 4) What is Event Delegation in JavaScript? Why is it useful?
Event delegation means: instead of adding listener to every button, you add **one listener on parent** and detect which child was clicked using `event.target`.
It is useful because:
- less listeners = better performance
- works even for dynamically added elements

In this project, I used delegation on `#jobsArea` to handle Interview/Rejected/Delete.

### 5) Difference between preventDefault() and stopPropagation()?
- **preventDefault()**: stops the browser default behavior (like form submit, link navigation).
- **stopPropagation()**: stops the event from bubbling to parent elements.


---
Made by  [Hafizur-Rahman-SD ](https://github.com/Hafizur-Rahman-SD)
