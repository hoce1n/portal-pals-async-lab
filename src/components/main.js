import { renderHero } from "./hero.js";
import { renderResults } from "./results.js";
import { renderControls } from "./controls.js";
import { renderFooter } from "./footer.js";
import { fetchCharacters, fetchCharacter } from "../api.js";

export function renderMain({ openDialog }) {
  const shell = document.createElement("main");
  shell.className =
    "max-w-285 mx-auto pt-15 max-sm:pt-8.5 max-md:pt-10.75 px-7 max-sm:px-3.5 max-md:px-5 max-md:pb-5.5 max-sm:pb-5 pb-6.5";

  // ---- state lives here, in the one place that talks to the API ----
  let query = { name: "", status: "" };
  let page = 1;
  let totalCount = 826; // replaced by the real count after the first response
  let controller = null;

  const results = renderResults({ onSelect: openDialog, onLoadMore: loadMore });
  const controls = renderControls({ onSearch: search, onRandom: surprise });

  // Starts a new request and cancels whichever one was still running.
  function newSignal() {
    controller?.abort();
    controller = new AbortController();
    return controller.signal;
  }

  async function search(nextQuery) {
    query = nextQuery;
    page = 1;
    const signal = newSignal();
    results.setLoading(true);
    try {
      const data = await fetchCharacters({ ...query, page }, { signal });
      results.setLoading(false);
      results.setCharacters(data.results, {
        total: data.info.count,
        hasMore: Boolean(data.info.next),
      });
      if (!query.name && !query.status) totalCount = data.info.count;
    } catch (err) {
      // Aborted = a newer request took over and owns the UI now.
      if (err.name === "AbortError") return;
      results.setLoading(false);
      results.setMessage("The portal collapsed. Check your connection and try again.");
    }
  }

  async function loadMore() {
    const signal = newSignal();
    results.setLoading(true, "Pulling more characters through...");
    try {
      const data = await fetchCharacters({ ...query, page: page + 1 }, { signal });
      page += 1;
      results.setLoading(false);
      results.setCharacters(data.results, {
        total: data.info.count,
        hasMore: Boolean(data.info.next),
        append: true,
      });
    } catch (err) {
      if (err.name === "AbortError") return;
      results.setLoading(false);
      results.setMessage("Couldn't load more characters. Try again.");
    }
  }

  async function surprise() {
    const signal = newSignal();
    const id = Math.ceil(Math.random() * totalCount);
    results.setLoading(true, "Scanning random dimensions...");
    try {
      const character = await fetchCharacter(id, { signal });
      results.setLoading(false);
      openDialog(character);
    } catch (err) {
      if (err.name === "AbortError") return;
      results.setLoading(false);
      results.setMessage("The portal collapsed. Check your connection and try again.");
    }
  }

  shell.append(renderHero(), controls, results.element, renderFooter());

  search(query); // first page on load
  return shell;
}