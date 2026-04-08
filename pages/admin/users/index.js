import { useEffect, useState } from "react";
import useAuth from "../../../lib/useAuth";

export default function Users() {

  // ✅ حماية الصفحة (أدمن فقط)
  useAuth("admin");

  const [users, setUsers] = useState([]);

  // إضافة
  const [username, setUsername] = useState("");
  const [role, setRole] = useState("teacher");

  // تعديل (Modal)
  const [showModal, setShowModal] = useState(false);
  const [editID, setEditID] = useState(null);
  const [editUsername, setEditUsername] = useState("");
  const [editRole, setEditRole] = useState("teacher");

  async function load() {
    const res = await fetch("/api/users");
    setUsers(await res.json());
  }

  async function addUser() {
    await fetch("/api/users", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, role })
    });
    setUsername("");
    setRole("teacher");
    load();
  }

  async function deleteUser(id) {
    await fetch("/api/users", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id })
    });
    load();
  }

  function startEdit(user) {
    setEditID(user.id);
    setEditUsername(user.username);
    setEditRole(user.role);
    setShowModal(true);
  }

  async function saveEdit() {
    await fetch("/api/users", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        id: editID,
        username: editUsername,
        role: editRole
      })
    });
    setShowModal(false);
    load();
  }

  useEffect(load, []);

  return (
    <div className="p-6">

      <h1 className="text-3xl font-bold text-brandGreen mb-6">
        إدارة المستخدمين
      </h1>

      {/* ✅ إضافة مستخدم */}
      <div className="bg-white shadow p-4 rounded mb-6">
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
          <option value="teacher">معلم</option>
          <option value="guidance">مرشد</option>
          <option value="admin">مدير</option>
        </select>

        <button
          onClick={addUser}
          className="bg-brandGreen text-white px-4 py-2 rounded"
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
          {users.map(u => (
            <tr key={u.id} className="border-b">
              <td className="p-2">{u.id}</td>
              <td className="p-2">{u.username}</td>
              <td className="p-2">{u.role}</td>
              <td className="p-2">
                <button
                  onClick={() => startEdit(u)}
                  className="bg-blue-600 text-white px-3 py-1 rounded mr-2"
                >
                  تعديل
                </button>
                <button
                  onClick={() => deleteUser(u.id)}
                  className="bg-red-600 text-white px-3 py-1 rounded"
                >
                  حذف
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* ✅ Modal التعديل */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center">
          <div className="bg-white p-6 rounded w-96">
            <h2 className="text-xl font-bold mb-4">تعديل المستخدم</h2>

            <input
              className="border p-2 w-full mb-3"
              value={editUsername}
              onChange={(e) => setEditUsername(e.target.value)}
            />

            <select
              className="border p-2 w-full mb-3"
              value={editRole}
              onChange={(e) => setEditRole(e.target.value)}
            >
              <option value="teacher">معلم</option>
              <option value="guidance">مرشد</option>
              <option value="admin">مدير</option>
            </select>

            <div className="flex justify-end gap-3">
              <button onClick={() => setShowModal(false)}
                className="bg-gray-500 text-white px-4 py-2 rounded">
                إلغاء
              </button>
              <button onClick={saveEdit}
                className="bg-green-600 text-white px-4 py-2 rounded">
                حفظ
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}