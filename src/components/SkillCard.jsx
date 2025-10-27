export default function SkillCard({ title, tutor, price }) {
  return (
    <div className="bg-white shadow-lg rounded-2xl p-5 hover:shadow-xl transition">
      <h3 className="text-xl font-semibold">{title}</h3>
      <p className="text-gray-500">Tutor: {tutor}</p>
      <p className="text-indigo-600 font-semibold mt-2">{price}</p>
      <button className="mt-4 bg-indigo-600 text-white px-4 py-2 rounded-lg w-full hover:bg-indigo-700">
        View Details
      </button>
    </div>
  );
}
