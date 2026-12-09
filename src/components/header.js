export function renderHeader() {
    const header = document.createElement("header")
    header.className = "flex justify-between items-center h-18.5 max-sm:h-15.5 px-[max(calc((100vw-1140px)/2),5.5vw)] max-sm:px-4 border-b border-border" 

    const brandMark = document.createElement("span")
    brandMark.className = "grid place-items-center bg-primary text-background tracking-normal rounded-[50%] text-base size-7.5"
    brandMark.textContent = "P"

    const NAME = "PORTAL PALS"

    const brandNote = document.createElement("span")
    brandNote.className = "ml-1 text-muted-foreground mono-label max-sm:text-[0.55rem]"
    brandNote.textContent = "ASYNC LAB"

    const brand = document.createElement("a")
    brand.className = "flex items-center gap-3.5 max-sm:gap-2 text-[13px] max-sm:text-[0.72rem] font-bold tracking-[.13em]"
    brand.setAttribute("aira-label", "Portal Pals home")
    brand.href = "#"
    brand.append(brandMark, NAME, brandNote)

    const roadmapLink = document.createElement("a")
    roadmapLink.className = "text-muted-foreground mono-label max-sm:text-[0.65rem]"
    roadmapLink.href = "README.md"
    roadmapLink.textContent = "Learning roadmap"

    const arrow = document.createElement("span")
    arrow.className = "text-lime-300 ml-1.5"
    arrow.textContent = "↗"
    roadmapLink.append(arrow)

    header.append(brand, roadmapLink)

    return header
}