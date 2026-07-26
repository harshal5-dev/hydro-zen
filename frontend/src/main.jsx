import { createRoot } from "react-dom/client";

import "./index.css";
import App from "./App";
import { ThemeProvider } from "./theme";
import { AuthProvider } from "./auth";
import { TooltipProvider } from "./components/ui/tooltip";
import { Toaster } from "./components/ui/sonner";

createRoot(document.getElementById("root")).render(
  <ThemeProvider>
    <AuthProvider>
      <TooltipProvider>
        <App />
      </TooltipProvider>
      <Toaster />
    </AuthProvider>
  </ThemeProvider>
);
