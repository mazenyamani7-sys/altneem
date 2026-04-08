let events = [
  {
    id: 1,
    title: "فعالية اليوم المفتوح",
    hijri: "1448-10-12",
    greg: "2026-03-01"
  }
];

export default function handler(req, res) {
  if (req.method === "GET") {
    return res.status(200).json(events);
  }

  if (req.method === "POST") {
    const { title, hijri, greg } = req.body;

    events.push({
      id: events.length + 1,
      title,
      hijri,
      greg
    });

    return res.status(200).json({ ok: true });
  }

  if (req.method === "PUT") {
    const { id, title, hijri, greg } = req.body;

    const item = events.find((x) => x.id == id);
    if (!item)
      return res.status(404).json({ error: "Event not found" });

    item.title = title;
    item.hijri = hijri;
    item.greg = greg;

    return res.status(200).json({ ok: true });
  }

  if (req.method === "DELETE") {
    const { id } = req.body;
    events = events.filter((e) => e.id != id);
    return res.status(200).json({ ok: true });
  }

  res.status(405).end();
}