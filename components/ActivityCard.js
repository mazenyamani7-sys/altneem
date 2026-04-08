export default function ActivityCard({ title, image, desc }) {
  return (
    <div className="bg-white shadow rounded p-4 animate-pop">
      <img
        src={image}
        className="w-full h-32 object-cover rounded mb-3"
      />

      <h2 className="text-xl font-bold text-brandGreen">{title}</h2>

      <p className="text-gray-700">{desc}</p>
    </div>
  );
}