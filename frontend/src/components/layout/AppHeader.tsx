import { useNavigate } from "react-router-dom";

import {
  Bell,
  Search,
  LogOut,
  User,
  Settings,
} from "lucide-react";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

import {
  Avatar,
  AvatarFallback,
} from "@/components/ui/avatar";

import { Input } from "@/components/ui/input";

import { useAuth } from "@/context/AuthContext";

export default function AppHeader() {
  const {
    user,
    logout,
  } = useAuth();

  const navigate =
    useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const initials =
    user?.name
      ?.split(" ")
      .map((item) =>
        item.charAt(0)
      )
      .join("")
      .toUpperCase() || "U";

  const greeting = () => {
    const hour =
      new Date().getHours();

    if (hour < 12)
      return "Good Morning";

    if (hour < 17)
      return "Good Afternoon";

    return "Good Evening";
  };

  return (
    <header
      className="
        sticky
        top-0
        z-50
        border-b
        bg-white/80
        backdrop-blur-xl
        shadow-sm
      "
    >
      <div className="flex h-20 items-center justify-between px-8">
        {/* Left */}
        <div>
          <h2 className="text-xl font-semibold tracking-tight">
            {greeting()},
            {" "}
            {user?.name}
            👋
          </h2>

          <p className="text-sm text-muted-foreground capitalize">
            Welcome back to HireFlow ATS
          </p>
        </div>

        {/* Right */}
        <div className="flex items-center gap-4">
          {/* Search */}
          <div className="relative hidden lg:block">
            <Search
              size={18}
              className="
                absolute
                left-4
                top-1/2
                -translate-y-1/2
                text-muted-foreground
              "
            />

            <Input
              placeholder="Search jobs, candidates..."
              className="
                w-[340px]
                h-11
                rounded-2xl
                border-0
                bg-slate-100
                pl-11
                shadow-none
                focus-visible:ring-2
              "
            />
          </div>

          {/* Notifications */}
          <button
            className="
              relative
              flex
              h-11
              w-11
              items-center
              justify-center
              rounded-2xl
              border
              bg-white
              hover:bg-slate-50
              transition
            "
          >
            <Bell size={18} />

            <span
              className="
                absolute
                right-2
                top-2
                h-2.5
                w-2.5
                rounded-full
                bg-red-500
              "
            />
          </button>

          {/* Profile */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button
                className="
                  flex
                  items-center
                  gap-3
                  rounded-2xl
                  border
                  bg-white
                  px-3
                  py-2
                  hover:bg-slate-50
                  transition
                "
              >
                <Avatar>
                  <AvatarFallback>
                    {initials}
                  </AvatarFallback>
                </Avatar>

                <div className="hidden text-left lg:block">
                  <p className="text-sm font-semibold">
                    {user?.name}
                  </p>

                  <p className="text-xs text-muted-foreground capitalize">
                    {user?.role}
                  </p>
                </div>
              </button>
            </DropdownMenuTrigger>

            <DropdownMenuContent
              align="end"
              className="w-60"
            >
              <DropdownMenuLabel>
                Account
              </DropdownMenuLabel>

              <DropdownMenuSeparator />

              <DropdownMenuItem>
                <User
                  size={16}
                  className="mr-2"
                />
                Profile
              </DropdownMenuItem>

              <DropdownMenuItem>
                <Settings
                  size={16}
                  className="mr-2"
                />
                Settings
              </DropdownMenuItem>

              <DropdownMenuSeparator />

              <DropdownMenuItem
                onClick={
                  handleLogout
                }
              >
                <LogOut
                  size={16}
                  className="mr-2"
                />
                Logout
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </header>
  );
}