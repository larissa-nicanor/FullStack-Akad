import React from "react"; // Importa o React
import { createRoot } from "react-dom"; 
import App from "./app"; // Importa o componente App

// Renderiza o componente App dentro do elemento com id "root"

const root = createRoot(document.getElementById("root"));
root.render(<App />);