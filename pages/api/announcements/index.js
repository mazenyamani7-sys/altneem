import { openDB } from "../../../db/db";

export default async function handler(req, res) {
  const db = await openDB();

  if (req.method === "GET") {
    return res.json(await db.all("SELECT * FROM announcements"));
  }

  if (req.method === "POST") {
    const { title, body, link } = req.body;
    await db.run(
      "INSERT INTO announcements (title, body, link) VALUES (?, ?, ?)",
      [title, body, link]
    );
    return res.json({ ok: true });
  }

  if (req.method === "PUT") {
    const { id, title, body, link } = req.body;
    await db.run(
      "UPDATE announcements SET title=?, body=?, link=? WHERE id=?",
      [title, body, link, id]
    );
    return res.json({ ok: true });
  }

  if (req.method === "DELETE") {
    const { id } = req.body;
    await db.run("DELETE FROM announcements WHERE id=?", [id]);
    return res.json({ ok: true });
  }

  res.status(405).end();
}
``