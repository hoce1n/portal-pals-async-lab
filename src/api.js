const BASE_URL = "https://rickandmortyapi.com/api"


// Shape the UI expects when nothing matches. The API answers 404 for
// "no matches", which is a normal outcome for a search, not a failure.
const EMPTY_PAGE = { 
    info: { 
        count: 0, 
        pages: 0, 
        next: null, 
        prev: null 
    }, 
    results: [] 
}

// Shared by every request: fetch only rejects on network failure,
// so HTTP errors (500, 429...) must be turned into exceptions by hand.
async function getJSON(url, { signal } = {}) {
    const res = await fetch(url, { signal })
    if (!res.ok) throw new Error(`Request failed (${res.status})`)
    return res.json()
}

export async function fetchCharacters({ name, status, page = 1 } = {}, { signal } = {}) {
    const params = new URLSearchParams()
    if (name?.trim()) params.set("name", name.trim())
    if (status) params.set("status", status)
    if (page > 1) params.set("page", page)

    const res = await fetch(`${BASE_URL}/character?${params}`, { signal })
    if (res.status === 404) return EMPTY_PAGE
    if (!res.ok) throw new Error(`Request failed (${res.status})`)
    return res.json()
}

export function fetchCharacter(id, { signal } = {}) {
    return getJSON(`${BASE_URL}/character/${id}`, { signal })
}

// A character stores its episodes as URLs ending in the episode id.
// The API accepts a comma-separated list of ids: one request, not dozens.
export async function fetchEpisodes(episodeUrls, { signal } = {}) {
    if (episodeUrls.length === 0) return []
    const ids = episodeUrls.map(url => url.split("/").pop())
    const data = await getJSON(`${BASE_URL}/episode/${ids.join(",")}`, { signal })
    // With a single id the API returns an object instead of an array.
    return [].concat(data)
}
