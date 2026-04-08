import Link from "next/link";
import { useRouter } from "next/router";
import { useEffect, useState } from "react";

export default function Sidebar() {
  const router = useRouter();
  const [role, setRole] = useState(null);

  useEffect(() => {
    if (typeof window !== "undefined") {
      setRole(localStorage.getItem("role"));
    }
  }, []);

  if (!role) return null;

  const linkClass = (path) =>
    router.pathname === path
      ? "bg-white text-brandGreen font-bold"
      : "hover:bg-green-700";

  return (
    <div className="w-64 h-screen bg-brandGreen text-white p-6 fixed right-0 top-0">

      <div className="text-center font-bold text-xl mb-8">
        لوحة التحكم<br />مدرسة التنعيم
      </div>

      <ul className="space-y-2 text-lg">

        <li className={`p-2 rounded ${linkClass("/")}`}>
          <Link href="/">
            🏠 الرئيسية
          </Link>
        </li>

        <li className={`p-2 rounded ${linkClass("/dashboard")}`}>
          <Link href="/dashboard">
            📊 لوحة التحكم
          </Link>
        </li>

        <li className={`p-2 rounded ${linkClass("/teachers")}`}>
          <Link href="/teachers">
            👨‍🏫 المعلمون
          </Link>
        </li>

        <li className={`p-2 rounded ${linkClass("/announcements")}`}>
          <Link href="/announcements">
            📢 الإعلانات
          </Link>
        </li>

        <li className={`p-2 rounded ${linkClass("/events")}`}>
          <Link href="/events">
            📅 الفعاليات
          </Link>
        </li>

        <li className={`p-2 rounded ${linkClass("/health")}`}>
          <Link href="/health">
            ❤️ الصحة المدرسية
          </Link>
        </li>

        <li className={`p-2 rounded ${linkClass("/activity")}`}>
          <Link href="/activity">
            🎨 النشاط الطلابي
          </Link>
        </li>

        <li className={`p-2 rounded ${linkClass("/guidance")}`}>
          <Link href="/guidance">
            🌟 التوجيه الطلابي
          </Link>
        </li>

        {/* ✅ رابط الأدمن فقط */}
        {role === "admin" && (
          <>
            <hr className="border-white opacity-30 my-4" />

            <li className={`p-2 rounded ${linkClass("/admin/users")}`}>
              <Link href="/admin/users">
                ⚙️ إدارة المستخدمين
              </Link>
            </li>
          </>
        )}

      </ul>
    </div>
  );
}