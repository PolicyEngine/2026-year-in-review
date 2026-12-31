# PolicyEngine in 2026

The story of the year at [policyengine.org/us/2026-year-in-review](https://policyengine.org/us/2026-year-in-review). `/states` under it shows what the US model calculates in each state, [policyengine.org/uk/2026-year-in-review](https://policyengine.org/uk/2026-year-in-review) shows what the UK model calculates, and `/who` under each country lists who used and cited its model.

- `src/content/pages.json` holds each page's text and what it shows for each state.
- `src/content/users.json` holds the lists of who used and cited PolicyEngine, which the tests compare with the text.

```bash
bun install
bun run dev    # http://localhost:3000/2026-year-in-review/us
bun run test
bun run build
```

The website, [policyengine-app-v2](https://github.com/PolicyEngine/policyengine-app-v2), serves the pages through its zone routes.
