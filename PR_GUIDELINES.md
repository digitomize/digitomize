# Pull Request Guidelines

:+1::tada: **Thanks for taking the time to contribute to Digitomize!** :tada::+1:  
To ensure a smooth and fair contribution process, please follow these pull request (PR) guidelines.

---

## 📑 Table of Contents

- [Pull Requests and Issues](#pull-requests-and-issues)
- [Linting and Formatting](#linting-and-formatting)
- [Testing](#testing)
- [Pull Request Processing](#pull-request-processing)
  - [Only Submit PRs Against `main` Branch](#only-submit-prs-against-main-branch)

---

## ✅ Pull Requests and Issues

1. **Only submit PRs for assigned issues.** Do not start working on or submit a PR for any issue unless it has been assigned to you.
2. All PRs **must be based on [open issues](https://github.com/digitomize/digitomize/issues)**.
3. **Link your PR to an issue** so it auto-closes when merged.  
   → [GitHub Docs: Linking PRs to Issues](https://docs.github.com/en/github/managing-your-work-on-github/linking-a-pull-request-to-an-issue)

---

## 🧹 Linting and Formatting

To maintain consistency across the codebase, please ensure your code is properly linted and formatted.

Run the following scripts before submitting your PR:

```bash
npm run lint:fix
npm run format:fix
```

You can also check without fixing:

```bash
npm run lint:check
npm run format:check
```

> ℹ️ Our CI runs these checks. PRs that fail linting or formatting **will be rejected**.

---

## 🧪 Testing

- Ensure **your code works locally** before pushing.
- Run any relevant unit or integration tests.
- If you're introducing new functionality, add tests where applicable.

---

## 🔄 Pull Request Processing

### Only Submit PRs Against `main` Branch

1. **Only submit PRs against the `main` branch.** PRs against other branches (e.g., `develop`) will be closed.
2. We **do not accept draft PRs.** Submit only when your work is complete and ready for review.
3. **Do not remove assigned reviewers.** Reviewers are assigned for code quality control and must remain attached to the PR.
4. Each contributor may submit a **maximum of two active PRs** at a time.
5. Check that **all tests pass** before opening your PR.
6. **Low-quality PRs** or those that may **break the application** will be closed.
7. Use the **PR template** and provide:
   - Clear title and description
   - Related issue number
   - Screenshots or videos showing before/after (if applicable)
8. If you've borrowed code from another source, **disclose it**. It’s okay to do so, but transparency is required.
9. **No WIP (Work In Progress) PRs**. Only complete and working PRs will be reviewed.
10. **Don’t `@mention` maintainers or contributors.** We’ll get to your PR as soon as possible.
11. **Do not force push.** Use additional commits instead of rebasing or overwriting history.
12. Keep PRs **small, focused, and easy to review**.
13. If your PR has **merge conflicts**, resolve them and retest your changes before resubmitting.
14. PRs must be **atomic** – address only one issue or feature per PR.
15. If you're **unresponsive for more than 48 hours** after feedback, the issue may be reassigned based on its priority.

---

Thank you for helping improve **Digitomize**. Following these guidelines helps us keep the project healthy, efficient, and welcoming for everyone!
