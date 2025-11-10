import { useState, useEffect } from "react";
import axiosClient from "../api/axiosClient";

interface Employee {
  id: number;
  name: string;
  email: string;
}

export default function Attendance() {
  const [form, setForm] = useState({
    employeeId: "",
    date: "",
    hoursWorked: "",
  });
  const [employees, setEmployees] = useState<Employee[]>([]);

  useEffect(() => {
    const fetchEmployees = async () => {
      try {
        const res = await axiosClient.get("/employees");
        setEmployees(res.data);
      } catch (err) {
        console.error("Failed to fetch employees", err);
      }
    };
    fetchEmployees();
  }, []);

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
        <select
          value={form.employeeId}
          onChange={(e) => setForm({ ...form, employeeId: e.target.value })}
          className="border p-2 rounded w-full"
          required
        >
          <option value="">Select Employee</option>
          {employees.map((emp) => (
            <option key={emp.id} value={emp.id}>
              {emp.name}
            </option>
          ))}
        </select>
        <input
          type="date"
          value={form.date}
          onChange={(e) => setForm({ ...form, date: e.target.value })}
          className="border p-2 rounded w-full"
          required
        />
        <input
          type="number"
          placeholder="Hours Worked (e.g. 8)"
          value={form.hoursWorked}
          onChange={(e) => setForm({ ...form, hoursWorked: e.target.value })}
          className="border p-2 rounded w-full"
          required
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
