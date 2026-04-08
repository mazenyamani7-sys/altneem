import { useEffect } from "react";

export default function useAuth(requiredPermission) {
  useEffect(() => {
    if (typeof window === "undefined") return;

    const loggedIn = localStorage.getItem("loggedIn");
    const role = localStorage.getItem("role");

    if (!loggedIn) {
      window.location.href = "/login";
      return;
    }

    const permissions = {
      admin: [
        "admin",
        "announcements",
        "activity",
        "health",
        "guidance",
        "users"
      ],
      teacher: ["activity"],
      guidance: ["guidance", "health"],
    };

    if (
      requiredPermission &&
      !permissions[role]?.includes(requiredPermission)
    ) {
      window.location.href = "/dashboard";
    }
  }, [requiredPermission]);
}