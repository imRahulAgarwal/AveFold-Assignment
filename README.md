# Rahul Agarwal — Profile Card

Tested on 18 Dec 2026 in Chrome: desktop, 375px and 320px, both themes, keyboard only.

A responsive, offline-ready personal profile card built with plain HTML, CSS, and JavaScript. It includes a persistent light/dark theme, profile links, copy-email action, and downloadable vCard contact.

## Open it

Double-click `index.html` to open the page in your browser. No server, installation, build step, CDN, or network connection is needed.

## Features

- Mobile-first card layout with a CSS initials avatar.
- Light and dark themes that follow the system setting on first visit and remember a manual choice when browser storage is available.
- Profile links open in a new tab.
- Copy email with a clipboard fallback and accessible toast feedback.
- Save contact downloads a vCard 3.0 file named `rahul-agarwal.vcf`.
- Keyboard-visible focus styles and reduced-motion support.

## Manual test checklist

- [x] Click the sun/moon button and confirm the theme and icon change.
- [x] Reload after choosing a theme and confirm the selected theme is restored.
- [x] Clear the saved theme, set the browser or OS color preference, and confirm the first visit follows it.
- [x] Click **Copy email** and confirm the email is copied and “Email copied” appears briefly.
- [x] Click **Save contact** and confirm `rahul-agarwal.vcf` downloads with Rahul's name, role, email, and portfolio URL.
- [x] In Chrome DevTools, check responsive view at 375px and 320px and confirm there is no horizontal scrolling.
- [x] Use only the keyboard: Tab through links and buttons, activate controls with Enter and Space, and confirm focus is visible.
