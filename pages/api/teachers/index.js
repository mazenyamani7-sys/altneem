let teachers = [
  { id: 1, name: "أحمد محمد", email: "ahmad@school.sa" }
];

export default function handler(req, res) {
  if (req.method === "GET") {
    return res.status(200).json(teachers);
  }

  if (req.method === "POST") {
    const { name, email } = req.body;
    if (!name || !email) {
      return res.status(400).json({ error: "Missing fields" });
    }

    teachers.push({
      id: teachers.length + 1,
      name,
      email
    });

    return res.status(200).json({ ok: true });
  }

  if (req.method === "PUT") {
    const { id, name, email } = req.body;
    const t = teachers.find((x) => x.id == id);
    if (!t) return res.status(404).json({ error: "Teacher not found" });

    t.name = name;
    t.email = email;

    return res.status(200).json({ ok: true });
  }

  if (req.method === "DELETE") {
    const { id } = req.body;
    teachers = teachers.filter((t) => t.id != id);
    return res.status(200).json({ ok: true });
  }

  return res.status(405).end();
}