# BotSteven

A small, dependency-free seven-task challenge built for GitHub Pages. Open it through a local web server (for example `python -m http.server`) or deploy the repository as a static site. Answer checking uses Web Crypto, which requires a secure context such as localhost or HTTPS.

Edit the `title` and `hint` fields in `app.js` to add the actual questions. Tasks 4 and 5 accept finite numbers strictly greater than 10 and 5. Other answers are case-insensitive, with surrounding whitespace ignored. Task 7 treats its HTML tags as literal characters. Completion is stored in this browser's local storage; clearing browser data or switching browsers/devices resets it.

Fixed answers are stored as salted SHA-256 digests, not plaintext. This only obscures answers: a determined visitor can guess and hash candidates, and short answers are especially easy to recover. A static site cannot securely hide answers from a visitor; real secrecy requires server-side checking.

To publish later, push this repository to GitHub and enable GitHub Pages for the branch and repository root. All assets use relative paths.
