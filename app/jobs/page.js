"use client";

import useSWR from "swr";
import Link from "next/link";
import { useState } from "react";

const API = process.env.NEXT_PUBLIC_API_URL || "https://job-import-system-r6yi.onrender.com";
const fetcher = (url) => fetch(url).then(r => r.json());

export default function JobsPage() {
  const [page, setPage] = useState(1);
  const { data, error } = useSWR(`${API}/api/jobs?page=${page}&limit=20`, fetcher);

  if (error) return <div>Error loading jobs</div>;
  if (!data) return <div>Loading...</div>;

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Jobs</h1>
      <ul className="space-y-3">
        {data.data.map(job => (
          <li key={job._id} className="p-4 bg-white rounded shadow">
            <Link href={`/jobs/${job._id}`}>
              <a className="text-lg font-semibold">{job.title}</a>
            </Link>
            <div className="text-sm text-gray-600">{job.company} • {job.location}</div>
            <div className="text-xs text-gray-400 mt-2">Source: {job.sourceFeed}</div>
          </li>
        ))}
      </ul>

      <div className="mt-4 flex gap-2">
        <button onClick={() => setPage(p => Math.max(1, p - 1))} className="px-3 py-1 bg-gray-200 rounded">Prev</button>
        <div className="px-3 py-1 bg-white rounded">Page {page}</div>
        <button onClick={() => setPage(p => p + 1)} className="px-3 py-1 bg-black text-white rounded">Next</button>
      </div>
    </div>
  );
}
