# Verification

## Local checks

- `npm test`: 4 passing unit tests.
- `npm run lint`: static source formatting scan passes.
- `npm run build`: produces the three-page `dist/` site.

## Manual checks to repeat in a browser

1. Add a session, reload, and confirm it remains.
2. Mark a session complete and confirm the review total changes.
3. Add invalid minutes and confirm the validation message appears.
4. Load the sample week, remove one item, and print the review page.

## Known limits

Storage is browser-local and may be unavailable in private/restricted browser modes.
