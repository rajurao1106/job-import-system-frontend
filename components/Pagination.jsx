export default function Pagination({ page, setPage }) {
  return (
    <div className="flex gap-3 mt-4">
      <button
        onClick={() => setPage((p) => Math.max(1, p - 1))}
        className="px-4 py-2 bg-gray-300 rounded"
      >
        Prev
      </button>

      <button
        onClick={() => setPage((p) => p + 1)}
        className="px-4 py-2 bg-black text-white rounded"
      >
        Next
      </button>
    </div>
  );
}
