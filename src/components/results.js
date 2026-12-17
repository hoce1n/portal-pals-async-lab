// Full class strings (not built dynamically) so Tailwind can detect them.
const STATUS_DOT = {
    Alive: "bg-primary",
    Dead: "bg-destructive",
    unknown: "bg-[#9ba4ad]",
}

function createCard(character, onSelect) {
    const characterCard = document.createElement("article")
    characterCard.className = "cursor-pointer bg-card border border-border rounded-[9px] transition-[transform_0.18s_border-color_0.18s] overflow-hidden"
    characterCard.tabIndex = 0
    characterCard.role = "button"
    characterCard.ariaLabel = `View details for ${character.name}`

    const cardImageWrap = document.createElement("div")
    cardImageWrap.className = "aspect-square h-auto relative bg-[#252d37] overflow-hidden"
    const cardImage = document.createElement("img")
    cardImage.className = "object-cover h-full transition-transform duration-[0.35s]"
    cardImage.src = character.image
    cardImage.alt = ""
    cardImage.loading = "lazy"

    const statusPill = document.createElement("span")
    statusPill.className = "text-[#e3e6e5] flex items-center gap-1.5 absolute top-2.5 left-2.5 font-mono text-[.58rem] bg-card py-1.25 px-2 rounded-[30px] "
    const statusDot = document.createElement("i")
    statusDot.className = `${STATUS_DOT[character.status] ?? STATUS_DOT.unknown} size-1.75 rounded-full`
    statusPill.append(statusDot, character.status)
    cardImageWrap.append(cardImage, statusPill)

    const cardBody = document.createElement("div")
    cardBody.className = "pt-3 px-3.25 pb-3.5 max-md:p-2.5"
    const cardName = document.createElement("h3")
    cardName.className = "tracking-[-.025em] whitespace-nowrap text-ellipsis mb-1.75 font-base overflow-hidden font-bold max-sm:text-[0.9rem]"
    cardName.textContent = character.name
    const cardSpecies = document.createElement("p")
    cardSpecies.className = "text-muted-foreground mb-3 text-[.72rem] max-sm:text-[0.65rem]"
    cardSpecies.textContent = character.species

    // textContent, not innerHTML: API data must never be parsed as HTML.
    const cardMeta = document.createElement("div")
    cardMeta.className = "text-[#85909c] font-mono text-[.57rem] uppercase tracking-[.04em] border-t-border border-t flex justify-between gap-1.75 pt-2.25 max-sm:text-[0.5rem]"
    const gender = document.createElement("span")
    gender.textContent = character.gender
    const origin = document.createElement("span")
    origin.textContent = character.origin.name
    cardMeta.append(gender, origin)

    cardBody.append(cardName, cardSpecies, cardMeta)
    characterCard.append(cardImageWrap, cardBody)

    characterCard.addEventListener("click", () => onSelect(character))
    characterCard.addEventListener("keydown", event => {
        if (event.key === "Enter" || event.key === " ") {
            event.preventDefault()
            onSelect(character)
        }
    })
    return characterCard
}

export function renderResults({ onSelect, onLoadMore }) {
    const results = document.createElement("section")
    results.className = "pt-11.75 max-sm:pt-9"
    results.setAttribute("aria-labelledby", "result-title")

    const heading = document.createElement("div")
    heading.className = "flex items-end justify-between mb-4.75 max-sm:block"
    const wrapper = document.createElement("div")
    const eyebrow = document.createElement("p")
    eyebrow.className = "mono-label mb-1.75 text-[0.59rem] text-muted-foreground"
    eyebrow.textContent = "THE MULTIVERSE, CURRENTLY"
    const resultsTitle = document.createElement("h2")
    resultsTitle.id = "result-title"
    resultsTitle.className = "tracking-[-0.045em] text-[1.55rem] font-bold"
    resultsTitle.textContent = "Characters "
    const resultCount = document.createElement("span")
    resultCount.className = "text-primary align-middle ml-1.75 text-[.68rem] font-mono"
    resultCount.textContent = "0"
    resultsTitle.appendChild(resultCount)
    wrapper.append(eyebrow, resultsTitle)

    const resultSummary = document.createElement("p")
    resultSummary.className = "mono-label text-muted-foreground tracking-normal mb-1 text-[0.61rem] max-sm:mt-2"
    resultSummary.ariaLive = "polite"
    heading.append(wrapper, resultSummary)

    const statusMessage = document.createElement("div")
    statusMessage.role = "status"
    statusMessage.ariaLive = "polite"
    statusMessage.className = "text-muted-foreground text-[.8rem] mb-4"
    const loader = document.createElement("span")
    loader.ariaHidden = true
    loader.className = "inline-block size-3 mr-2 align-middle rounded-full border-2 border-primary border-t-transparent animate-spin"

    const characterGrid = document.createElement("div")
    characterGrid.className = "grid grid-cols-4 gap-3.5 max-md:grid-cols-3 max-md:gap-2.75 max-sm:grid-cols-2 max-sm:gap-2.25"
    characterGrid.ariaBusy = "false"

    const loadMore = document.createElement("button")
    loadMore.className = "text-primary text-[.75rem] font-sans cursor-pointer border border-[#4b5942] rounded-sm mt-5.75 mx-auto block py-2.75 px-4.25 disabled:opacity-50 disabled:cursor-wait"
    loadMore.type = "button"
    loadMore.textContent = "Load more characters ↓"
    loadMore.hidden = true
    loadMore.addEventListener("click", onLoadMore)

    results.append(heading, statusMessage, characterGrid, loadMore)

    // ---- the API the controller uses to drive this component ----

    function setLoading(isLoading, text = "Opening a portal...") {
        characterGrid.ariaBusy = String(isLoading)
        loadMore.disabled = isLoading
        statusMessage.replaceChildren(...(isLoading ? [loader, text] : []))
    }

    function setMessage(text) {
        statusMessage.replaceChildren(text)
    }

    function setCharacters(characters, { total, hasMore, append = false }) {
        const cards = characters.map(character => createCard(character, onSelect))
        if (append) characterGrid.append(...cards)
        else characterGrid.replaceChildren(...cards)

        resultCount.textContent = characterGrid.children.length
        resultSummary.textContent = `${total} ${total === 1 ? "match" : "matches"} across the multiverse`
        loadMore.hidden = !hasMore
        if (!append && characters.length === 0) setMessage("No characters found in any dimension. Try another search.")
    }

    return { element: results, setLoading, setMessage, setCharacters }
}
