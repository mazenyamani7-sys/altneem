import { useEffect, useState } from "react";
import useAuth from "../../lib/useAuth";

export default function Health() {

  useAuth("health");

  const [items, setItems] = useState([]);

  // إضافة
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [date, setDate] = useState("");
  const [fileUrl, setFileUrl] = useState("");
  const [preview, setPreview] = useState(null);

  // تعديل
  const [showModal, setShowModal] = useState(false);
  const [editID, setEditID] = useState(null);
  const [editTitle, setEditTitle] = useState("");
  const [editBody, setEditBody] = useState("");
  const [editDate, setEditDate] = useState("");
  const [editFileUrl, setEditFileUrl] = useState("");
  const [editPreview, setEditPreview] = useState(null);

  async function load() {
    const res = await fetch("/api/health");
    setItems(await res.json());
  }

  // ✅ رفع ملف + معاينة
  async function handleFileUpload(e, isEdit = false) {
    const file = e.target.files[0];
    if (!file) return;

    // ✅ إنشاء Preview محلي
    const localPreview = URL.createObjectURL(file);

    if (isEdit) {
      setEditPreview(localPreview);
    } else {
      setPreview(localPreview);
    }

    // ✅ رفع الملف للسيرفر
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

  async function addHealth() {
    await fetch("/api/health", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title, body, date, file: fileUrl }),
    });

    setTitle("");
    setBody("");
    setDate("");
    setFileUrl("");
    setPreview(null);
    load();
  }

  async function deleteHealth(id) {
    await fetch("/api/health", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id }),
    });
    load();
  }

  function startEdit(item) {
    setEditID(item.id);
    setEditTitle(item.title);
    setEditBody(item.body);
    setEditDate(item.date);
    setEditFileUrl(item.file || "");
    setEditPreview(item.file || null);
    setShowModal(true);
  }

  async function saveEdit() {
    await fetch("/api/health", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        id: editID,
        title: editTitle,
        body: editBody,
        date: editDate,
        file: editFileUrl,
      }),
    });

    setShowModal(false);
    setEditPreview(null);
    load();
  }

  useEffect(load, []);

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold text-brandGreen mb-6">
        الصحة المدرسية
      </h1>

      {/* ✅ إضافة تنبيه */}
      <div className="bg-white p-4 shadow rounded mb-6">
        <input
          className="border p-2 w-full mb-2"
          placeholder="عنوان التنبيه"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <textarea
          className="border p-2 w-full mb-2"
          placeholder="تفاصيل التنبيه"
          value={body}
          onChange={(e) => setBody(e.target.value)}
        />

        <input
          type="date"
          className="border p-2 w-full mb-2"
          value={date}
          onChange={(e) => setDate(e.target.value)}
        />

        <input type="file" onChange={handleFileUpload} />

        {/* ✅ معاينة الصورة */}
        {preview && (
          <img
            src={preview}
            alt="Preview"
            className="mt-3 max-h-40 rounded border"
          />
        )}

        <button
          onClick={addHealth}
          className="mt-3 bg-brandGreen text-white px-4 py-2 rounded"
        >
          إضافة التنبيه
        </button>
      </div>

      {/* ✅ جدول التنبيهات */}
      <table className="w-full bg-white shadow rounded">
        <thead>
          <tr className="bg-brandGreen text-white">
            <th className="p-3">العنوان</th>
            <th className="p-3">التاريخ</th>
            <th className="p-3">الملف</th>
            <th className="p-3">إجراءات</th>
          </tr>
        </thead>
        <tbody>
          {items.map((h) => (
            <tr key={h.id} className="border-b">
              <td className="p-2">{h.title}</td>
              <td className="p-2">{h.date}</td>
              <td className="p-2">
                {h.file && (
                  <a href={h.file} target="_blank" className="text-blue-600">
                    عرض
                  </a>
                )}
              </td>
              <td className="p-2">
                <button
                  className="bg-blue-600 text-white px-3 py-1 rounded mr-2"
                  onClick={() => startEdit(h)}
                >
                  تعديل
                </button>
                <button
                  className="bg-red-600 text-white px-3 py-1 rounded"
                  onClick={() => deleteHealth(h.id)}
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
              onChange={(e) => handleFileUpload(e, true)}
            />

            {editPreview && (
              <img
                src={editPreview}
                className="mt-3 max-h-40 rounded border"
              />
            )}

            <div className="flex justify-end gap-3 mt-4">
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