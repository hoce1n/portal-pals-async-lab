# Portal Pals — Async JavaScript Lab

A small vanilla-JavaScript app for practicing asynchronous code while exploring the Rick and Morty multiverse. Search for characters, filter by status, load another page, open a character profile, and fetch episode titles. It uses the public [Rick and Morty API](https://rickandmortyapi.com/) and needs no API key or build step.

## Run it

Open `index.html` in a browser. If your browser blocks local-file requests, start a simple local server from this directory:

```bash
python3 -m http.server 8000
```

Then visit <http://localhost:8000>.

## What the starter demonstrates

- `fetch()` and `async`/`await` for API requests.
- Checking `response.ok` and handling API, network, and no-results cases.
- Search query parameters and API pagination.
- `AbortController` to cancel an older search when a new one starts.
- `Promise.all()` to request independent episode records concurrently.
- UI feedback for loading, errors, result counts, and empty searches.

## Your implementation roadmap

Work through one stage at a time. Commit after each stage so you can compare your solution with the starter.

### 1. Trace the first request

Start in `app.js` at `loadCharacters()`. Follow the URL into `fetch()`, inspect the response, and trace how each result becomes a card. Add `console.log()` calls, then remove them when the flow makes sense.

**Practice:** Explain what `await response.json()` returns and why the browser needs two awaits here.

### 2. Add a debounced live search

Make name searches run as the user types instead of only after form submission. Debounce input by about 300 ms so one pause triggers one request. Keep the status filter in the request.

**Practice:** Use `setTimeout()` and `clearTimeout()`. Check that an older, slower response never replaces newer search results.

### 3. Add a species filter

Add a species dropdown or text field. Include its value in `URLSearchParams` and reset pagination when filters change.

**Practice:** Build URLs from optional parameters without adding empty query values.

### 4. Make request states clearer

Show skeleton cards while loading. Give network errors a retry action. Keep a useful empty state for a valid search with no matches.

**Practice:** Decide which code belongs in `try`, `catch`, and `finally`. Test offline mode in browser developer tools.

### 5. Explore concurrency

Add a “Compare two random characters” button. Fetch two character records concurrently with `Promise.all()` and render them side by side. Then try `Promise.allSettled()` so one failed request does not hide the successful result.

**Practice:** Compare fail-fast behavior with partial-success behavior.

### 6. Add cancellation to detail requests

The search already uses `AbortController`. Add a controller to episode loading and abort it when the dialog closes or a different character opens. Consider whether all five episode titles need to load before showing any of them.

**Practice:** Handle `AbortError` separately from real failures.

### 7. Add a small cache

Cache character and episode responses in a `Map`. Reuse them when the user revisits a profile. Add a “clear cache” control so you can test both paths.

**Practice:** Decide whether to cache parsed JSON or the `Response`, and explain the trade-off.

### 8. Add request timing

Measure request duration with `performance.now()`. Show how long a search took and compare sequential episode requests against the current concurrent requests.

**Practice:** Keep measurements local and test across several requests; one run can be misleading.

### 9. Refactor and verify

Split fetching, rendering, and event wiring into small modules if you want to add a build step. Before that, keep the app runnable without dependencies. Test successful searches, no results, API failure, pagination, keyboard interaction, and narrow screens.

**Practice:** Write down the expected UI state for each request outcome before adding more code.

## API notes

The API's character endpoint supports `name`, `status`, and page filters. A character response includes episode URLs, which this app fetches for the profile dialog. API behavior and availability are controlled by the API provider.
