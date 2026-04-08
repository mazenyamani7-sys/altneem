import { useEffect, useState } from "react";
import useAuth from "../../lib/useAuth";

export default function Guidance() {

  // ✅ حماية الصفحة
  useAuth("guidance");

  const [items, setItems] = useState([]);

  // إضافة
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [fileUrl, setFileUrl] = useState("");

  // تعديل
  const [showModal, setShowModal] = useState(false);
  const [editID, setEditID] = useState(null);
  const [editTitle, setEditTitle] = useState("");
  const [editBody, setEditBody] = useState("");
  const [editFileUrl, setEditFileUrl] = useState("");

  // تحميل البيانات
  async function load() {
    const res = await fetch("/api/guidance");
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

  // ✅ إضافة توجيه
  async function addGuidance() {
    await fetch("/api/guidance", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title,
        body,
        file: fileUrl,
      }),
    });

    setTitle("");
    setBody("");
    setFileUrl("");
    load();
  }

  // ✅ حذف
  async function deleteGuidance(id) {
    await fetch("/api/guidance", {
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
    setEditBody(item.body);
    setEditFileUrl(item.file || "");
    setShowModal(true);
  }

  // ✅ حفظ التعديل
  async function saveEdit() {
    await fetch("/api/guidance", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        id: editID,
        title: editTitle,
        body: editBody,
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
        التوجيه الطلابي
      </h1>

      {/* ✅ إضافة توجيه */}
      <div className="bg-white p-4 shadow rounded mb-6">
        <input
          className="border p-2 w-full mb-2"
          placeholder="عنوان التوجيه"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <textarea
          className="border p-2 w-full mb-2"
          placeholder="نص التوجيه"
          value={body}
          onChange={(e) => setBody(e.target.value)}
        />

        <input type="file" className="mb-2" onChange={handleFileUpload} />

        {fileUrl && (
          <p className="text-green-700 text-sm">
            ✅ تم رفع الملف
          </p>
        )}

        <button
          onClick={addGuidance}
          className="bg-brandGreen text-white px-4 py-2 rounded"
        >
          إضافة توجيه
        </button>
      </div>

      {/* ✅ جدول التوجيه */}
      <table className="w-full bg-white shadow rounded">
        <thead>
          <tr className="bg-brandGreen text-white">
            <th className="p-3">#</th>
            <th className="p-3">العنوان</th>
            <th className="p-3">النص</th>
            <th className="p-3">الملف</th>
            <th className="p-3">الإجراءات</th>
          </tr>
        </thead>

        <tbody>
          {items.map((g) => (
            <tr key={g.id} className="border-b">
              <td className="p-2">{g.id}</td>
              <td className="p-2">{g.title}</td>
              <td className="p-2">{g.body}</td>
              <td className="p-2">
                {g.file && (
                  <a href={g.file} target="_blank" className="text-blue-600">
                    عرض الملف
                  </a>
                )}
              </td>
              <td className="p-2">
                <button
                  className="bg-blue-600 text-white px-3 py-1 rounded mr-2"
                  onClick={() => startEdit(g)}
                >
                  تعديل
                </button>

                <button
                  className="bg-red-600 text-white px-3 py-1 rounded"
                  onClick={() => deleteGuidance(g.id)}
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

            <h2 className="text-xl font-bold mb-4">
              تعديل التوجيه
            </h2>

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