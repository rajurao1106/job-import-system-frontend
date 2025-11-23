"use client";

import useSWR from "swr";
import { useState } from "react";
import Table from "@/components/Table";
import Pagination from "@/components/Pagination";

const fetcher = (...args) => fetch(...args).then(res => res.json());

export default function ImportLogs() {
  const [page, setPage] = useState(1);

  const { data, error } = useSWR(
    `https://job-import-system-r6yi.onrender.com/api/import-logs?page=${page}`,
    fetcher
  );

  if (error) return <div>Error loading import logs</div>;
  if (!data) return <div>Loading...</div>;

  const headers = [
    "Timestamp",
    "Feed URL",
    "Total Fetched",
    "New",
    "Updated",
    "Failed",
  ];

  const rows = data.data.map((log) => [
    new Date(log.timestamp).toLocaleString(),
    log.fileName,
    log.totalFetched,
    log.newJobs,
    log.updatedJobs,
    log.failedJobs.length,
  ]);

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Import Logs</h1>
      <Table headers={headers} rows={rows} />
      <Pagination page={page} setPage={setPage} />
    </div>
  );
}
