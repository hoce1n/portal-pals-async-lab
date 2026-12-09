export function renderMain() {
    const shell = document.createElement("main")
    shell.className = "max-w-285 mx-auto pt-15 max-sm:pt-8.5 max-md:pt-10.75 px-7 max-sm:px-3.5 max-md:px-5 max-md:pb-5.5 max-sm:pb-5 pb-6.5"

    const hero = document.createElement('section')
    hero.className = "relative flex justify-between items-start min-h-63.5 max-sm:h-56 max-md:h-61.25 overflow-hidden"
    hero.setAttribute("aria-lebelledby", "page-title")
    const heroCopy = document.createElement("div")
    heroCopy.className = "max-md:relative max-md:z-1"

    const eyebrow = document.createElement('p')
    eyebrow.className = "mb-3.5 mono-label text-muted-foreground"
    const liveDot = document.createElement('span')
    liveDot.className = "size-2 mr-2 inline-block shadow-[rgba(213, 253, 99, 0.667) 0px 0px 10px] bg-primary rounded-[50%]"
    const eyebrowText = "INTERDIMENSIONAL CHARACTER INDEX"
    eyebrow.append(liveDot, eyebrowText)

    const pageTitle = document.createElement("h1")
    pageTitle.className = "tracking-[-0.075em] text-[clamp(3rem,7vw,5.1rem)] max-sm:text-[3.65rem] font-semibold leading-[0.92]"
    const pageTitleText = `Find your kind <br /> of <span class="text-primary">weird.</span>`
    pageTitle.innerHTML = pageTitleText

    const intro = document.createElement('p')
    intro.className = "text-muted-foreground max-w-92.5 max-sm:max-w-68.75 max-md:max-w-75 mt-5 text-[0.97rem] max-sm:text-[0.87rem] leading-[1.55]"
    intro.textContent = 'Search the multiverse. Every result is a chance to practice asynchronous JavaScript.'

    const portalArt = document.createElement('div')
    portalArt.className = "w-79 h-75 grid absolute -top-12 max-sm:-top-10 max-md:-top-7 max-sm:-right-29.75 max-md:-right-17.5 max-md:opacity-63 right-[9%] place-items-center max-md:scale-[0.8] max-sm:scale-[0.73]"
    portalArt.setAttribute("aria-hidden", true)

    const portalRing = document.createElement('div')
    portalRing.className = "size-55.5 flex justify-center items-center -rotate-27 border border-[rgb(157, 243, 212)] rounded-[47%_53%_50%_50%] shadow-[0_0_25px_rgba(114,232,195,0.29),0_0_36px_rgba(114,232,195,0.16)_inset,0_0_0_13px_rgba(114,232,195,0.043),0_0_0_28px_rgba(114,232,195,0.035)] animate-[drift_8s_ease-in-out_0s_infinite_normal_none_running] before:content-[''] before:absolute before:rotate-[42deg] before:border before:border-[rgba(138,246,208,0.66)] before:rounded-[54%_46%_48%_52%] before:inset-[12px] after:content-[''] after:absolute after:rotate-[105deg] after:border after:border-[rgba(192,255,156,0.44)] after:rounded-[54%_46%_48%_52%] after:inset-[27px]"
    portalRing.innerHTML = `<span class="text-primary opacity-80 text-6xl rotate-27">?</span>`
    const sparkOne = document.createElement('i')
    sparkOne.className = "spark top-15 right-12 text-[1.4rem]"
    sparkOne.textContent = "✳"
    const spartTwo = document.createElement('i')
    spartTwo.className = "spark text-destructive text-2xl bottom-18 left-4"
    spartTwo.textContent = "✦"
    const sparkThree = document.createElement('i')
    sparkThree.className = "spark text-[#78e3de] text-4xl bottom-17 right-6"
    sparkThree.textContent = "·"
    portalArt.append(portalRing, sparkOne, spartTwo, sparkThree)


    heroCopy.append(eyebrow, pageTitle, intro)
    hero.append(heroCopy, portalArt)

    shell.append(hero)
    return shell
}