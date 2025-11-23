export default function Pagination({ page, setPage }) {
  return (
    <div className="flex gap-2 mt-4">
      <button
        onClick={() => setPage(prev => Math.max(1, prev - 1))}
        className="px-4 py-2 bg-gray-200 rounded"
      >
        Prev
      </button>
      <button
        onClick={() => setPage(prev => prev + 1)}
        className="px-4 py-2 bg-gray-800 text-white rounded"
      >
        Next
      </button>
    </div>
  );
}
