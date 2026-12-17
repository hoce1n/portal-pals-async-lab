export function renderControls({ onSearch, onRandom }) {
    const controls = document.createElement("section")
    controls.setAttribute("aria-label", "Character search")
    controls.className = "mt-0.25 border border-border bg-[#191f29d9] rounded-xl p-3.75 max-sm:p-2.5"

    const searchForm = document.createElement("form")
    searchForm.className = "flex items-center gap-3 max-md:gap-2 max-sm:grid max-sm:grid-cols-[1fr_auto]"

    const searchBox = document.createElement("label")
    searchBox.className = "flex items-center min-w-25 h-12 bg-[#10151c] border border-[#37414d] rounded-md flex-1 gap-2.5 px-3.25 max-sm:col-[1/-1]"
    const searchIcon = document.createElement("span")
    searchIcon.className = "text-primary text-2xl leading-none"
    searchIcon.textContent = "⌕"
    searchIcon.setAttribute("aria-hidden", true)

    const searchInput = document.createElement("input")
    searchInput.className = "flex-1 outline-0 text-[.85rem]"
    searchInput.name = "name"
    searchInput.type = "search"
    searchInput.autocomplete = "off"
    searchInput.placeholder = "Try “Rick”, “Summer”, “Birdperson”…"

    const kbd = document.createElement("kbd")
    kbd.className = "mono-label"
    kbd.textContent = "ENTER"
    searchBox.append(searchIcon, searchInput, kbd)

    const filterLabel = document.createElement("label")
    filterLabel.className = "mono-label text-muted-foreground ml-1.5 max-md:hidden"
    filterLabel.textContent = "STATUS"
    filterLabel.htmlFor = "status-filter"

    const statusFilter = document.createElement("select")
    statusFilter.className = "text-[#dde1e5] h-10.75 font-sans bg-[#10151c] border border-[#37414d] rounded-md pr-7.5 pl-2.5 text-[.77rem] max-md:max-w-30 max-sm:max-w-none"
    statusFilter.id = "status-filter"
    statusFilter.name = "status";

    const any = document.createElement("option")
    any.value = ""
    any.textContent = "Any status"
    statusFilter.append(any);


    ["alive", "dead", "unknown"].forEach(element => {
        const option = document.createElement("option")
        option.value = element
        option.textContent = element.charAt(0).toUpperCase() + element.slice(1)
        statusFilter.appendChild(option)
    })

    const searchButton = document.createElement("button")
    searchButton.className = "bg-primary text-background h-10.75 font-semibold text-[.82rem] font-sans rounded-md px-5 px-3.25 max-sm:w-full"
    searchButton.type = "submit"
    searchButton.textContent = " Search "
    const arrow = document.createElement("span")
    arrow.setAttribute("aria-hidden", true)
    arrow.textContent = "→"
    searchButton.appendChild(arrow)

    searchForm.append(searchBox, filterLabel, statusFilter, searchButton)

    const quickRow = document.createElement("div")
    quickRow.className = "flex items-end h-10.5 gap-2 max-md:gap-1.5 max-sm:h-auto max-sm:flex-wrap max-sm:items-center max-sm:pt-3"
    const span = document.createElement("span")
    span.className = "mono-label text-[.58rem] text-[#87919f] mr-1.5 my-1.75 ml-0.5 max-md:hidden max-sm:block max-sm:m-0 max-sm:mr-0.5"
    span.textContent = "JUMP QUICK";

    const wrapper = document.createElement("div");
    ["Rick", "Morty", "Summer", "Pickle Rick"].forEach(element => {
        const button = document.createElement("button")
        button.className = "chip ml-2"
        button.type = "button"
        button.setAttribute("data-query", element)
        button.textContent = element
        wrapper.append(button)
    })
    const randomButton = document.createElement("button")
    randomButton.className = "chip text-primary ml-auto max-sm:ml-0 border border-[#576343]"
    randomButton.type = "button"
    randomButton.textContent = " ↻ Surprise me "

    quickRow.append(span, wrapper, randomButton)
    controls.append(searchForm, quickRow)

    const search = () => onSearch({ name: searchInput.value, status: statusFilter.value })

    searchForm.addEventListener("submit", event => {
        event.preventDefault()
        search()
    })
    statusFilter.addEventListener("change", search)

    wrapper.addEventListener("click", event => {
        const chip = event.target.closest("[data-query]")
        if (!chip) return
        searchInput.value = chip.dataset.query
        search()
    })

    randomButton.addEventListener("click", onRandom)
    return controls
}
