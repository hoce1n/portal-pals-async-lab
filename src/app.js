import "./style.css"
import { renderHeader } from "./components/header.js"

const app = document.getElementById("app")
app.append(renderHeader())