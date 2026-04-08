import { useEffect } from "react";

export default function Dashboard() {

  useEffect(() => {
    if (typeof window !== "undefined") {
      const loggedIn = localStorage.getItem("loggedIn");
      if (!loggedIn) {
        window.location = "/login";
      }
    }
  }, []);

  return (
    <div className="text-3xl font-bold text-brandGreen">
      لوحة التحكم — مدرسة التنعيم الابتدائية
    </div>
  );
}