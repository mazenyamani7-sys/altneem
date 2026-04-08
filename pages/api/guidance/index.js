let guidance = [
  {
    id: 1,
    title: "نصيحة دراسية",
    tip: "احرص على تنظيم وقتك يومياً.",
    image: "/placeholder.png"
  }
];

export default function handler(req, res) {

  if (req.method === "GET") {
    return res.status(200).json(guidance);
  }

  if (req.method === "POST") {
    const { title, tip, image } = req.body;

    guidance.push({
      id: guidance.length + 1,
      title,
      tip,
      image
    });

    return res.status(200).json({ ok: true });
  }

  if (req.method === "PUT") {
    const { id, title, tip, image } = req.body;
    const item = guidance.find((x) => x.id == id);

    if (!item) return res.status(404).json({ error: "Not found" });

    item.title = title;
    item.tip = tip;
    item.image = image;

    return res.status(200).json({ ok: true });
  }

  if (req.method === "DELETE") {
    const { id } = req.body;

    guidance = guidance.filter((g) => g.id != id);

    return res.status(200).json({ ok: true });
  }

  res.status(405).end();
}