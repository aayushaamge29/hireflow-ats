import {
  LayoutDashboard,
  Briefcase,
  FileText,
} from "lucide-react";

export const recruiterMenu = [
  {
    label: "Dashboard",
    path: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    label: "Jobs",
    path: "/jobs",
    icon: Briefcase,
  },
  {
    label: "Applications",
    path: "/applications",
    icon: FileText,
  },
];

export const candidateMenu = [
  {
    label: "Dashboard",
    path: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    label: "Browse Jobs",
    path: "/browse-jobs",
    icon: Briefcase,
  },
  {
    label: "My Applications",
    path: "/my-applications",
    icon: FileText,
  },
];