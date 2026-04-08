import { useState } from "react";

export default function Login() {
  const [username, setUser] = useState("");
  const [password, setPass] = useState("");

  async function login() {
    const r = await fetch("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, password })
    });

    if (r.status === 200) {
      localStorage.setItem("loggedIn", "true");   // ✅ حفظ الجلسة
      window.location = "/dashboard";
    } else {
      alert("بيانات غير صحيحة");
    }
  }

  return (
    <div className="flex items-center justify-center h-screen bg-gray-100">
      <div className="p-10 bg-white rounded shadow w-80">
        <h2 className="text-center text-2xl font-bold text-brandGreen mb-6">
          تسجيل الدخول
        </h2>

        <input
          className="border p-2 w-full mb-3"
          placeholder="اسم المستخدم"
          onChange={(e) => setUser(e.target.value)}
        />

        <input
          className="border p-2 w-full mb-3"
          placeholder="كلمة المرور"
          type="password"
          onChange={(e) => setPass(e.target.value)}
        />

        <button
          onClick={login}
          className="bg-brandGreen text-white py-2 w-full rounded"
        >
          دخول
        </button>
      </div>
    </div>
  );
}

// ✅ لجعل صفحة تسجيل الدخول بدون Sidebar
Login.getLayout = function PageLayout(page) {
  return <>{page}</>;
};