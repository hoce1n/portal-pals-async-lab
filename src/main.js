const API = "https://rickandmortyapi.com/api";
const grid = document.querySelector("#character-grid");
const statusMessage = document.querySelector("#status-message");
const statusText = statusMessage.querySelector("span:last-child");
const form = document.querySelector("#search-form");
const searchInput = document.querySelector("#search-input");
const statusFilter = document.querySelector("#status-filter");
const loadMoreButton = document.querySelector("#load-more");
const resultCount = document.querySelector("#result-count");
const resultSummary = document.querySelector("#result-summary");
const dialog = document.querySelector("#character-dialog");
const dialogContent = document.querySelector("#dialog-content");

const API_TIMEOUT_MS = 15000;
let nextPageUrl = null;
let currentController = null;

function setLoading(message) {
  statusText.textContent = message;
  statusMessage.hidden = false;
  grid.setAttribute("aria-busy", "true");
}

function finishLoading() {
  statusMessage.hidden = true;
  grid.setAttribute("aria-busy", "false");
}

function statusClass(status) {
  return `status-${status.toLowerCase()}`;
}

function createCharacterCard(character) {
  const card = document.createElement("article");
  card.className = "character-card";
  card.tabIndex = 0;
  card.setAttribute("role", "button");
  card.setAttribute("aria-label", `View ${character.name}`);
  card.innerHTML = `
    <div class="card-image-wrap">
      <img class="card-image" src="${character.image}" alt="${character.name}" loading="lazy">
      <span class="status-pill ${statusClass(character.status)}"><i class="status-dot"></i>${character.status}</span>
    </div>
    <div class="card-body">
      <h3 class="card-name">${escapeHTML(character.name)}</h3>
      <p class="card-species">${escapeHTML(character.species)}${character.type ? ` · ${escapeHTML(character.type)}` : ""}</p>
      <div class="card-meta"><span>${escapeHTML(character.gender)}</span><span>${escapeHTML(character.origin.name)}</span></div>
    </div>`;
  card.addEventListener("click", () => openCharacter(character));
  card.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      openCharacter(character);
    }
  });
  return card;
}

function escapeHTML(value = "") {
  return String(value).replace(
    /[&<>"']/g,
    (character) =>
      ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;",
      })[character],
  );
}

async function loadCharacters(url, { append = false } = {}) {
  currentController?.abort();
  const controller = new AbortController();
  currentController = controller;
  if (!append) {
    grid.replaceChildren();
    resultCount.textContent = "";
    setLoading("Opening a portal…");
    resultSummary.textContent = "Waiting for a signal…";
  } else {
    loadMoreButton.disabled = true;
    loadMoreButton.textContent = "Loading…";
  }

  try {
    const requestSignal = AbortSignal.any([
      controller.signal,
      AbortSignal.timeout(API_TIMEOUT_MS),
    ]);
    const response = await fetch(url, { signal: requestSignal });
    if (!response.ok) {
      if (response.status === 404) {
        showEmptyState(
          "No characters found",
          "Try a different name or status filter.",
        );
        nextPageUrl = null;
        resultSummary.textContent = "No matching signals.";
        return;
      }
      throw new Error(
        `The API returned ${response.status}. Try again in a moment.`,
      );
    }
    const data = await response.json();
    if (controller.signal.aborted) return;

    const cards = data.results.map(createCharacterCard);
    grid.append(...cards);
    nextPageUrl = data.info.next;
    resultCount.textContent = `${grid.children.length}`;
    resultSummary.textContent = `${data.info.count} matches across the multiverse`;
    loadMoreButton.hidden = !nextPageUrl;
  } catch (error) {
    if (controller.signal.aborted) return;
    const message =
      error.name === "TimeoutError"
        ? "The API took too long to respond. Check your connection and try again."
        : error.message || "Could not reach the API. Check your connection and try again.";
    if (!append) showError(message);
    else resultSummary.textContent = message;
  } finally {
    if (currentController === controller) {
      finishLoading();
      loadMoreButton.disabled = false;
      loadMoreButton.textContent = "Load more characters ↓";
    }
  }
}

function showEmptyState(title, message) {
  finishLoading();
  grid.innerHTML = `<div class="empty-state"><strong>${escapeHTML(title)}</strong>${escapeHTML(message)}</div>`;
  loadMoreButton.hidden = true;
  resultCount.textContent = "0";
}

function showError(message) {
  finishLoading();
  grid.innerHTML = `<div class="empty-state"><strong>Portal connection failed</strong>${escapeHTML(message)}<br><br><button class="chip" id="retry-button" type="button">Try again</button></div>`;
  document
    .querySelector("#retry-button")
    ?.addEventListener("click", searchCharacters);
  resultSummary.textContent = "Connection interrupted.";
}

function searchCharacters(event) {
  event?.preventDefault();
  const params = new URLSearchParams();
  const name = searchInput.value.trim();
  const status = statusFilter.value;
  if (name) params.set("name", name);
  if (status) params.set("status", status);
  const query = params.toString();
  loadCharacters(`${API}/character/${query ? `?${query}` : ""}`);
}

async function openCharacter(character) {
  dialogContent.innerHTML = `
    <div class="dialog-layout">
      <img class="dialog-image" src="${character.image}" alt="${escapeHTML(character.name)}">
      <div class="dialog-copy">
        <p class="eyebrow">MULTIVERSE PROFILE</p>
        <h2 id="dialog-name">${escapeHTML(character.name)}</h2>
        <p class="dialog-description">${escapeHTML(character.status)} ${escapeHTML(character.species)} from ${escapeHTML(character.origin.name)}.</p>
        <div class="detail-list">
          <div class="detail-item"><small>LAST SEEN</small><strong>${escapeHTML(character.location.name)}</strong></div>
          <div class="detail-item"><small>GENDER</small><strong>${escapeHTML(character.gender)}</strong></div>
          <div class="detail-item"><small>SPECIES</small><strong>${escapeHTML(character.species)}</strong></div>
          <div class="detail-item"><small>EPISODES</small><strong>${character.episode.length}</strong></div>
        </div>
        <section class="episode-box"><h3>EPISODE FILES</h3><div class="episode-loading">Fetching episode titles…</div></section>
      </div>
    </div>`;
  dialog.showModal();
  await loadEpisodeTitles(character.episode.slice(0, 5));
}

async function loadEpisodeTitles(urls) {
  const output = dialogContent.querySelector(".episode-box");
  try {
    // Promise.all runs these independent episode requests together.
    const episodes = await Promise.all(
      urls.map(async (url) => {
        const response = await fetch(url);
        if (!response.ok) throw new Error("Could not load episode titles.");
        return response.json();
      }),
    );
    if (!dialog.open || !output) return;
    const list = episodes
      .map(
        (episode) =>
          `${escapeHTML(episode.episode)} — ${escapeHTML(episode.name)}`,
      )
      .join("<br>");
    output.innerHTML = `<h3>EPISODE FILES</h3><div class="episode-list">${list || "No episode data."}</div>`;
  } catch {
    if (dialog.open && output)
      output.innerHTML =
        '<h3>EPISODE FILES</h3><p class="episode-list">Episode titles could not load. The character profile is still available.</p>';
  }
}

async function surpriseMe() {
  const button = document.querySelector("#random-button");
  button.disabled = true;
  const oldLabel = button.textContent;
  button.textContent = "Finding a portal…";
  try {
    const totalResponse = await fetch(`${API}/character`);
    if (!totalResponse.ok)
      throw new Error("Could not find a character right now.");
    const { info } = await totalResponse.json();
    const randomId = Math.floor(Math.random() * info.count) + 1;
    const characterResponse = await fetch(`${API}/character/${randomId}`);
    if (!characterResponse.ok)
      throw new Error("Could not find a character right now.");
    const character = await characterResponse.json();
    await openCharacter(character);
  } catch (error) {
    resultSummary.textContent = error.message;
  } finally {
    button.disabled = false;
    button.textContent = oldLabel;
  }
}

form.addEventListener("submit", searchCharacters);
loadMoreButton.addEventListener("click", () => {
  if (nextPageUrl) loadCharacters(nextPageUrl, { append: true });
});
document.querySelectorAll(".chip[data-query]").forEach((button) => {
  button.addEventListener("click", () => {
    searchInput.value = button.dataset.query;
    searchCharacters();
  });
});
document.querySelector("#random-button").addEventListener("click", surpriseMe);
document
  .querySelector("#close-dialog")
  .addEventListener("click", () => dialog.close());
dialog.addEventListener("click", (event) => {
  if (event.target === dialog) dialog.close();
});

loadCharacters(`${API}/character`);
