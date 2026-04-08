export default function GuidanceCard({ title, tip, image }) {
  return (
    <div className="bg-white shadow rounded p-4 animate-pop">
      <img
        src={image}
        className="w-full h-32 object-cover rounded mb-3"
      />

      <h2 className="text-xl font-bold text-brandBlue">{title}</h2>

      <p className="mt-2 text-gray-700">{tip}</p>
    </div>
  );
}