import { useEffect, useState } from "react";
import useAuth from "../../lib/useAuth";

export default function Users() {
  // ✅ حماية الصفحة (فقط admin)
  useAuth("dashboard");

  const [users, setUsers] = useState([]);
  const [username, setUsername] = useState("");
  const [role, setRole] = useState("teacher");

  async function load() {
    const res = await fetch("/api/users");
    const data = await res.json();
    setUsers(data);
  }

  async function addUser() {
    await fetch("/api/users", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, role }),
    });

    setUsername("");
    setRole("teacher");
    load();
  }

  async function deleteUser(id) {
    await fetch("/api/users", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id }),
    });

    load();
  }

  useEffect(() => {
    load();
  }, []);

  return (
    <div className="p-6">

      <h1 className="text-3xl font-bold text-brandGreen mb-6">
        إدارة المستخدمين
      </h1>

      {/* ✅ إضافة مستخدم */}
      <div className="bg-white shadow p-4 rounded mb-6">
        <h2 className="font-bold mb-3">إضافة مستخدم جديد</h2>

        <input
          className="border p-2 mr-2"
          placeholder="اسم المستخدم"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />

        <select
          className="border p-2 mr-2"
          value={role}
          onChange={(e) => setRole(e.target.value)}
        >
          <option value="admin">مدير</option>
          <option value="teacher">معلم</option>
          <option value="guidance">مرشد</option>
          <option value="deputy">وكيل</option>
        </select>

        <button
          className="bg-brandGreen text-white px-4 py-2 rounded"
          onClick={addUser}
        >
          إضافة
        </button>
      </div>

      {/* ✅ جدول المستخدمين */}
      <table className="w-full bg-white shadow rounded">
        <thead>
          <tr className="bg-brandGreen text-white">
            <th className="p-3">#</th>
            <th className="p-3">اسم المستخدم</th>
            <th className="p-3">الدور</th>
            <th className="p-3">الإجراءات</th>
          </tr>
        </thead>

        <tbody>
          {users.map((u) => (
            <tr key={u.id} className="border-b">
              <td className="p-3">{u.id}</td>
              <td className="p-3">{u.username}</td>
              <td className="p-3">{u.role}</td>
              <td className="p-3">
                <button
                  className="bg-red-600 text-white px-3 py-1 rounded"
                  onClick={() => deleteUser(u.id)}
                >
                  حذف
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

    </div>
  );
}