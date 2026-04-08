import { useEffect, useState } from "react";
import useAuth from "../../lib/useAuth";

export default function Announcements() {

  // ✅ حماية الصفحة (حسب الصلاحيات)
  useAuth("announcements");

  const [items, setItems] = useState([]);

  // حقول الإضافة
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [fileUrl, setFileUrl] = useState("");

  // Modal التعديل
  const [showModal, setShowModal] = useState(false);
  const [editID, setEditID] = useState(null);
  const [editTitle, setEditTitle] = useState("");
  const [editBody, setEditBody] = useState("");
  const [editFileUrl, setEditFileUrl] = useState("");

  // ✅ جلب البيانات
  async function load() {
    const res = await fetch("/api/announcements");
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

  // ✅ إضافة إعلان
  async function addAnnouncement() {
    await fetch("/api/announcements", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title,
        body,
        link: fileUrl,
      }),
    });

    setTitle("");
    setBody("");
    setFileUrl("");
    load();
  }

  // ✅ حذف
  async function deleteAnnouncement(id) {
    await fetch("/api/announcements", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id }),
    });
    load();
  }

  // ✅ فتح Modal التعديل
  function startEdit(item) {
    setEditID(item.id);
    setEditTitle(item.title);
    setEditBody(item.body);
    setEditFileUrl(item.link || "");
    setShowModal(true);
  }

  // ✅ حفظ التعديل
  async function saveEdit() {
    await fetch("/api/announcements", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        id: editID,
        title: editTitle,
        body: editBody,
        link: editFileUrl,
      }),
    });

    setShowModal(false);
    load();
  }

  useEffect(load, []);

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold text-brandGreen mb-6">إدارة الإعلانات</h1>

      {/* ✅ إضافة إعلان */}
      <div className="bg-white p-4 shadow rounded mb-6">
        <input
          className="border p-2 w-full mb-2"
          placeholder="عنوان الإعلان"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <textarea
          className="border p-2 w-full mb-2"
          placeholder="محتوى الإعلان"
          value={body}
          onChange={(e) => setBody(e.target.value)}
        />

        <input
          type="file"
          className="mb-2"
          onChange={handleFileUpload}
        />

        {fileUrl && (
          <p className="text-sm text-green-700">
            ✅ تم رفع الملف: {fileUrl}
          </p>
        )}

        <button
          onClick={addAnnouncement}
          className="bg-brandGreen text-white px-4 py-2 rounded"
        >
          إضافة إعلان
        </button>
      </div>

      {/* ✅ جدول الإعلانات */}
      <table className="w-full bg-white shadow rounded">
        <thead>
          <tr className="bg-brandGreen text-white">
            <th className="p-3">#</th>
            <th className="p-3">العنوان</th>
            <th className="p-3">المحتوى</th>
            <th className="p-3">الملف</th>
            <th className="p-3">الإجراءات</th>
          </tr>
        </thead>
        <tbody>
          {items.map((a) => (
            <tr key={a.id} className="border-b">
              <td className="p-2">{a.id}</td>
              <td className="p-2">{a.title}</td>
              <td className="p-2">{a.body}</td>
              <td className="p-2">
                {a.link && (
                  <a href={a.link} target="_blank" className="text-blue-600">
                    عرض الملف
                  </a>
                )}
              </td>
              <td className="p-2">
                <button
                  onClick={() => startEdit(a)}
                  className="bg-blue-600 text-white px-3 py-1 rounded mr-2"
                >
                  تعديل
                </button>
                <button
                  onClick={() => deleteAnnouncement(a.id)}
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
            <h2 className="text-xl font-bold mb-4">تعديل الإعلان</h2>

            <input
              className="border p-2 w-full mb-2"
              value={editTitle}
              onChange={(e) => setEditTitle(e.target.value)}
            />

            <textarea
              className="border p-2 w-full mb-2"
              value={editBody}
              onChange={(e) => setEditBody(e.target.value)}
            />

            <input
              type="file"
              className="mb-2"
              onChange={(e) => handleFileUpload(e, true)}
            />

            {editFileUrl && (
              <p className="text-sm text-green-700">
                ✅ ملف مرفوع: {editFileUrl}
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
