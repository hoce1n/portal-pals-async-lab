export function renderDialog() {
    const characterDialog = document.createElement("dialog")
    characterDialog.open = true
    characterDialog.className = "w-full max-w-[min(760px,100%-30px)] bg-card text-foreground border border-border p-6.5 shadow-[0_20px_100px_rgba(0,0,0,0.8)] rounded-md fixed inset-0 m-auto backdrop:bg-[#080b10]/80 backdrop:backdrop-blur-sm backdrop:fixed backdrop:inset-0 z-50 max-sm:py-5 max-sm:px-4"
    characterDialog.setAttribute("aria-labelledby", "dialog-name")

    const closeDialog = document.createElement("button")
    closeDialog.className = "text-foreground cursor-pointer z-2 text-[1.8rem] absolute top-2.5 right-3.5"
    closeDialog.type = "button"
    closeDialog.ariaLabel = "Close character details"
    closeDialog.textContent = "×"
    closeDialog.addEventListener("click", () => {
        characterDialog.open = !characterDialog.open
    })

    const dialogContent = document.createElement("div")
    const dialogLayout = document.createElement("div")
    dialogLayout.className = "grid grid-cols-[230px_1fr] pt-2.5 gap-6.25 max-sm:grid-cols-[100px_1fr] max-sm:gap-3.5"

    const dialogImage = document.createElement("img")
    dialogImage.className = "rounded-md"
    dialogImage.src = "https://rickandmortyapi.com/api/character/avatar/1.jpeg"
    dialogImage.alt = ""
    const dialogCopy = document.createElement("div")
    const eyebrow = document.createElement("p")
    eyebrow.className = "mono-label text-muted-foreground mb-3.5"
    eyebrow.textContent = "MULTIVERSE PROFILE"
    const dialogName = document.createElement("h2")
    dialogName.className = "tracking-[-0.05em] text-[1.8rem] max-sm:text-[1.2rem] font-bold mb-1.5"
    dialogName.textContent = "Rick Sanchez"
    const dialogDescription = document.createElement("p")
    dialogDescription.className = "text-[#aeb7c1] text-[0.8rem] mb-5.5 max-sm:text-[0.7rem] max-sm:mb-3.75"
    dialogDescription.textContent = "Alive Human from Earth (C-137)."
    const detailList = document.createElement("div")
    detailList.className = "grid grid-cols-2 gap-3.5 max-sm:gap-2.5"
    const detailItem = document.createElement("div")
    const small = document.createElement("small")
    small.className = "block text-[#86919e] mb-1.25 font-mono text-[.57rem]"
    small.textContent = "LAST SEEN"
    const strong = document.createElement("strong")
    strong.className = "text-[0.83rem] font-medium max-sm:text-[0.72rem]"
    strong.textContent = "Citadel of Ricks"
    detailItem.append(small, strong)
    detailList.append(detailItem);
    const episodeBox = document.createElement("section")
    episodeBox.className = "mt-4.75 max-sm:mt-3 max-sm:pt-2.5 pt-3.75 border-t border-t-border"
    const episodeFiles = document.createElement("h3")
    episodeFiles.className = "text-primary tracking-0.08em text-[.63rem] font-mono"
    episodeFiles.textContent = "EPISODE FILES"
    const episodeList = document.createElement("div")
    episodeList.className = "text-[0.76rem] leading-[1.7] text-[#aeb7c1]"
    episodeList.innerHTML = `
        S01E01 — Pilot
        <br>
        S01E02 — Lawnmower Dog
    `
    episodeBox.append(episodeFiles, episodeList)

    dialogCopy.append(eyebrow, dialogName, dialogDescription, detailList, episodeBox)

    dialogLayout.append(dialogImage, dialogCopy)

    dialogContent.append(dialogLayout)

    characterDialog.append(closeDialog, dialogContent)
    return characterDialog
}