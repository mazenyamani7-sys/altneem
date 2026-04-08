export default function EventCard({ title, hijri, greg }) {
  return (
    <div className="bg-white shadow rounded p-4 animate-pop">
      <h2 className="text-xl font-bold text-brandGreen">{title}</h2>

      <p className="text-gray-700 mt-2">
        📅 هجري: {hijri}
      </p>

      <p className="text-gray-700">
        📆 ميلادي: {greg}
      </p>
    </div>
  );
}