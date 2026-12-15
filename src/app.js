import "./style.css";
import { renderHeader } from "./components/header.js";
import { renderMain } from "./components/main.js";
import { renderDialog } from "./components/dialog.js";

const app = document.getElementById("app");
app.append(renderHeader(), renderMain(), renderDialog());
