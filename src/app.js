import "./style.css";
import { renderHeader } from "./components/header.js";
import { renderMain } from "./components/main.js";

const app = document.getElementById("app");
app.append(renderHeader(), renderMain());
