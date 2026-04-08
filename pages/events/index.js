import { useEffect, useState } from "react";

export default function Events() {
  const [items, setItems] = useState([]);

  // إضافة فعالية
  const [title, setTitle] = useState("");
  const [hijri, setHijri] = useState("");
  const [greg, setGreg] = useState("");

  // التعديل (Modal)
  const [showModal, setShowModal] = useState(false);
  const [editID, setEditID] = useState(null);
  const [editTitle, setEditTitle] = useState("");
  const [editHijri, setEditHijri] = useState("");
  const [editGreg, setEditGreg] = useState("");

  async function load() {
    const res = await fetch("/api/events");
    const data = await res.json();
    setItems(data);
  }

  async function addItem() {
    await fetch("/api/events", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title, hijri, greg }),
    });

    setTitle("");
    setHijri("");
    setGreg("");

    load();
  }

  async function deleteItem(id) {
    await fetch("/api/events", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id }),
    });

    load();
  }

  // ✅ فتح نافذة التعديل
  function startEdit(item) {
    setEditID(item.id);
    setEditTitle(item.title);
    setEditHijri(item.hijri);
    setEditGreg(item.greg);
    setShowModal(true);
  }

  // ✅ حفظ التعديل
  async function saveEdit() {
    await fetch("/api/events", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        id: editID,
        title: editTitle,
        hijri: editHijri,
        greg: editGreg
      }),
    });

    setShowModal(false);
    load();
  }

  useEffect(() => {
    load();
  }, []);

  return (
    <div className="p-6">

      <h1 className="text-3xl font-bold text-brandGreen mb-6">الفعاليات والتقويم</h1>

      {/* ✅ نموذج إضافة فعالية */}
      <div className="mb-6 bg-white shadow p-4 rounded">
        <h2 className="font-bold mb-3">إضافة فعالية جديدة</h2>

        <input
          className="border p-2 mr-2 mb-2"
          placeholder="عنوان الفعالية"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <input
          className="border p-2 mr-2 mb-2"
          placeholder="التاريخ الهجري"
          value={hijri}
          onChange={(e) => setHijri(e.target.value)}
        />

        <input
          className="border p-2 mr-2 mb-2"
          placeholder="التاريخ الميلادي"
          value={greg}
          onChange={(e) => setGreg(e.target.value)}
        />

        <button
          className="bg-brandGreen text-white px-4 py-2 rounded"
          onClick={addItem}
        >
          إضافة
        </button>
      </div>

      {/* ✅ جدول الفعاليات */}
      <table className="w-full bg-white shadow rounded">
        <thead>
          <tr className="bg-brandGreen text-white">
            <th className="p-3">#</th>
            <th className="p-3">العنوان</th>
            <th className="p-3">هجري</th>
            <th className="p-3">ميلادي</th>
            <th className="p-3">الإجراءات</th>
          </tr>
        </thead>
        <tbody>
          {items.map((e) => (
            <tr key={e.id} className="border-b">

              <td className="p-3">{e.id}</td>
              <td className="p-3">{e.title}</td>
              <td className="p-3">{e.hijri}</td>
              <td className="p-3">{e.greg}</td>

              <td className="p-3">
                <button
                  className="bg-blue-600 text-white px-3 py-1 rounded mr-2"
                  onClick={() => startEdit(e)}
                >
                  تعديل
                </button>

                <button
                  className="bg-red-600 text-white px-3 py-1 rounded"
                  onClick={() => deleteItem(e.id)}
                >
                  حذف
                </button>
              </td>

            </tr>
          ))}
        </tbody>
      </table>

      {/* ✅ نافذة التعديل Modal */}
      {showModal && (
        <div className="fixed top-0 left-0 w-full h-full bg-black bg-opacity-40 flex justify-center items-center">
          <div className="bg-white shadow p-6 rounded w-96">

            <h2 className="font-bold mb-3">تعديل الفعالية</h2>

            <input
              className="border p-2 w-full mb-2"
              value={editTitle}
              onChange={(e) => setEditTitle(e.target.value)}
              placeholder="عنوان الفعالية"
            />

            <input
              className="border p-2 w-full mb-2"
              value={editHijri}
              onChange={(e) => setEditHijri(e.target.value)}
              placeholder="التاريخ الهجري"
            />

            <input
              className="border p-2 w-full mb-2"
              value={editGreg}
              onChange={(e) => setEditGreg(e.target.value)}
              placeholder="التاريخ الميلادي"
            />

            <div className="flex justify-end gap-3 mt-4">

              <button
                className="bg-gray-500 text-white px-4 py-2 rounded"
                onClick={() => setShowModal(false)}
              >
                إلغاء
              </button>

              <button
                className="bg-green-600 text-white px-4 py-2 rounded"
                onClick={saveEdit}
              >
                حفظ
              </button>

            </div>

          </div>
        </div>
      )}

    </div>
  );
}