import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";
import { ConfigProvider } from "antd";
import { BrowserRouter } from "react-router-dom";

// Sync Ant Design's theme with src/styles/tokens.css
const theme = {
  token: {
    colorPrimary: "#0097a7", // --aqua-600
    colorSuccess: "#059669", // --green-600
    colorError: "#dc2626", // --red-600
    colorWarning: "#d97706", // --amber-600
    colorBgLayout: "#f2f7f9", // --neutral-50
    colorText: "#0f1f33", // --navy-900
    colorTextSecondary: "#38505c", // --neutral-600
    colorBorder: "#c8dae2", // --neutral-200
    borderRadius: 10, // --radius-md
    fontFamily: "system-ui, -apple-system, 'Segoe UI', Roboto, Arial, sans-serif",
  },
  components: {
    // Option B: Primary CTA buttons pop in warm orange to break up aqua/neutral glare
    Button: {
      colorPrimary: "#f97316", // --orange-500
      colorPrimaryHover: "#ea580c", // --orange-600
      colorPrimaryActive: "#c2410c", // --orange-700
    },
    Layout: {
      headerBg: "#152c47", // --navy-800 (deep ocean slate-navy, zero green cast)
      bodyBg: "#f2f7f9", // --neutral-50
    },
    Menu: {
      darkItemBg: "#152c47", // matches headerBg
      darkItemHoverBg: "#1e3a5f", // --navy-700
      darkItemSelectedBg: "#1e3a5f", // --navy-700
    },
  },
};

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <ConfigProvider direction="rtl" theme={theme}>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </ConfigProvider>
  </StrictMode>,
);
