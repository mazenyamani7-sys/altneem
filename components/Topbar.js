export default function Topbar() {

  function logout() {
    if (typeof window !== "undefined") {
      localStorage.removeItem("loggedIn"); // ✅ حذف الجلسة
      window.location = "/login";          // ✅ تحويل للصفحة login
    }
  }

  return (
    <div className="w-full bg-white shadow p-4 flex justify-between items-center">

      {/* عنوان الصفحة */}
      <h2 className="text-2xl font-bold text-brandGreen">
        لوحة التحكم
      </h2>

      {/* زر تسجيل الخروج + صورة المستخدم */}
      <div className="flex items-center gap-4">

        <img
          src="/logo/logo.jpg"
          className="w-12 h-12 rounded object-cover"
          alt="User"
        />

        <button
          onClick={logout}
          className="bg-red-600 text-white px-4 py-2 rounded shadow"
        >
          تسجيل الخروج
        </button>

      </div>

    </div>
  );
}