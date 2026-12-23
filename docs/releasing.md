# Maintainer checklist

## Before going public

1. Review project naming, [branding](../BRANDING.md), asset rights, the [code license](../LICENSE) and Git history for private information. Confirm that the archive tag and both prompt files are present. Obtain explicit owner approval before changing visibility.
2. Check Issues, Discussions and the first [starter tasks](starter-tasks.md). On going public, enable private vulnerability reporting and link the private channel in `SECURITY.md`.
3. Use GitHub-hosted runners and read-only default token permissions. Do not send write tokens or secrets to forks. Require approval for external workflows. Review changes to `.github/`, build scripts, dependencies and SVG as executable code. Do not use `pull_request_target` to run a contributor's branch.
4. Run **Actions → Game** on `main` with the tag empty and publishing unchecked. Verify the `github-pages` artifact contains `index.html`, `assets/` and `licenses/`, and **Publish stable** is skipped. Protect `main` as soon as the plan supports it. For the first setup on an unprotected branch, review [the settings](../.github/main-protection.json) and apply them with `gh api -X PUT repos/AndManGames/tic-tac-boom/branches/main/protection --input .github/main-protection.json`. This replaces existing rules; do not run it over stronger protection. Confirm the required **Verify game** check against a real PR. Add an independent approval once there is a second trusted maintainer. Restrict `v*` tag creation, changes and deletion to release maintainers. Local hooks cannot enforce rules for other clones or GitHub's merge button.
5. Choose **Settings → Pages → GitHub Actions** only when ready to host. Restrict the `github-pages` environment to `main`; enable reviewer approval where available. Pages can be public even when the repo is private. Confirm visibility first. No hosted PR preview or Labs environment is configured.

## Review a PR

Open the **Game** run. **Verify game** tests the proposed merge and uploads `screenshots` if available. A successful PR also gets a `game-preview` archive for seven days. It is not a public URL. Inspect untrusted changes first. To try the downloaded build, extract in an isolated environment and use a static server bound to loopback, e.g. `python -m http.server 8080 --bind 127.0.0.1` inside the extracted folder. Use a disposable browser profile. Never serve a PR on the production origin.

Compare the PR's `simulation.json` diff against the target branch. CI compares the running code to the baseline **in the PR**, so reviewing an updated baseline remains a human responsibility. Require an explanation instead of accepting a regenerated file automatically.

## Publish stable

A PR, push to `main` or tag push alone never triggers deployment. Verify GitHub settings separately; the workflow is not branch protection.

1. Choose a tested commit on `main` containing the release tooling. Update `CHANGELOG.md`, review the diff, run `npm run check`, and note the previous working tag. Create and push a new annotated `vX.Y.Z` tag for the approved commit. Do not reuse a version.
2. **Actions → Game → Run workflow**: choose `main`, enter the exact `release_tag`. Leave **Publish** unchecked to rehearse. The workflow rejects non-version tags and tags outside the selected main history. It rebuilds and tests before packaging `dist/`. Only a public repository, explicit tag and checked **Publish** option together permit deployment. The publish job has Pages permissions but never checks out source or runs npm.
3. Verify the SHA in the run summary before approving the deployment. Open the published URL on desktop and a phone. Check fonts, tutorial, one AI turn, audio on a tap, rematch and local handoff. Add a Play link in the README once the URL is known. Publish release notes crediting contributors.

**Rollback:** repeat step 2 with the previous known-good version. This rebuilds from that tag; it is not a byte-for-byte artifact restore. Verify the site again and open a regression issue. `original-two-prompts` is archival and cannot be deployed through this workflow.

**Other static hosts:** publish only the contents of `dist/`, including `assets/` and `licenses/`, over HTTP(S). Relative paths support subdirectories. Never upload the working tree or `.git/`.
