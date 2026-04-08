let activities = [
  {
    id: 1,
    title: "نشاط فني",
    desc: "الرسم بالألوان الزيتية",
    image: "/placeholder.png"
  }
];

export default function handler(req, res) {
  if (req.method === "GET") {
    return res.status(200).json(activities);
  }

  if (req.method === "POST") {
    const { title, desc, image } = req.body;

    activities.push({
      id: activities.length + 1,
      title,
      desc,
      image
    });

    return res.status(200).json({ ok: true });
  }

  if (req.method === "PUT") {
    const { id, title, desc, image } = req.body;

    const item = activities.find((x) => x.id == id);
    if (!item)
      return res.status(404).json({ error: "Activity not found" });

    item.title = title;
    item.desc = desc;
    item.image = image;

    return res.status(200).json({ ok: true });
  }

  if (req.method === "DELETE") {
    const { id } = req.body;
    activities = activities.filter((a) => a.id != id);
    return res.status(200).json({ ok: true });
  }

  res.status(405).end();
}