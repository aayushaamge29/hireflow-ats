import {
  NavLink,
  useNavigate,
} from "react-router-dom";

import {
  recruiterMenu,
  candidateMenu,
} from "@/constants/navigation";

import { useAuth } from "@/context/AuthContext";

import { Button } from "@/components/ui/button";

import {
  LogOut,
  BriefcaseBusiness,
  User,
} from "lucide-react";

export default function AppSidebar() {
  const {
    user,
    logout,
  } = useAuth();

  const navigate =
    useNavigate();

  const navigation =
    user?.role === "candidate"
      ? candidateMenu
      : recruiterMenu;

  const handleLogout = () => {
    logout();

    navigate("/login");
  };

  return (
    <aside
      className="
        w-[280px]
        h-screen
        sticky
        top-0
        bg-slate-950
        text-white
        border-r
        border-slate-800
        flex
        flex-col
      "
    >
      {/* Logo */}
      <div className="border-b border-slate-800 p-6">
        <div className="flex items-center gap-4">
          <div
            className="
              h-14
              w-14
              rounded-2xl
              bg-gradient-to-br
              from-blue-600
              to-indigo-600
              flex
              items-center
              justify-center
            "
          >
            <BriefcaseBusiness
              size={24}
            />
          </div>

          <div>
            <h2 className="font-bold text-lg">
              HireFlow ATS
            </h2>

            <p className="text-xs text-slate-400">
              Recruitment Platform
            </p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <div className="flex-1 overflow-y-auto p-4">
        <nav className="space-y-2">
          {navigation.map(
            (item) => {
              const Icon =
                item.icon;

              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  className={({
                    isActive,
                  }) =>
                    `
                    group
                    flex
                    items-center
                    gap-3
                    rounded-2xl
                    px-4
                    py-3
                    transition-all
                    duration-300


                    ${
                      isActive
                        ? `
                          bg-gradient-to-r
                          from-blue-600
                          to-indigo-600
                          text-white
                          shadow-lg
                          `
                          : `
                          text-slate-400
                          hover:bg-slate-900
                          hover:text-white
                        `
                    }
                  `
                  }
                >
                  <Icon
                    size={20}
                  />

                  <span>
                    {item.label}
                  </span>
                </NavLink>
              );
            }
          )}
        </nav>
      </div>

      {/* User Profile */}
      <div className="border-t p-4">
        <div className="rounded-xl border bg-card p-4 shadow-sm">
          <div className="flex items-center gap-3 mb-4">
            <div
              className="
                flex
                h-10
                w-10
                items-center
                justify-center
                rounded-full
                bg-muted
              "
            >
              <User size={18} />
            </div>

            <div className="min-w-0">
              <h3 className="truncate font-semibold">
                {user?.name}
              </h3>

              <p className="truncate text-sm text-muted-foreground capitalize">
                {user?.role}
              </p>
            </div>
          </div>

          <Button
            variant="outline"
            className="w-full"
            onClick={
              handleLogout
            }
          >
            <LogOut
              size={16}
              className="mr-2"
            />
            Logout
          </Button>
        </div>
      </div>
    </aside>
  );
}