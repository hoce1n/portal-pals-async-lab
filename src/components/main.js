import { renderHero } from "./hero.js";
import { renderResults } from "./results.js";
import { renderControls } from "./controls.js";
import { renderFooter } from "./footer.js";

export function renderMain() {
  const shell = document.createElement("main");
  shell.className =
    "max-w-285 mx-auto pt-15 max-sm:pt-8.5 max-md:pt-10.75 px-7 max-sm:px-3.5 max-md:px-5 max-md:pb-5.5 max-sm:pb-5 pb-6.5";

  shell.append(renderHero(), renderControls(), renderResults(), renderFooter());
  return shell;
}
