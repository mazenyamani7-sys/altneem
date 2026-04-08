export default function TeacherCard({ name, email }) {
  return (
    <div className="bg-white shadow rounded p-4 animate-pop">
      <h2 className="text-xl font-bold text-brandGreen">{name}</h2>
      <p className="text-gray-600">{email}</p>

      <a
        href={`mailto:${email}`}
        className="mt-3 inline-block bg-brandGreen text-white px-4 py-2 rounded"
      >
        مراسلة المعلم
      </a>
    </div>
  );
}