# DevSecOps Security Checklist

Use this before every commit or pull request.

## Git checks

- [ ] Run `git status`
- [ ] Run `git diff`
- [ ] Confirm no `.env` file is tracked
- [ ] Confirm no database dump is tracked
- [ ] Confirm no private key is tracked

## Secret checks

Run:

```bash
grep -R "PASSWORD\|SECRET\|TOKEN\|API_KEY" . --exclude-dir=.git
```

Check for:

- [ ] DB_PASSWORD
- [ ] API_KEY
- [ ] SECRET
- [ ] TOKEN
- [ ] PRIVATE_KEY
- [ ] AWS_ACCESS_KEY
- [ ] GOOGLE_APPLICATION_CREDENTIALS
- [ ] OCI_CONFIG

## Pull request review

- [ ] Feature branch was created from latest `testing`
- [ ] No direct push to `main`
- [ ] No direct push to `testing`
- [ ] Files changed are expected
- [ ] No secrets are present
- [ ] No debug setting is enabled for production
- [ ] No risky command is added
- [ ] PR is approved before merge
