import { useState } from "react";
import axiosClient from "../api/axiosClient";

export default function Payroll() {
  const [month, setMonth] = useState("");
  const [history, setHistory] = useState<any>([]);

  const handleDistribute = async () => {
    try {
      await axiosClient.post("/payroll/distribute", { month });
      alert("Payroll distributed successfully!");
    } catch {
      alert("Failed to distribute payroll");
    }
  };

  const handleViewHistory = async () => {
    try {
      const res = await axiosClient.get(`/payroll/history?month=${month}`);
      setHistory(res.data.data);
    } catch {
      alert("Failed to fetch payroll history");
    }
  };

  return (
    <div>
      <h1 className="text-2xl font-semibold mb-4">Payroll Distribution</h1>

      <div className="flex gap-3 mb-6">
        <input
          type="month"
          value={month}
          onChange={(e) => setMonth(e.target.value)}
          className="border p-2 rounded"
        />
        <button
          onClick={handleDistribute}
          className="bg-green-600 text-white px-4 py-2 rounded"
        >
          Distribute Payroll
        </button>
        <button
          onClick={handleViewHistory}
          className="bg-blue-600 text-white px-4 py-2 rounded"
        >
          View History
        </button>
      </div>

      {history.length > 0 ? (
        <table className="w-full border text-sm bg-white shadow-md rounded">
          <thead>
            <tr className="bg-gray-200 text-left">
              <th className="p-2 border">Employee ID</th>
              <th className="p-2 border">Month</th>
              <th className="p-2 border">Net Salary</th>
            </tr>
          </thead>
          <tbody>
            {history.map((h: any, i: number) => (
              <tr key={i}>
                <td className="p-2 border">{h.employeeId}</td>
                <td className="p-2 border">{h.month}</td>
                <td className="p-2 border">₹{h.netSalary}</td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <p>No history available.</p>
      )}
    </div>
  );
}
