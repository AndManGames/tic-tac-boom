# Reporting security issues

Do not put a suspected vulnerability, private data or a working exploit in a public issue or PR. Use [Security → Report a vulnerability](https://github.com/AndManGames/tic-tac-boom/security/advisories/new) on the official GitHub repository to send a private report. If you cannot access that form, ask the maintainer for a private channel without disclosing details.

Include the affected revision or release, browser, impact and minimal steps using only your own local installation. Remove personal data and credentials. The maintainer will coordinate a fix and disclosure with you. The latest stable release is the primary target for fixes.

Treat PR builds as untrusted code. Do not run them with access to secrets, deploy them on the production origin or open them in a browser profile containing sensitive sessions.
