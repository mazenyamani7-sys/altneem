export default function handler(req, res) {
  const { username, password } = req.body;

  // 👑 مدير النظام
  if (username === "admin" && password === "1234") {
    return res.status(200).json({ role: "admin" });
  }

  // 👨‍🏫 معلم
  if (username === "teacher" && password === "1234") {
    return res.status(200).json({ role: "teacher" });
  }

  // 🧭 مرشد طلابي
  if (username === "guidance" && password === "1234") {
    return res.status(200).json({ role: "guidance" });
  }

  // 🧑‍💼 وكيل (اختياري)
  if (username === "deputy" && password === "1234") {
    return res.status(200).json({ role: "deputy" });
  }

  // ❌ بيانات خاطئة
  return res.status(401).json({ error: "بيانات الدخول غير صحيحة" });
}
