import { useEffect, useState } from "react";

export default function Teachers() {
  const [teachers, setTeachers] = useState([]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  async function load() {
    const res = await fetch("/api/teachers");
    const data = await res.json();
    setTeachers(data);
  }

  async function addTeacher() {
    await fetch("/api/teachers", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email }),
    });
    load();
    setName("");
    setEmail("");
  }

  async function deleteTeacher(id) {
    await fetch("/api/teachers", {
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
      <h1 className="text-3xl text-brandGreen font-bold mb-4">المعلمون</h1>

      <div className="mb-6">
        <input
          className="border p-2 mr-2"
          placeholder="اسم المعلم"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          className="border p-2 mr-2"
          placeholder="البريد الإلكتروني"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <button
          className="bg-brandGreen text-white px-4 py-2 rounded"
          onClick={addTeacher}
        >
          إضافة
        </button>
      </div>

      <table className="w-full bg-white shadow rounded">
        <thead>
          <tr className="bg-brandGreen text-white">
            <th className="p-3">#</th>
            <th className="p-3">الاسم</th>
            <th className="p-3">البريد</th>
            <th className="p-3">الإجراءات</th>
          </tr>
        </thead>

        <tbody>
          {teachers.map((t) => (
            <tr key={t.id} className="border-b">
              <td className="p-3">{t.id}</td>
              <td className="p-3">{t.name}</td>
              <td className="p-3">{t.email}</td>
              <td className="p-3">
                <button
                  className="bg-red-600 text-white px-3 py-1 rounded"
                  onClick={() => deleteTeacher(t.id)}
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