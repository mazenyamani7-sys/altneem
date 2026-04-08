export default function HealthCard({ title, body, date }) {
  return (
    <div className="bg-white shadow rounded p-4 animate-pop">
      <h2 className="text-xl font-bold text-red-600">{title}</h2>
      <p className="mt-2 text-gray-700">{body}</p>

      <p className="mt-2 text-sm text-gray-500">📅 {date}</p>
    </div>
  );
}