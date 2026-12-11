export function renderFooter() {
    const footer = document.createElement("footer")
    footer.className = "mono-label text-[#7f8995] border-t border-t-[#ffffff16] flex justify-between text-[.57rem] pt-4.75 mt-14.25"
    footer.innerHTML = `
        <span>Built for curious minds & async practice.</span>
        <span>
            DATA FROM
            <a 
                href="https://rickandmortyapi.com/" 
                target="_blank"
                rel="noreferrer"
                class="text-[#b8c2cd] cursor-pointer"
            >
                THE RICK AND MORTY API
            </a>
        </span>
    `
    return footer
}