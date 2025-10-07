"use client";
import { useEffect, useState } from "react";
import axios from "axios";

function CustomerRow({ c, onRefresh }) {
  const [show, setShow] = useState(false);
  const [text, setText] = useState("");

  // Send SMS via Twilio
  async function sendSMS() {
    try {
      await axios.post("/api/twilio/sms", { to: c.phone, text });
      alert("SMS sent successfully!");
      onRefresh();
      setShow(false);
      setText("");
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || err.message);
    }
  }

  // Make a call via Twilio
  async function makeCall() {
    try {
      await axios.post("/api/twilio/call", { to: c.phone });
      alert("Call initiated!");
      onRefresh();
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || err.message);
    }
  }

  return (
    <div className="bg-white p-3 rounded shadow flex items-center justify-between relative">
      <div>
        <div className="font-semibold">{c.name}</div>
        <div className="text-sm text-gray-600">
          {c.company} • {c.phone} • {c.email}
        </div>
      </div>
      <div className="flex gap-2">
        <button onClick={() => setShow((s) => !s)} className="px-3 py-1 border rounded">
          SMS
        </button>
        <button onClick={makeCall} className="px-3 py-1 bg-indigo-600 text-white rounded">
          Call
        </button>
      </div>

      {show && (
        <div className="absolute top-16 right-0 bg-white border p-4 rounded shadow w-72 z-10">
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            className="w-full border p-2"
            placeholder="Your message"
          />
          <div className="mt-2 flex justify-end gap-2">
            <button onClick={() => setShow(false)} className="px-3 py-1 border rounded">
              Cancel
            </button>
            <button onClick={sendSMS} className="px-3 py-1 bg-indigo-600 text-white rounded">
              Send
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default function CustomersPage() {
  const [customers, setCustomers] = useState([]);
  const [refresh, setRefresh] = useState(0);
  const [form, setForm] = useState({ name: "", phone: "", email: "", company: "", notes: "" });

  // Fetch customers
  useEffect(() => {
    (async () => {
      try {
        const res = await axios.get("/api/customers"); // ✅ correct API path
        setCustomers(res.data || []);
      } catch (err) {
        console.error(err);
      }
    })();
  }, [refresh]);

  // Add a new customer
  async function addCustomer(e) {
    e.preventDefault();
    try {
      await axios.post("/api/customers", form); // ✅ remove /route
      setForm({ name: "", phone: "", email: "", company: "", notes: "" });
      setRefresh((r) => r + 1);
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || err.message);
    }
  }

  return (
    <div className="p-8">
      <header className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-semibold">Customers</h2>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="md:col-span-2 space-y-3">
          {customers.map((c) => (
            <CustomerRow key={c._id} c={c} onRefresh={() => setRefresh((r) => r + 1)} />
          ))}
        </div>

        <div className="bg-white p-4 rounded shadow">
          <h3 className="font-medium mb-2">Add Customer</h3>
          <form onSubmit={addCustomer} className="space-y-2">
            <input
              required
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              placeholder="Name"
              className="w-full p-2 border rounded"
            />
            <input
              required
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
              placeholder="Phone"
              className="w-full p-2 border rounded"
            />
            <input
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              placeholder="Email"
              className="w-full p-2 border rounded"
            />
            <input
              value={form.company}
              onChange={(e) => setForm({ ...form, company: e.target.value })}
              placeholder="Company"
              className="w-full p-2 border rounded"
            />
            <textarea
              value={form.notes}
              onChange={(e) => setForm({ ...form, notes: e.target.value })}
              placeholder="Notes"
              className="w-full p-2 border rounded"
            />
            <button type="submit" className="w-full bg-indigo-600 text-white p-2 rounded">
              Add
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
