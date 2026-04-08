import { openDB } from "../../../db/db";

export default async function handler(req, res) {
  const db = await openDB();

  // ✅ GET
  if (req.method === "GET") {
    const rows = await db.all("SELECT * FROM health");
    return res.json(rows);
  }

  // ✅ POST
  if (req.method === "POST") {
    const { title, body, date, file } = req.body;

    await db.run(
      "INSERT INTO health (title, body, date, file) VALUES (?, ?, ?, ?)",
      [title, body, date, file || null]
    );

    return res.json({ ok: true });
  }

  // ✅ PUT
  if (req.method === "PUT") {
    const { id, title, body, date, file } = req.body;

    await db.run(
      "UPDATE health SET title=?, body=?, date=?, file=? WHERE id=?",
      [title, body, date, file || null, id]
    );

    return res.json({ ok: true });
  }

  // ✅ DELETE
  if (req.method === "DELETE") {
    const { id } = req.body;

    await db.run(
      "DELETE FROM health WHERE id=?",
      [id]
    );

    return res.json({ ok: true });
  }

  res.status(405).end();
}