import { useState } from "react";
import axiosClient from "../api/axiosClient";

export default function Attendance() {
  const [form, setForm] = useState({
    employeeId: "",
    date: "",
    hoursWorked: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await axiosClient.post("/attendance/mark", form);
      alert("Attendance marked successfully");
      setForm({ employeeId: "", date: "", hoursWorked: "" });
    } catch (err) {
      alert("Failed to mark attendance");
    }
  };

  return (
    <div>
      <h1 className="text-2xl font-semibold mb-4">Mark Attendance</h1>
      <form onSubmit={handleSubmit} className="space-y-3 max-w-md">
        <input
          type="text"
          placeholder="Employee ID"
          value={form.employeeId}
          onChange={(e) => setForm({ ...form, employeeId: e.target.value })}
          className="border p-2 rounded w-full"
        />
        <input
          type="date"
          value={form.date}
          onChange={(e) => setForm({ ...form, date: e.target.value })}
          className="border p-2 rounded w-full"
        />
        <input
          type="number"
          placeholder="Hours Worked (e.g. 8)"
          value={form.hoursWorked}
          onChange={(e) => setForm({ ...form, hoursWorked: e.target.value })}
          className="border p-2 rounded w-full"
        />
        <button
          type="submit"
          className="bg-blue-600 text-white px-4 py-2 rounded"
        >
          Mark Attendance
        </button>
      </form>
    </div>
  );
}
