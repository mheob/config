# CI and external services

- **SonarQube Cloud**: CI-based analysis with coverage in [check.yml](../../.github/workflows/check.yml) for pull requests and `main`. Needs the `SONAR_TOKEN` secret, and Automatic Analysis has to stay off in the project settings. The analysis scope and the coverage report are set in [sonar-project.properties](../../sonar-project.properties).
- **Kodiak**: Auto-merge bot. This repository has no `.github/.kodiak.toml`, so the organization defaults in `mheob/.github` apply.
- **Renovate**: Dependency updates, config in [renovate.json](../../.github/renovate.json) (`github>mheob/renovate-config`). Version updates only; it raises no security fixes.
- **Dependabot**: Owns security fixes and does nothing else, config in [dependabot.yml](../../.github/dependabot.yml). `open-pull-requests-limit: 0` keeps its version updates off, and its pull requests carry the same labels as Renovate's, `deps 📦` and `bot 🤖`.
- **Releases**: [release.yml](../../.github/workflows/release.yml) opens the release pull request, pushes the tags and creates the GitHub releases with an installation token of the GitHub App `mheob-helper` (variable `BOT_CLIENT_ID`, secret `BOT_PRIVATE_KEY`), never with a personal access token. npm publishing uses OIDC.
