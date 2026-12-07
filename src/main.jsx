import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";
// the exact same stylesheet as the regular course site
import "./styles/default.css";

createRoot(document.getElementById("root")).render(
    <StrictMode>
        <App />
    </StrictMode>
);
