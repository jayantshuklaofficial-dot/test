"use client";
import { useEffect, useState } from "react";
import axios from "axios";

export default function LogsPage(){
  const [logs, setLogs] = useState([]);
  useEffect(()=> {
    (async ()=> {
      const res = await axios.get("/api/logs");
      setLogs(res.data || []);
    })();
  }, []);
  return (
    <div className="p-8">
      <h2 className="text-2xl font-semibold mb-4">Activity Logs</h2>
      <div className="space-y-3">
        {logs.map(l => (
          <div key={l._id} className="bg-white p-3 rounded shadow">
            <div className="text-sm text-gray-600">{new Date(l.createdAt).toLocaleString()}</div>
            <div className="font-medium">{l.action}</div>
            <div className="text-sm">{JSON.stringify(l.meta)}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
