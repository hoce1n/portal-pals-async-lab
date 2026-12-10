export function renderControls() {
    const controls = document.createElement("section")
    controls.setAttribute("aria-lebel", "Character search")
    controls.className = "mt-0.25 border border-border bg-[#191f29d9] rounded-xl p-3.75"

    const searchForm = document.createElement("form")
    searchForm.className = "flex items-center gap-3"

    const searchBox = document.createElement("label")
    searchBox.className = "flex items-center min-w-25 h-12 bg-[#10151c] border border-[#37414d] rounded-md flex-1 gap-2.5 px-3.25"
    const searchIcon = document.createElement("span")
    searchIcon.className = "text-primary text-2xl leading-none"
    searchIcon.textContent = "⌕"
    searchIcon.setAttribute("aria-hidden", true)

    const searchInput = document.createElement("input")
    searchInput.className = "flex-1 outline-0 text-[.85rem]"
    searchInput.name = "name"
    searchInput.type = "search"
    searchInput.autocomplete = false
    searchInput.placeholder = "Try “Rick”, “Summer”, “Birdperson”…"

    const kbd = document.createElement("kbd")
    kbd.className = "mono-label"
    kbd.textContent = "ENTER"
    searchBox.append(searchIcon, searchInput, kbd)

    const filterLabel = document.createElement("label")
    filterLabel.className = "mono-label text-muted-foreground ml-1.5"
    filterLabel.textContent = "STATUS"
    filterLabel.htmlFor = "status-filter"

    const statusFilter = document.createElement("select")
    statusFilter.className = "text-[#dde1e5] h-10.75 font-sans bg-[#10151c] border border-[#37414d] rounded-md pr-7.5 pl-2.5 text-[.77rem]"
    statusFilter.id = "status-filter"
    statusFilter.name = "status";

    ["alive", "dead", "unknown"].forEach(element => {
        const option = document.createElement("option")
        option.value = element
        option.textContent = element.charAt(0).toUpperCase() + element.slice(1)
        statusFilter.appendChild(option)
    })

    const searchButton = document.createElement("button")
    searchButton.className = "bg-primary text-background h-10.75 font-semibold text-[.82rem] font-sans rounded-md px-5"
    searchButton.type = "submit"
    searchButton.textContent = " Search "
    const arrow = document.createElement("span")
    arrow.setAttribute("aria-hidden", true)
    arrow.textContent = "→"
    searchButton.appendChild(arrow)

    searchForm.append(searchBox, filterLabel, statusFilter, searchButton)

    const quickRow = document.createElement("div")
    quickRow.className = "flex items-end h-10.5 gap-2"
    const span = document.createElement("span")
    span.className = "mono-label text-[.58rem] text-[#87919f] mr-1.5 my-1.75 ml-0.5"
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
    randomButton.className = "chip text-primary ml-auto border border-[#576343]"
    randomButton.type = "button"
    randomButton.textContent = " ↻ Surprise me "

    quickRow.append(span, wrapper, randomButton)
    controls.append(searchForm, quickRow)
    return controls
}