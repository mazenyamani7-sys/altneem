import { useState } from "react";

export default function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  async function handleLogin() {
    const r = await fetch("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, password }),
    });

    // ✅ الحالة الناجحة فقط
    if (r.status === 200) {
      const data = await r.json();

      // ✅ تخزين الجلسة + الدور
      localStorage.setItem("loggedIn", "true");
      localStorage.setItem("role", data.role);

      // ✅ التحويل للوحة التحكم
      window.location = "/dashboard";
    } else {
      alert("اسم المستخدم أو كلمة المرور غير صحيحة");
    }
  }

  return (
    <div className="flex items-center justify-center h-screen bg-gray-100">
      <div className="bg-white p-6 shadow rounded w-80">

        <h1 className="text-2xl font-bold mb-4 text-center">
          تسجيل الدخول
        </h1>

        <input
          className="border p-2 w-full mb-3"
          placeholder="اسم المستخدم"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />

        <input
          className="border p-2 w-full mb-3"
          type="password"
          placeholder="كلمة المرور"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button
          onClick={handleLogin}
          className="bg-brandGreen text-white w-full py-2 rounded"
        >
          دخول
        </button>

      </div>
    </div>
  );
}

/* ✅ صفحة تسجيل الدخول بدون Layout */
Login.getLayout = function PageLayout(page) {
  return <>{page}</>;
};