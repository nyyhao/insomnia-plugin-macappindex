# insomnia-plugin-macappindex

Insomnia plugin for looking up native macOS software, Apple Silicon compatibility notes, and open-source alternatives on [Mac App Index](https://macappindex.com).

## Features

- **Template Tag (`{% macappindex %}`)**: Build direct URLs for catalog search (`/apps?q=...`), individual app pages (`/apps/[slug]`), alternatives (`/apps/[slug]/alternatives`), and category hubs (`/categories/[slug]`).
- **Request Action (`Search Mac App Index`)**: Prompt for any Mac app name or keyword inside an Insomnia workspace and generate a ready-to-open Mac App Index search URL.

## Installation

1. Open **Insomnia** and go to **Preferences -> Plugins**.
2. Enter `insomnia-plugin-macappindex` and click **Install Plugin**.

Or install via npm:

```bash
npm install insomnia-plugin-macappindex
```

## Usage

In any Insomnia URL field, header, or request body, press `Ctrl + Space` and choose **Mac App Index URL**:

- Search mode with `raycast` produces `https://macappindex.com/apps?q=raycast`
- Alternatives mode with `raycast` produces `https://macappindex.com/apps/raycast/alternatives`
- App mode with `rectangle` produces `https://macappindex.com/apps/rectangle`

## Related Resources

- [Mac App Index Directory](https://macappindex.com)
- [GatekeeperWatch for macOS](https://macappindex.com/gatekeeper-watch)
- [Mac App Index Blog & Benchmarks](https://macappindex.com/blog)

## License

MIT
