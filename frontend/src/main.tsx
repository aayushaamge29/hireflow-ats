import React from "react";
import ReactDOM from "react-dom/client";

import "./index.css";

import { RouterProvider } from "react-router-dom";

import { router } from "./routes";

import { Providers } from "./app/providers";

import { AuthProvider } from "./context/AuthContext";

import { Toaster } from "sonner";

ReactDOM.createRoot(
  document.getElementById("root")!
).render(
  <React.StrictMode>
    <Providers>
      <AuthProvider>
        <RouterProvider router={router} />
        <Toaster richColors />
      </AuthProvider>
    </Providers>
  </React.StrictMode>
);