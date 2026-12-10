# CI and external services

- **SonarQube Cloud**: CI-based analysis with coverage in [check.yml](../../.github/workflows/check.yml) for pull requests and `main`. Needs the `SONAR_TOKEN` secret, and Automatic Analysis has to stay off in the project settings. The analysis scope and the coverage report are set in [sonar-project.properties](../../sonar-project.properties).
- **Kodiak**: Auto-merge bot. This repository has no `.github/.kodiak.toml`, so the organization defaults in `mheob/.github` apply.
- **Renovate**: Dependency updates, config in [renovate.json](../../.github/renovate.json) (`github>mheob/renovate-config`).
