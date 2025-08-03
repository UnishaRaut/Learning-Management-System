import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./index.css";
import { Provider } from "react-redux";
import { appStore } from "./App/store";
import { Toaster } from "sonner";
import { ThemeProvider } from './components/ThemeProvider';

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <Provider store={appStore}>
      <ThemeProvider>
        <App />
        <Toaster position="top-center" richColors />
      </ThemeProvider>
    </Provider>
  </React.StrictMode>
);