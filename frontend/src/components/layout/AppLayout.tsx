import { Outlet } from "react-router-dom";

import AppSidebar from "./AppSidebar";
import AppHeader from "./AppHeader";

export default function AppLayout() {
  return (
    <div className="flex h-screen bg-slate-50">
      <AppSidebar />

      <div className="flex flex-1 flex-col overflow-hidden">
        <AppHeader />

        <main className="flex-1 overflow-y-auto">
          <div
            className="
              mx-auto
              max-w-[1400px]
              px-8
              py-8
            "
          >
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
}