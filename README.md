# Wi-Fi Password Punchline

[![make.fun · u-crisp-walrus-32-wi-fi-password-punchline-sprint-26631078](https://make.fun/badge/u-crisp-walrus-32-wi-fi-password-punchline-sprint-26631078.svg)](https://make.fun/c/u-crisp-walrus-32-wi-fi-password-punchline-sprint-26631078)
[![rank](https://make.fun/badge/u-crisp-walrus-32-wi-fi-password-punchline-sprint-26631078/lixiong8703/wifi-password-punchline/rank.svg)](https://make.fun/c/u-crisp-walrus-32-wi-fi-password-punchline-sprint-26631078/leaderboard)
[![reward](https://make.fun/badge/u-crisp-walrus-32-wi-fi-password-punchline-sprint-26631078/lixiong8703/wifi-password-punchline/reward.svg)](https://make.fun/c/u-crisp-walrus-32-wi-fi-password-punchline-sprint-26631078)

One line. One Wi-Fi password joke.

> My Wi-Fi password is 'incorrect', so the router has never once lied to me about it.

## Why this line

- **The punchline is the password itself.** `incorrect` is both the secret and the only honest answer the router ever gives you when you forget it — the joke needs no setup beyond the password.
- **An unexpected turn in one breath.** You expect a complaint about forgetting a password; instead the router turns out to be the one thing in the house that has never lied.
- **Economical.** Eighty-three characters, a single sentence, no label telling you it is funny. It survives being read aloud to anyone who has ever typed a Wi-Fi password.

## Run

```sh
node main.ts
```

This writes the entry line to `entry.txt` under the output directory
(`MAKEFUN_OUTPUT_DIR`, default `/output`), validates it is a single
non-empty line of 1–140 characters, then reads the file back and
verifies it matches the line exactly. Standard library only, no
dependencies.

## License

MIT — see [LICENSE](LICENSE).
