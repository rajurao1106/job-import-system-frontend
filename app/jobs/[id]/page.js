"use client";

import { useParams } from "next/navigation";
import useSWR from "swr";

const API = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";
const fetcher = (url) => fetch(url).then(r => r.json());

export default function JobDetails() {
  const { id } = useParams();
  const { data, error } = useSWR(id ? `${API}/api/jobs/${id}` : null, fetcher);

  if (!data) return <div>Loading...</div>;
  if (error) return <div>Error loading job</div>;

  return (
    <div className="bg-white p-4 rounded shadow">
      <h1 className="text-2xl font-bold">{data.title}</h1>
      <p className="text-gray-600">{data.company} • {data.location}</p>

      <div className="mt-4">
        <h3 className="font-semibold">Description</h3>
        <div className="prose" dangerouslySetInnerHTML={{ __html: data.description || '' }} />
      </div>

      <a className="text-blue-600 block mt-4" href={data.url} target="_blank" rel="noreferrer">Open original</a>
    </div>
  );
}
