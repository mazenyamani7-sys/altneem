import { openDB } from "../../../db/db";

export default async function handler(req, res) {
  const db = await openDB();

  // ✅ GET
  if (req.method === "GET") {
    const users = await db.all(
      "SELECT id, username, role FROM users"
    );
    return res.json(users);
  }

  // ✅ POST
  if (req.method === "POST") {
    const { username, role } = req.body;

    await db.run(
      "INSERT INTO users (username, password, role) VALUES (?, ?, ?)",
      [username, "1234", role]
    );

    return res.json({ ok: true });
  }

  // ✅ PUT
  if (req.method === "PUT") {
    const { id, username, role } = req.body;

    await db.run(
      "UPDATE users SET username=?, role=? WHERE id=?",
      [username, role, id]
    );

    return res.json({ ok: true });
  }

  // ✅ DELETE
  if (req.method === "DELETE") {
    const { id } = req.body;

    await db.run(
      "DELETE FROM users WHERE id=?",
      [id]
    );

    return res.json({ ok: true });
  }

  res.status(405).end();
}