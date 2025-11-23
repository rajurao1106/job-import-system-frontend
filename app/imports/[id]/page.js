"use client";

import { useParams } from "next/navigation";
import useSWR from "swr";
import { useState } from "react";

const API = process.env.NEXT_PUBLIC_API_URL || "https://job-import-system-r6yi.onrender.com";
const fetcher = (url) => fetch(url).then(r => r.json());

export default function ImportLogDetails() {
  const { id } = useParams();
  const { data, error, mutate } = useSWR(id ? `${API}/api/import-log/${id}` : null, fetcher);
  const [loading, setLoading] = useState(false);

  if (!data) return <div>Loading...</div>;
  if (error) return <div>Error loading import log</div>;

  async function handleReimport() {
    setLoading(true);
    await fetch(`${API}/api/reimport`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ feedUrl: data.fileName })
    });
    setLoading(false);
    // optionally navigate to new import log or refresh list
  }

  return (
    <div>
      <h1 className="text-2xl font-bold mb-2">Import Log</h1>
      <div className="bg-white p-4 rounded shadow">
        <p><strong>Feed:</strong> {data.fileName}</p>
        <p><strong>Timestamp:</strong> {new Date(data.timestamp).toLocaleString()}</p>
        <p><strong>Total fetched:</strong> {data.totalFetched}</p>
        <p><strong>New:</strong> {data.newJobs}</p>
        <p><strong>Updated:</strong> {data.updatedJobs}</p>
        <p><strong>Failed:</strong> {data.failedJobs}</p>
      </div>

      <div className="mt-4">
        <button onClick={handleReimport} disabled={loading} className="px-4 py-2 bg-black text-white rounded">
          {loading ? 'Reimporting...' : 'Re-import Feed'}
        </button>
      </div>

      <h2 className="mt-6 text-lg">Failures</h2>
      <ul className="mt-2 bg-gray-100 p-4 rounded">
        {Array.isArray(data.failures) && data.failures.length ? data.failures.map((f, i) => (
          <li key={i} className="p-2 border-b">
            <div><strong>ExternalId:</strong> {f.externalId}</div>
            <div><strong>Reason:</strong> {f.reason}</div>
            <pre className="text-sm">{JSON.stringify(f.item, null, 2)}</pre>
          </li>
        )) : <div className="text-sm text-gray-500">No failures</div>}
      </ul>
    </div>
  );
}
