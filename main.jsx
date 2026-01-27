import { render } from "preact";
import "./input.css";
import { App } from "./app.jsx";

// Redirect www to non-www to ensure consistent localStorage
if (window.location.hostname === "www.figuresgame.com") {
  window.location.replace(window.location.href.replace("www.figuresgame.com", "figuresgame.com"));
} else {
  render(<App />, document.getElementById("app"));
}
