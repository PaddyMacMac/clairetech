import { createRoot, hydrateRoot } from "react-dom/client";
import App from "./App.jsx";
import { RouterProvider } from "./routing/Router.jsx";
import "bootstrap/dist/css/bootstrap.min.css";
import "./app.css";

const root = document.getElementById("root");
const app = (
  <RouterProvider>
    <App />
  </RouterProvider>
);

// Pages are prerendered to real HTML at build time, so search engines can read
// them without running JavaScript. React then attaches to that HTML. Unknown
// addresses (the 404 shell) have an empty root and are rendered normally.
if (root.hasChildNodes()) {
  hydrateRoot(root, app);
} else {
  createRoot(root).render(app);
}
