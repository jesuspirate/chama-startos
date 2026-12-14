# Security Policy

This policy covers the Chama StartOS package: the code in this repository, any patches it
carries, and how it configures and runs Chama. A vulnerability in Chama itself belongs
with its upstream project; follow [Chama's security policy](https://github.com/jesuspirate/chama/blob/main/SECURITY.md).

## Reporting a vulnerability

Report vulnerabilities privately, never in a public issue, pull request or discussion:

- Email: [getchama@proton.me](mailto:getchama@proton.me)
- OpenPGP key: fingerprint `0CCF412F47859431BDB2C1F1489728C34DF7C33D`, public key at [`chama-release-pgp-key.asc`](https://github.com/jesuspirate/chama/releases/latest/download/chama-release-pgp-key.asc)
- GitHub private vulnerability reporting (on the maintainer's upstream repository): https://github.com/jesuspirate/chama/security/advisories/new

Include:

- The package version exactly as StartOS shows it, such as `6.4.34:0`.
- What an attacker gains, and what access they need to start.
- Steps to reproduce, ideally from a fresh install.
- Whether you want credit in the release notes, and the name to use.
