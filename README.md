# SecureOps Practice Site

A small static website for practicing GitHub, DevSecOps, and cloud security workflow.

## Run locally

Open `index.html` in your browser.

Or use:

```bash
python3 -m http.server 8000
```

Then open:

```text
http://localhost:8000
```

## Basic Git practice

```bash
git init
git status
git add .
git commit -m "Initial secureops practice website"
```

## Create branches

```bash
git checkout -b testing
git checkout -b feature-update-homepage
```

## After changing files

```bash
git status
git diff
git add .
git commit -m "Update homepage content"
git push origin feature-update-homepage
```

## DevSecOps checks

```bash
git check-ignore -v .env
grep -R "PASSWORD\|SECRET\|TOKEN\|API_KEY" . --exclude-dir=.git
```

## Practice tasks

1. Change the homepage heading.
2. Add one new service card.
3. Change the website color.
4. Add a new page called `about.html`.
5. Add a fake security finding in `security-report.html`.
6. Create a feature branch for each task.
7. Commit and push each task separately.
8. Create a PR from feature branch to testing.
9. Review changed files before merge.

## Security rule

Never commit real `.env`, passwords, API keys, private keys, database dumps, or cloud credentials.
