import { createRoot, hydrateRoot } from "react-dom/client";
import App from "./App.tsx";
import { RouterProvider } from "./routing/Router.tsx";
import { hasPrerenderedApp } from "./shared/hydration.ts";
// The fonts are bundled with the site rather than loaded from Google Fonts, so
// visitors' browsers make no third-party requests to show the text.
import "@fontsource-variable/dm-sans";
import "@fontsource-variable/space-grotesk";
import "./styles/base.css";
import "./styles/layout.css";
import "./styles/components.css";
import "./styles/pages.css";

const root = document.getElementById("root");
if (!root) throw new Error("Missing application root");
const app = (
  <RouterProvider>
    <App />
  </RouterProvider>
);

// Pages are prerendered to real HTML at build time, so search engines can read
// them without running JavaScript. React then attaches to that HTML. Unknown
// addresses (the 404 shell) have an empty root and are rendered normally.
if (hasPrerenderedApp(root)) {
  hydrateRoot(root, app);
} else {
  createRoot(root).render(app);
}
