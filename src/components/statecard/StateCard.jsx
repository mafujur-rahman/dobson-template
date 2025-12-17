export default function StatCard({ title, value, bg }) {
  return (
    <div className={`p-4 rounded-lg border border-black/10 bg-white shadow-sm`}>
      <p className="text-[14px] text-gray-500">{title}</p>
      <h3 className="text-2xl font-semibold mt-1">{value}</h3>
    </div>
  );
}
