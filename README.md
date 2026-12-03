# Random Password Generator

A small web app that generates strong random passwords in the browser. It uses
the Web Crypto API (`crypto.getRandomValues`) for secure randomness, and
nothing is sent over the network or stored.

## Features

- Generates passwords from lowercase letters, uppercase letters, numbers and symbols.
- Choose the length (8–64 characters, default 12) and which character types to include.
- Every generated password contains at least one character from each selected type.
- Cryptographically secure randomness with unbiased selection (rejection sampling)
  and a secure Fisher–Yates shuffle, instead of `Math.random()`.
- One-click copy to clipboard (Clipboard API with a fallback for older browsers).
- Keyboard and screen-reader friendly: labelled controls, an accessible copy
  button, `aria-live` status messages, visible focus outlines.
- Responsive layout for phones, tablets and desktops.

## Tech used

- HTML5
- CSS3 (custom properties, flexbox, grid) – no external CSS framework
- JavaScript (ES2020+) with the Web Crypto and Clipboard APIs

## Project structure

```
random-Password-Generator/
├── index.html   # Page markup
├── style.css    # Styles
└── index.js     # Password generation and copy logic
```

## How to run

Open `index.html` in a modern browser, or serve the folder locally:

```bash
npx serve .
```

## Known limitations

- The copy button may be blocked by some browsers when the page is opened
  directly from disk; if so, select the password and copy it manually, or run
  it with `npx serve .`.
- There is no option to exclude look-alike characters (e.g. `l`, `1`, `O`, `0`).
- The symbol set is fixed; some websites reject certain symbols.

## Next steps

- Add a password-strength / entropy indicator.
- Add an option to exclude ambiguous characters.
- Remember the chosen options in `localStorage`.
