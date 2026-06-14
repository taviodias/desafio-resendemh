const GraficoSkeleton = () => (
  <div className="bg-white rounded-2xl shadow p-6 animate-pulse">
    <div className="h-4 bg-gray-200 rounded w-1/3 mb-6" />
    <div className="flex items-end gap-2 h-40">
      {[60, 90, 45, 75, 55, 80].map((h, i) => (
        <div
          key={i}
          className="flex-1 bg-gray-200 rounded"
          style={{ height: `${h}%` }}
        />
      ))}
    </div>
  </div>
)

export default GraficoSkeleton;