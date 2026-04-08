import { useEffect, useState } from "react";
import useAuth from "../../lib/useAuth";

export default function Activity() {

  // ✅ حماية الصفحة
  useAuth("activity");

  const [items, setItems] = useState([]);

  // إضافة جديد
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [fileUrl, setFileUrl] = useState("");

  // التعديل
  const [showModal, setShowModal] = useState(false);
  const [editID, setEditID] = useState(null);
  const [editTitle, setEditTitle] = useState("");
  const [editDescription, setEditDescription] = useState("");
  const [editFileUrl, setEditFileUrl] = useState("");

  // تحميل البيانات
  async function load() {
    const res = await fetch("/api/activity");
    setItems(await res.json());
  }

  // ✅ رفع ملف
  async function handleFileUpload(e, isEdit = false) {
    const file = e.target.files[0];
    if (!file) return;

    const formData = new FormData();
    formData.append("file", file);

    const res = await fetch("/api/upload", {
      method: "POST",
      body: formData,
    });

    const data = await res.json();

    if (isEdit) {
      setEditFileUrl(data.url);
    } else {
      setFileUrl(data.url);
    }
  }

  // ✅ إضافة نشاط
  async function addActivity() {
    await fetch("/api/activity", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title,
        description,
        file: fileUrl,
      }),
    });

    setTitle("");
    setDescription("");
    setFileUrl("");
    load();
  }

  // ✅ حذف
  async function deleteActivity(id) {
    await fetch("/api/activity", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id }),
    });
    load();
  }

  // ✅ فتح التعديل
  function startEdit(item) {
    setEditID(item.id);
    setEditTitle(item.title);
    setEditDescription(item.description);
    setEditFileUrl(item.file || "");
    setShowModal(true);
  }

  // ✅ حفظ التعديل
  async function saveEdit() {
    await fetch("/api/activity", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        id: editID,
        title: editTitle,
        description: editDescription,
        file: editFileUrl,
      }),
    });

    setShowModal(false);
    load();
  }

  useEffect(load, []);

  return (
    <div className="p-6">

      <h1 className="text-3xl font-bold text-brandGreen mb-6">
        إدارة الأنشطة الطلابية
      </h1>

      {/* ✅ إضافة نشاط */}
      <div className="bg-white p-4 shadow rounded mb-6">
        <input
          className="border p-2 w-full mb-2"
          placeholder="عنوان النشاط"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <textarea
          className="border p-2 w-full mb-2"
          placeholder="وصف النشاط"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        <input type="file" className="mb-2" onChange={handleFileUpload} />

        {fileUrl && (
          <p className="text-green-700 text-sm">
            ✅ تم رفع الملف
          </p>
        )}

        <button
          onClick={addActivity}
          className="bg-brandGreen text-white px-4 py-2 rounded"
        >
          إضافة النشاط
        </button>
      </div>

      {/* ✅ جدول الأنشطة */}
      <table className="w-full bg-white shadow rounded">
        <thead>
          <tr className="bg-brandGreen text-white">
            <th className="p-3">#</th>
            <th className="p-3">العنوان</th>
            <th className="p-3">الوصف</th>
            <th className="p-3">الملف</th>
            <th className="p-3">الإجراءات</th>
          </tr>
        </thead>

        <tbody>
          {items.map((a) => (
            <tr key={a.id} className="border-b">
              <td className="p-2">{a.id}</td>
              <td className="p-2">{a.title}</td>
              <td className="p-2">{a.description}</td>
              <td className="p-2">
                {a.file && (
                  <a href={a.file} target="_blank" className="text-blue-600">
                    عرض الملف
                  </a>
                )}
              </td>
              <td className="p-2">
                <button
                  className="bg-blue-600 text-white px-3 py-1 rounded mr-2"
                  onClick={() => startEdit(a)}
                >
                  تعديل
                </button>

                <button
                  className="bg-red-600 text-white px-3 py-1 rounded"
                  onClick={() => deleteActivity(a.id)}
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

            <h2 className="text-xl font-bold mb-4">تعديل النشاط</h2>

            <input
              className="border p-2 w-full mb-2"
              value={editTitle}
              onChange={(e) => setEditTitle(e.target.value)}
            />

            <textarea
              className="border p-2 w-full mb-2"
              value={editDescription}
              onChange={(e) => setEditDescription(e.target.value)}
            />

            <input
              type="file"
              className="mb-2"
              onChange={(e) => handleFileUpload(e, true)}
            />

            {editFileUrl && (
              <p className="text-green-700 text-sm">
                ✅ ملف مرفوع
              </p>
            )}

            <div className="flex justify-end gap-3">
              <button
                onClick={() => setShowModal(false)}
                className="bg-gray-500 text-white px-4 py-2 rounded"
              >
                إلغاء
              </button>
              <button
                onClick={saveEdit}
                className="bg-green-600 text-white px-4 py-2 rounded"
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