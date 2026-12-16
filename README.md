# BotSteven

A dependency-free seven-task challenge hosted on GitHub Pages. Run locally with `python -m http.server` and open localhost; answer checking requires HTTPS or localhost.

The active round checks each answer independently. Answers are case-insensitive, and whitespace around commas is ignored. Task 7 accepts any one of the five configured single-player answers. Completion is stored in this browser’s local storage.

The first round’s hashed checks are archived in `archive/round-1-app.js` and Git history. The new round uses a separate storage key, leaving earlier saved completion data intact.

Answers are stored as SHA-256 digests, not plaintext. Hashes obscure answers but do not protect them from guessing; secure answer checking requires a server.
