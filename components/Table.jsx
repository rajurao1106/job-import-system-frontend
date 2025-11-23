export default function Table({ headers, rows }) {
  return (
    <table className="min-w-full bg-white shadow border rounded">
      <thead className="bg-gray-100">
        <tr>
          {headers.map((h, i) => (
            <th key={i} className="p-3 text-left font-medium">{h}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((row, i) => (
          <tr key={i} className="border-b hover:bg-gray-50">
            {row.map((col, j) => (
              <td key={j} className="p-3">{col}</td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}
