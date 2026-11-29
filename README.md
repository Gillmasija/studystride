# StudyStride

StudyStride is a small, browser-local weekly study planner. It helps a student turn a
goal into specific sessions, tick off completed work, and review time progress.

## Run locally

No installation is required. Open `index.html` in a modern browser, or run the checks:

```sh
npm test
npm run lint
npm run build
```

## Design decisions

- Plain HTML, CSS and JavaScript make the tool fast to load and easy to inspect.
- localStorage keeps a plan private to the current browser and supports a useful
  no-account workflow.
- Session progress uses completed minutes rather than a vague streak score.

## Results

The planner supports adding, completing and removing sessions; a sample week; an
editable weekly goal; progress totals; validation; empty/loading/storage-error states;
narrow-screen layout; and print-friendly review output.

## Limitations

Plans do not sync across devices, are lost if the browser's site data is cleared, and
are not a replacement for calendar reminders. The app has not been audited with screen
readers or tested in every browser.
