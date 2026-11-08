import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import { RouterProvider } from "./routing/Router.jsx";
import "./app.css";

createRoot(document.getElementById("root")).render(
  <RouterProvider>
    <App />
  </RouterProvider>,
);
