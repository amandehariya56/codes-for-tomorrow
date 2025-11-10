import { useState } from "react";
import axiosClient from "../api/axiosClient";

export default function Salary() {
  const [employeeId, setEmployeeId] = useState("");
  const [month, setMonth] = useState("");
  const [result, setResult] = useState<any>(null);

  const handleCalculate = async () => {
    try {
      const res = await axiosClient.post("/salary/calculate", {
        employeeId,
        month,
      });
      setResult(res.data);
    } catch (err) {
      alert("Error calculating salary");
    }
  };

  return (
    <div>
      <h1 className="text-2xl font-semibold mb-4">Salary Calculation</h1>

      <div className="flex gap-3 mb-4">
        <input
          type="text"
          placeholder="Employee ID"
          value={employeeId}
          onChange={(e) => setEmployeeId(e.target.value)}
          className="border p-2 rounded"
        />
        <input
          type="month"
          value={month}
          onChange={(e) => setMonth(e.target.value)}
          className="border p-2 rounded"
        />
        <button
          onClick={handleCalculate}
          className="bg-blue-600 text-white px-4 py-2 rounded"
        >
          Calculate
        </button>
      </div>

      {result && (
        <div className="border rounded p-4 bg-white shadow-md">
          <h2 className="text-xl font-semibold mb-3">Salary Details</h2>
          <p><b>Gross Salary:</b> ₹{result.grossSalary}</p>
          <p><b>PF:</b> ₹{result.pf}</p>
          <p><b>Tax:</b> ₹{result.tax}</p>
          <p><b>Full Days:</b> {result.fullDays}</p>
          <p><b>Half Days:</b> {result.halfDays}</p>
          <p><b>Total Salary:</b> ₹{result.totalSalary}</p>
          <p><b>Net Salary:</b> ₹{result.netSalary}</p>
        </div>
      )}
    </div>
  );
}
