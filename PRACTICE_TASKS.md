# Practice Tasks

## Task 1: Homepage update

```bash
git checkout testing
git pull origin testing
git checkout -b feature-homepage-update
```

Change `index.html`, then:

```bash
git status
git diff
git add index.html
git commit -m "Update homepage hero title"
git push origin feature-homepage-update
```

## Task 2: Add about page

Create `about.html` and add navigation link in all pages.

## Task 3: Security report update

Edit `security-report.html` and add a new row for IAM review.

## Task 4: Secret scanning practice

```bash
git check-ignore -v .env
grep -R "PASSWORD\|SECRET\|TOKEN\|API_KEY" . --exclude-dir=.git
```

## Task 5: Merge conflict practice

Developer A edits the homepage heading.
Developer B edits the same homepage heading.
Merge both branches into `testing` and resolve the conflict.
