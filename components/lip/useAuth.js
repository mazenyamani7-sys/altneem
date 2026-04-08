import { useEffect } from "react";
import { permissions } from "./permissions";

export default function useAuth(pageName) {
  useEffect(() => {

    // ✅ التأكد من وجود window
    if (typeof window === "undefined") return;

    const loggedIn = localStorage.getItem("loggedIn");
    const role = localStorage.getItem("role");

    // ❌ غير مسجل دخول
    if (!loggedIn) {
      window.location = "/login";
      return;
    }

    // ❌ لا يملك صلاحية
    if (!permissions[role]?.includes(pageName)) {
      alert("ليس لديك صلاحية للوصول لهذه الصفحة");
      window.location = "/dashboard";
      return;
    }

  }, [pageName]);
}
