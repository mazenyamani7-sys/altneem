import { useEffect } from "react";

export default function useAuth(permission) {
  useEffect(() => {
    if (typeof window === "undefined") return;

    const loggedIn = localStorage.getItem("loggedIn");
    const role = localStorage.getItem("role");

    if (!loggedIn) {
      window.location.href = "/login";
      return;
    }

    // صلاحيات بسيطة (يمكن توسيعها لاحقًا)
    const permissions = {
      admin: ["admin", "announcements", "activity", "health", "guidance"],
      teacher: ["activity"],
      guidance: ["guidance", "health"],
    };

    if (
      permission &&
      role &&
      !permissions[role]?.includes(permission)
    ) {
      window.location.href = "/dashboard";
    }
  }, [permission]);
}