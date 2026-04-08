export default function handler(req, res) {
  const { username, password } = req.body;

  if (username === "mazen" && password === "1234") {
    return res.status(200).json({ ok: true, user: "mazen" });
  }

  return res.status(401).json({ ok: false, message: "بيانات غير صحيحة" });
}