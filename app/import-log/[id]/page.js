"use client";

import { useParams } from "next/navigation";
import useSWR from "swr";

const fetcher = url => fetch(url).then(r => r.json());

export default function SingleLog() {
  const { id } = useParams();

  const { data, error } = useSWR(
    id ? `https://job-import-system-r6yi.onrender.com/api/import-log/${id}` : null,
    fetcher
  );

  if (error) return <div>Error loading log</div>;
  if (!data) return <div>Loading...</div>;

  return (
    <div>
      <h1 className="text-xl font-bold mb-2">Import Log Details</h1>

      <div className="bg-white p-4 rounded shadow">
        <p><b>Feed:</b> {data.fileName}</p>
        <p><b>Total Fetched:</b> {data.totalFetched}</p>
        <p><b>New:</b> {data.newJobs}</p>
        <p><b>Updated:</b> {data.updatedJobs}</p>
        <p><b>Failed:</b> {data.failedJobs.length}</p>
      </div>

      <h2 className="text-lg font-semibold mt-6">Failed Items</h2>
      <ul className="bg-gray-100 p-4 rounded mt-2">
        {data.failedJobs.map((job, i) => (
          <li key={i} className="p-2 border-b">
            <pre className="text-sm">{JSON.stringify(job, null, 2)}</pre>
          </li>
        ))}
      </ul>
    </div>
  );
}
