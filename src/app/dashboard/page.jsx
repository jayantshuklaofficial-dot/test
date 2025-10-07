"use client";
import useSWR from "swr";
import axios from "axios";
import Link from "next/link";

const fetcher = (url) => axios.get(url).then(r=>r.data);

export default function DashboardPage(){
  const { data, error } = useSWR("/api/customers/summary", fetcher);
  if (!data) return <div className="p-8">Loading...</div>;
  return (
    <div className="p-8">
      <header className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-semibold">Dashboard</h2>
        <nav className="space-x-4">
         <Link href="/customers" className="text-indigo-600">Customers</Link>
<Link href="/logs" className="text-indigo-600">Logs</Link>

        </nav>
      </header>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white p-4 rounded shadow">
          <div className="text-sm">Total Customers</div>
          <div className="text-2xl font-bold">{data.totalCustomers}</div>
        </div>
        <div className="bg-white p-4 rounded shadow">
          <div className="text-sm">Messages Sent</div>
          <div className="text-2xl font-bold">{data.totalMessages}</div>
        </div>
        <div className="bg-white p-4 rounded shadow">
          <div className="text-sm">Calls Made</div>
          <div className="text-2xl font-bold">{data.totalCalls}</div>
        </div>
      </div>

      {/* Bonus: simple activities list */}
      <section className="mt-6">
        <h3 className="text-lg font-medium mb-2">Recent Activity</h3>
        <ul className="space-y-2">
          {data.recentLogs.map(log => (
            <li key={log._id} className="bg-white p-3 rounded shadow">
              <div className="text-sm text-gray-600">{new Date(log.createdAt).toLocaleString()}</div>
              <div className="font-medium">{log.action}</div>
              <div className="text-sm text-gray-700">{log.meta?.text || log.meta?.note || ""}</div>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
